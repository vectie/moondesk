///|
fn visible_rows_43() -> V {
  call(
    list(
      spread([
        as_array(
          call(global("document"), "querySelectorAll", [
            value("[data-testid=\"desk-file-row\"]"),
          ]),
        ),
      ]),
    ),
    "map",
    [value((row : V) => get(get(row, "dataset"), "path"))],
  )
}

///|
fn mooncode_transcript_items_44() -> V {
  call(
    list(
      spread([
        as_array(
          call(global("document"), "querySelectorAll", [
            value(
              "[data-testid=\"mooncode-message\"], [data-testid=\"mooncode-activity\"]",
            ),
          ]),
        ),
      ]),
    ),
    "map",
    [
      value((row : V, index : V) => {
        let kind_ = if equal(
            get(get(row, "dataset"), "testid"),
            value("mooncode-message"),
          ) {
          value("message")
        } else {
          value("activity")
        }

        let message_body = if equal(kind_, value("message")) {
          call(row, "querySelector", [value(":scope > .mooncode-message-body")])
        } else {
          null_value
        }

        object([
          ("index", index),
          ("kind", kind_),
          (
            "role",
            alternative(get(get(row, "dataset"), "role"), () => value("")),
          ),
          (
            "status",
            alternative(get(get(row, "dataset"), "status"), () => value("")),
          ),
          (
            "folded",
            alternative(get(get(row, "dataset"), "folded"), () => value("")),
          ),
          (
            "commandId",
            alternative(get(get(row, "dataset"), "commandId"), () => value("")),
          ),
          (
            "clientTurnId",
            alternative(get(get(row, "dataset"), "clientTurnId"), () => {
              value("")
            }),
          ),
          (
            "text",
            call(
              alternative(get(message_body, "textContent"), () => {
                get(row, "textContent")
              }),
              "trim",
              [],
            ),
          ),
        ])
      }),
    ],
  )
}

///|
fn mooncode_transcript_state_45(packet : V) -> V {
  let expected = binding(packet, 0)

  let items = dispatch(binding(packet, 1), missing)

  let input = call(global("document"), "querySelector", [
    value("[data-testid=\"mooncode-input\"]"),
  ])

  let user_texts = call(
    call(items, "filter", [
      value((item : V) => {
        and_then(value(equal(get(item, "kind"), value("message"))), () => {
          value(equal(get(item, "role"), value("user")))
        })
      }),
    ]),
    "map",
    [value((item : V) => get(item, "text"))],
  )

  let first_user_index = call(items, "findIndex", [
    value((item : V) => {
      and_then(value(equal(get(item, "kind"), value("message"))), () => {
        value(equal(get(item, "role"), value("user")))
      })
    }),
  ])

  let first_activity_index = call(items, "findIndex", [
    value((item : V) => value(equal(get(item, "kind"), value("activity")))),
  ])

  let body_text = alternative(
    get(get(global("document"), "body"), "textContent"),
    () => value(""),
  )

  let state = object([
    ("inputValue", or_else(get(input, "value"), () => value(""))),
    ("itemCount", get(items, "length")),
    ("items", items),
    ("userTexts", user_texts),
    (
      "hasLocalAgentCopy",
      call(body_text, "includes", [value("Local agent is not reachable yet")]),
    ),
    (
      "hasNativeRecordedCopy",
      call(body_text, "includes", [
        value("Native MoonCode runtime recorded this prompt"),
      ]),
    ),
    (
      "hasInternalRuntimeCopy",
      call(body_text, "includes", [
        value("MoonClaw native runtime turn executed"),
      ]),
    ),
    (
      "hasPromptOrder",
      and_then(
        value(equal(get(user_texts, "length"), get(expected, "length"))),
        () => {
          call(expected, "every", [
            value((prompt : V, index : V) => {
              value(equal(get(user_texts, text(index)), prompt))
            }),
          ])
        },
      ),
    ),
    ("firstUserIndex", first_user_index),
    ("firstActivityIndex", first_activity_index),
    (
      "centerText",
      alternative(
        method_if(
          method_if(
            get(
              call(global("document"), "querySelector", [
                value("[data-testid=\"mooncode-center\"]"),
              ]),
              "textContent",
            ),
            "trim",
            [],
          ),
          "slice",
          [value(0.0), value(600.0)],
        ),
        () => value(""),
      ),
    ),
  ])

  ignore(
    put(
      state,
      "pass",
      and_then(
        and_then(
          and_then(
            and_then(
              and_then(
                and_then(get(state, "hasPromptOrder"), () => {
                  alternative(value(!truth(binding(packet, 2))), () => {
                    value(equal(get(state, "inputValue"), value("")))
                  })
                }),
                () => value(number(first_user_index) >= number(value(0.0))),
              ),
              () => {
                alternative(
                  value(number(first_activity_index) < number(value(0.0))),
                  () => {
                    value(
                      number(first_activity_index) > number(first_user_index),
                    )
                  },
                )
              },
            ),
            () => value(!truth(get(state, "hasLocalAgentCopy"))),
          ),
          () => value(!truth(get(state, "hasNativeRecordedCopy"))),
        ),
        () => value(!truth(get(state, "hasInternalRuntimeCopy"))),
      ),
    ),
  )
  if truth(get(state, "pass")) {
    value(true)
  } else {
    state
  }
}

///|
fn mooncode_transcript_reply_state_46(packet : V) -> V {
  let expected_prompts = binding(packet, 0)

  let expected_replies = binding(packet, 1)

  let items = dispatch(binding(packet, 2), missing)

  let chat_text = alternative(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"mooncode-chat-surface\"]"),
      ]),
      "textContent",
    ),
    () => value(""),
  )

  let user_texts = call(
    call(items, "filter", [
      value((item : V) => {
        and_then(value(equal(get(item, "kind"), value("message"))), () => {
          value(equal(get(item, "role"), value("user")))
        })
      }),
    ]),
    "map",
    [value((item : V) => get(item, "text"))],
  )

  let assistant_texts = call(
    call(items, "filter", [
      value((item : V) => {
        and_then(value(equal(get(item, "kind"), value("message"))), () => {
          value(equal(get(item, "role"), value("assistant")))
        })
      }),
    ]),
    "map",
    [value((item : V) => get(item, "text"))],
  )

  let ordered_pairs = call(expected_prompts, "map", [
    value((prompt : V, index : V) => {
      let user_index = call(items, "findIndex", [
        value((item : V) => {
          and_then(
            and_then(value(equal(get(item, "kind"), value("message"))), () => {
              value(equal(get(item, "role"), value("user")))
            }),
            () => value(equal(get(item, "text"), prompt)),
          )
        }),
      ])

      let assistant_index = call(items, "findIndex", [
        value((item : V) => {
          and_then(
            and_then(value(equal(get(item, "kind"), value("message"))), () => {
              value(equal(get(item, "role"), value("assistant")))
            }),
            () => {
              value(
                equal(get(item, "text"), get(expected_replies, text(index))),
              )
            },
          )
        }),
      ])

      let next_user_index = if number(add(index, value(1.0))) <
        number(get(expected_prompts, "length")) {
        call(items, "findIndex", [
          value((item : V) => {
            and_then(
              and_then(value(equal(get(item, "kind"), value("message"))), () => {
                value(equal(get(item, "role"), value("user")))
              }),
              () => {
                value(
                  equal(
                    get(item, "text"),
                    get(expected_prompts, text(add(index, value(1.0)))),
                  ),
                )
              },
            )
          }),
        ])
      } else {
        get(items, "length")
      }

      object([
        ("prompt", prompt),
        ("reply", get(expected_replies, text(index))),
        ("userIndex", user_index),
        ("assistantIndex", assistant_index),
        ("nextUserIndex", next_user_index),
        (
          "pass",
          and_then(
            and_then(value(number(user_index) >= number(value(0.0))), () => {
              value(number(assistant_index) > number(user_index))
            }),
            () => value(number(assistant_index) < number(next_user_index)),
          ),
        ),
      ])
    }),
  ])

  let state = object([
    ("items", items),
    ("userTexts", user_texts),
    ("assistantTexts", assistant_texts),
    ("orderedPairs", ordered_pairs),
    (
      "hasPromptOrder",
      and_then(
        value(equal(get(user_texts, "length"), get(expected_prompts, "length"))),
        () => {
          call(expected_prompts, "every", [
            value((prompt : V, index : V) => {
              value(equal(get(user_texts, text(index)), prompt))
            }),
          ])
        },
      ),
    ),
    (
      "hasReplyOrder",
      and_then(
        value(
          equal(get(assistant_texts, "length"), get(expected_replies, "length")),
        ),
        () => {
          call(expected_replies, "every", [
            value((reply : V, index : V) => {
              value(equal(get(assistant_texts, text(index)), reply))
            }),
          ])
        },
      ),
    ),
    (
      "hasLocalAgentCopy",
      call(chat_text, "includes", [value("Local agent is not reachable yet")]),
    ),
    (
      "hasNativeRecordedCopy",
      call(chat_text, "includes", [
        value("Native MoonCode runtime recorded this prompt"),
      ]),
    ),
    (
      "hasRuntimeUnavailableCopy",
      call(chat_text, "includes", [value("MoonClaw daemon")]),
    ),
    (
      "hasInternalRuntimeCopy",
      call(chat_text, "includes", [
        value("MoonClaw native runtime turn executed"),
      ]),
    ),
  ])

  ignore(
    put(
      state,
      "pass",
      and_then(
        and_then(
          and_then(
            and_then(
              and_then(
                and_then(get(state, "hasPromptOrder"), () => {
                  get(state, "hasReplyOrder")
                }),
                () => {
                  call(ordered_pairs, "every", [
                    value((pair : V) => get(pair, "pass")),
                  ])
                },
              ),
              () => value(!truth(get(state, "hasLocalAgentCopy"))),
            ),
            () => value(!truth(get(state, "hasNativeRecordedCopy"))),
          ),
          () => value(!truth(get(state, "hasRuntimeUnavailableCopy"))),
        ),
        () => value(!truth(get(state, "hasInternalRuntimeCopy"))),
      ),
    ),
  )
  if truth(get(state, "pass")) {
    value(true)
  } else {
    state
  }
}

///|
fn mooncode_completed_transcript_state_47(packet : V) -> V {
  let expected_prompts = binding(packet, 0)

  let items = dispatch(binding(packet, 1), missing)

  let user_rows = call(items, "filter", [
    value((item : V) => {
      and_then(value(equal(get(item, "kind"), value("message"))), () => {
        value(equal(get(item, "role"), value("user")))
      })
    }),
  ])

  let assistant_rows = call(items, "filter", [
    value((item : V) => {
      and_then(value(equal(get(item, "kind"), value("message"))), () => {
        value(equal(get(item, "role"), value("assistant")))
      })
    }),
  ])

  let state = object([
    ("items", items),
    (
      "userTexts",
      call(user_rows, "map", [value((item : V) => get(item, "text"))]),
    ),
    (
      "assistantTexts",
      call(assistant_rows, "map", [value((item : V) => get(item, "text"))]),
    ),
  ])

  ignore(
    put(
      state,
      "pass",
      and_then(
        and_then(
          and_then(
            value(
              equal(get(user_rows, "length"), get(expected_prompts, "length")),
            ),
            () => {
              call(expected_prompts, "every", [
                value((prompt : V, index : V) => {
                  value(equal(get(get(user_rows, text(index)), "text"), prompt))
                }),
              ])
            },
          ),
          () => {
            value(
              equal(
                get(assistant_rows, "length"),
                get(expected_prompts, "length"),
              ),
            )
          },
        ),
        () => {
          call(assistant_rows, "every", [
            value((row : V) => {
              and_then(
                and_then(value(equal(get(row, "status"), value("done"))), () => {
                  value(!equal(call(get(row, "text"), "trim", []), value("")))
                }),
                () => {
                  alternative(value(!equal(get(row, "commandId"), value(""))), () => {
                    value(!equal(get(row, "clientTurnId"), value("")))
                  })
                },
              )
            }),
          ])
        },
      ),
    ),
  )
  state
}

///|
fn mooncode_stable_transcript_state_48(packet : V) -> V {
  let expected_prompts = binding(packet, 0)

  let expected_replies = binding(packet, 1)

  let center = call(global("document"), "querySelector", [
    value("[data-testid=\"mooncode-center\"]"),
  ])

  let chat = call(global("document"), "querySelector", [
    value("[data-testid=\"mooncode-chat-surface\"]"),
  ])

  let items = dispatch(binding(packet, 2), missing)

  let body_text = alternative(
    get(get(global("document"), "body"), "textContent"),
    () => value(""),
  )

  let user_rows = call(items, "filter", [
    value((item : V) => {
      and_then(value(equal(get(item, "kind"), value("message"))), () => {
        value(equal(get(item, "role"), value("user")))
      })
    }),
  ])

  let assistant_rows = call(items, "filter", [
    value((item : V) => {
      and_then(value(equal(get(item, "kind"), value("message"))), () => {
        value(equal(get(item, "role"), value("assistant")))
      })
    }),
  ])

  let user_texts = call(user_rows, "map", [
    value((item : V) => get(item, "text")),
  ])

  let assistant_texts = call(assistant_rows, "map", [
    value((item : V) => get(item, "text")),
  ])

  let duplicate_user_texts = call(user_texts, "filter", [
    value((text_ : V, index : V) => {
      value(!equal(call(user_texts, "indexOf", [text_]), index))
    }),
  ])

  let missing_prompt_rows = call(expected_prompts, "filter", [
    value((prompt : V) => {
      value(
        !truth(
          call(user_rows, "some", [
            value((row : V) => value(equal(get(row, "text"), prompt))),
          ]),
        ),
      )
    }),
  ])

  let missing_reply_rows = call(expected_replies, "filter", [
    value((reply : V) => {
      value(
        !truth(
          call(assistant_rows, "some", [
            value((row : V) => value(equal(get(row, "text"), reply))),
          ]),
        ),
      )
    }),
  ])

  let bad_prompt_order = alternative(
    value(!equal(get(user_texts, "length"), get(expected_prompts, "length"))),
    () => {
      value(
        !truth(
          call(expected_prompts, "every", [
            value((prompt : V, index : V) => {
              value(equal(get(user_texts, text(index)), prompt))
            }),
          ]),
        ),
      )
    },
  )

  let bad_reply_order = and_then(
    value(number(get(expected_replies, "length")) > number(value(0.0))),
    () => {
      alternative(
        value(
          !equal(
            get(assistant_texts, "length"),
            get(expected_replies, "length"),
          ),
        ),
        () => {
          value(
            !truth(
              call(expected_replies, "every", [
                value((reply : V, index : V) => {
                  value(equal(get(assistant_texts, text(index)), reply))
                }),
              ]),
            ),
          )
        },
      )
    },
  )

  let prompt_owner_checks = call(expected_prompts, "map", [
    value((prompt : V, index : V) => {
      let user_index = call(items, "findIndex", [
        value((item : V) => {
          and_then(
            and_then(value(equal(get(item, "kind"), value("message"))), () => {
              value(equal(get(item, "role"), value("user")))
            }),
            () => value(equal(get(item, "text"), prompt)),
          )
        }),
      ])

      let user = if number(user_index) >= number(value(0.0)) {
        get(items, text(user_index))
      } else {
        object([])
      }

      let reply = alternative(get(expected_replies, text(index)), () => {
        value("")
      })

      let assistant_index = if equal(reply, value("")) {
        value(-number(value(1.0)))
      } else {
        call(items, "findIndex", [
          value((item : V) => {
            and_then(
              and_then(value(equal(get(item, "kind"), value("message"))), () => {
                value(equal(get(item, "role"), value("assistant")))
              }),
              () => value(equal(get(item, "text"), reply)),
            )
          }),
        ])
      }

      let next_user_index = if number(add(index, value(1.0))) <
        number(get(expected_prompts, "length")) {
        call(items, "findIndex", [
          value((item : V) => {
            and_then(
              and_then(value(equal(get(item, "kind"), value("message"))), () => {
                value(equal(get(item, "role"), value("user")))
              }),
              () => {
                value(
                  equal(
                    get(item, "text"),
                    get(expected_prompts, text(add(index, value(1.0)))),
                  ),
                )
              },
            )
          }),
        ])
      } else {
        get(items, "length")
      }

      let owned_activities = call(
        call(items, "map", [
          value((item : V, item_index : V) => {
            merge([item, object([("itemIndex", item_index)])])
          }),
        ]),
        "filter",
        [
          value((item : V) => {
            and_then(value(equal(get(item, "kind"), value("activity"))), () => {
              alternative(
                and_then(get(user, "commandId"), () => {
                  value(equal(get(item, "commandId"), get(user, "commandId")))
                }),
                () => {
                  and_then(get(user, "clientTurnId"), () => {
                    value(
                      equal(
                        get(item, "clientTurnId"),
                        get(user, "clientTurnId"),
                      ),
                    )
                  })
                },
              )
            })
          }),
        ],
      )

      let owned_activity_indexes = call(owned_activities, "map", [
        value((item : V) => get(item, "itemIndex")),
      ])

      let activity_placement_ok = call(owned_activity_indexes, "every", [
        value((item_index : V) => {
          and_then(
            and_then(value(number(item_index) > number(user_index)), () => {
              alternative(value(number(assistant_index) < number(value(0.0))), () => {
                value(number(item_index) < number(assistant_index))
              })
            }),
            () => value(number(item_index) < number(next_user_index)),
          )
        }),
      ])

      object([
        ("prompt", prompt),
        ("userIndex", user_index),
        ("assistantIndex", assistant_index),
        ("nextUserIndex", next_user_index),
        ("commandId", alternative(get(user, "commandId"), () => value(""))),
        (
          "clientTurnId",
          alternative(get(user, "clientTurnId"), () => value("")),
        ),
        ("ownedActivityIndexes", owned_activity_indexes),
        (
          "hasOwner",
          value(
            !(!(truth(get(user, "commandId")) ||
            truth(get(user, "clientTurnId")))),
          ),
        ),
        ("activityPlacementOk", activity_placement_ok),
      ])
    }),
  ])

  let front_page_flash = and_then(
    value(number(get(expected_prompts, "length")) > number(value(0.0))),
    () => {
      alternative(
        alternative(
          alternative(value(!truth(center)), () => value(!truth(chat))),
          () => value(equal(get(items, "length"), value(0.0))),
        ),
        () => value(equal(get(user_rows, "length"), value(0.0))),
      )
    },
  )

  let activity_before_first_user = call(items, "some", [
    value((item : V, index : V) => {
      and_then(value(equal(get(item, "kind"), value("activity"))), () => {
        value(
          number(index) <
          number(
            call(items, "findIndex", [
              value((other : V) => {
                and_then(value(equal(get(other, "kind"), value("message"))), () => {
                  value(equal(get(other, "role"), value("user")))
                })
              }),
            ]),
          ),
        )
      })
    }),
  ])

  let misplaced_owners = call(prompt_owner_checks, "filter", [
    value((check : V) => {
      alternative(value(!truth(get(check, "hasOwner"))), () => {
        value(!truth(get(check, "activityPlacementOk")))
      })
    }),
  ])

  let unfolded_completed_activity = if number(get(expected_replies, "length")) >
    number(value(0.0)) {
    call(items, "filter", [
      value((item : V) => {
        and_then(
          and_then(value(equal(get(item, "kind"), value("activity"))), () => {
            value(!equal(get(item, "status"), value("running")))
          }),
          () => value(!equal(get(item, "folded"), value("true"))),
        )
      }),
    ])
  } else {
    list([])
  }

  let internal_leaks = call(
    list([
      value("Local agent is not reachable yet"),
      value("Native MoonCode runtime recorded this prompt"),
      value("MoonClaw native runtime turn executed"),
      value("command_id"),
      value("client_turn_id"),
      value("model-tool-calls"),
      value("assistant_delta"),
    ]),
    "filter",
    [value((text_ : V) => call(body_text, "includes", [text_]))],
  )

  let state = object([
    ("itemCount", get(items, "length")),
    ("userTexts", user_texts),
    ("assistantTexts", assistant_texts),
    ("duplicateUserTexts", duplicate_user_texts),
    ("missingPromptRows", missing_prompt_rows),
    ("missingReplyRows", missing_reply_rows),
    ("badPromptOrder", bad_prompt_order),
    ("badReplyOrder", bad_reply_order),
    ("frontPageFlash", front_page_flash),
    ("activityBeforeFirstUser", activity_before_first_user),
    ("misplacedOwners", misplaced_owners),
    ("unfoldedCompletedActivity", unfolded_completed_activity),
    ("internalLeaks", internal_leaks),
    (
      "centerText",
      alternative(
        method_if(method_if(get(center, "textContent"), "trim", []), "slice", [
          value(0.0),
          value(500.0),
        ]),
        () => value(""),
      ),
    ),
    ("items", items),
  ])

  ignore(
    put(
      state,
      "pass",
      and_then(
        and_then(
          and_then(
            and_then(
              and_then(
                and_then(
                  and_then(
                    and_then(
                      and_then(value(!truth(front_page_flash)), () => {
                        value(!truth(bad_prompt_order))
                      }),
                      () => value(!truth(bad_reply_order)),
                    ),
                    () => {
                      value(
                        equal(get(duplicate_user_texts, "length"), value(0.0)),
                      )
                    },
                  ),
                  () => {
                    value(equal(get(missing_prompt_rows, "length"), value(0.0)))
                  },
                ),
                () => {
                  value(equal(get(missing_reply_rows, "length"), value(0.0)))
                },
              ),
              () => value(!truth(activity_before_first_user)),
            ),
            () => value(equal(get(misplaced_owners, "length"), value(0.0))),
          ),
          () => {
            value(equal(get(unfolded_completed_activity, "length"), value(0.0)))
          },
        ),
        () => value(equal(get(internal_leaks, "length"), value(0.0))),
      ),
    ),
  )
  if truth(get(state, "pass")) {
    value(true)
  } else {
    state
  }
}

///|
fn mooncode_backend_turns_state_49(packet : V) -> V {
  promise(() => {
    let expected = binding(packet, 0)

    let expected_replies = binding(packet, 1)

    let mut sessions = missing

    let _ : Unit = try {
      let response = wait(() => {
        invoke(global("fetch"), [value("/api/mooncode/sessions")])
      })

      sessions = wait(() => call(response, "json", []))
    } catch {
      caught_problem => {
        let error = error_value(caught_problem)
        return object([
          ("pass", value(false)),
          ("error", invoke(global("String"), [error])),
        ])
      }
    }
    if !truth(call(global("Array"), "isArray", [sessions])) {
      return object([("pass", value(false)), ("sessions", sessions)])
    }
    let summaries = call(sessions, "map", [
      value((session : V) => {
        let conversation = alternative(get(session, "mooncode_conversation"), () => {
          object([])
        })

        let turns = if truth(
            call(global("Array"), "isArray", [get(conversation, "turns")]),
          ) {
          get(conversation, "turns")
        } else {
          list([])
        }

        let user_texts = call(
          call(turns, "map", [
            value((turn : V) => {
              alternative(get(get(turn, "user"), "content"), () => value(""))
            }),
          ]),
          "filter",
          [global("Boolean")],
        )

        let assistant_texts = call(
          call(turns, "map", [
            value((turn : V) => {
              alternative(get(get(turn, "assistant"), "content"), () => {
                value("")
              })
            }),
          ]),
          "filter",
          [global("Boolean")],
        )

        let statuses = call(turns, "map", [
          value((turn : V) => alternative(get(turn, "status"), () => value(""))),
        ])

        let command_ids = call(turns, "map", [
          value((turn : V) => {
            alternative(get(turn, "command_id"), () => value(""))
          }),
        ])

        let client_turn_ids = call(turns, "map", [
          value((turn : V) => {
            alternative(get(turn, "client_turn_id"), () => value(""))
          }),
        ])

        object([
          ("id", alternative(get(session, "id"), () => value(""))),
          ("status", alternative(get(session, "status"), () => value(""))),
          ("turnCount", get(turns, "length")),
          ("userTexts", user_texts),
          ("assistantTexts", assistant_texts),
          ("statuses", statuses),
          ("commandIds", command_ids),
          ("clientTurnIds", client_turn_ids),
          ("raw", call(global("JSON"), "stringify", [conversation])),
        ])
      }),
    ])

    let matching = call(summaries, "filter", [
      value((summary : V) => {
        and_then(
          and_then(
            and_then(
              and_then(
                value(
                  equal(
                    get(get(summary, "userTexts"), "length"),
                    get(expected, "length"),
                  ),
                ),
                () => {
                  call(expected, "every", [
                    value((prompt : V, index : V) => {
                      value(
                        equal(
                          get(get(summary, "userTexts"), text(index)),
                          prompt,
                        ),
                      )
                    }),
                  ])
                },
              ),
              () => {
                call(get(summary, "commandIds"), "every", [
                  value((id : V) => value(!equal(id, value("")))),
                ])
              },
            ),
            () => {
              call(get(summary, "clientTurnIds"), "every", [
                value((id : V) => value(!equal(id, value("")))),
              ])
            },
          ),
          () => {
            alternative(
              and_then(
                value(equal(get(expected_replies, "length"), value(0.0))),
                () => {
                  alternative(value(!truth(binding(packet, 2))), () => {
                    and_then(
                      value(
                        equal(
                          get(get(summary, "assistantTexts"), "length"),
                          get(expected, "length"),
                        ),
                      ),
                      () => {
                        call(get(summary, "statuses"), "every", [
                          value((status : V) => {
                            value(equal(status, value("done")))
                          }),
                        ])
                      },
                    )
                  })
                },
              ),
              () => {
                and_then(
                  and_then(
                    and_then(
                      value(
                        number(get(expected_replies, "length")) >
                        number(value(0.0)),
                      ),
                      () => {
                        value(
                          equal(
                            get(get(summary, "assistantTexts"), "length"),
                            get(expected_replies, "length"),
                          ),
                        )
                      },
                    ),
                    () => {
                      call(expected_replies, "every", [
                        value((reply : V, index : V) => {
                          value(
                            equal(
                              get(get(summary, "assistantTexts"), text(index)),
                              reply,
                            ),
                          )
                        }),
                      ])
                    },
                  ),
                  () => {
                    call(get(summary, "statuses"), "every", [
                      value((status : V) => value(equal(status, value("done")))),
                    ])
                  },
                )
              },
            )
          },
        )
      }),
    ])

    let raw_leak = call(summaries, "some", [
      value((summary : V) => {
        alternative(
          alternative(
            call(get(summary, "raw"), "includes", [
              value("Local agent is not reachable yet"),
            ]),
            () => {
              call(get(summary, "raw"), "includes", [
                value("Native MoonCode runtime recorded this prompt"),
              ])
            },
          ),
          () => {
            and_then(
              value(
                number(get(expected_replies, "length")) > number(value(0.0)),
              ),
              () => {
                call(get(summary, "raw"), "includes", [value("MoonClaw daemon")])
              },
            )
          },
        )
      }),
    ])

    let state = object([
      ("sessionCount", get(sessions, "length")),
      ("summaries", summaries),
      ("rawLeak", raw_leak),
    ])

    ignore(
      put(
        state,
        "pass",
        and_then(
          and_then(value(equal(get(sessions, "length"), value(1.0))), () => {
            value(equal(get(matching, "length"), value(1.0)))
          }),
          () => value(!truth(raw_leak)),
        ),
      ),
    )
    if truth(binding(packet, 3)) {
      state
    } else if truth(get(state, "pass")) {
      value(true)
    } else {
      state
    }
  })
}

///|
fn mooncode_ui_session_ready_state_50(packet : V) -> V {
  let transcript_state = dispatch(binding(packet, 0), missing)

  if !equal(transcript_state, value(true)) {
    return transcript_state
  }
  let rows = list(
    spread([
      as_array(
        call(global("document"), "querySelectorAll", [
          value("[data-testid=\"mooncode-session\"]"),
        ]),
      ),
    ]),
  )

  let active_rows = call(rows, "filter", [
    value((row : V) => {
      call(get(row, "classList"), "contains", [value("active")])
    }),
  ])

  let state = object([
    ("sessionCount", get(rows, "length")),
    ("activeSessionCount", get(active_rows, "length")),
    (
      "rows",
      call(rows, "map", [
        value((row : V) => {
          object([
            (
              "id",
              alternative(get(get(row, "dataset"), "sessionId"), () => value("")),
            ),
            (
              "status",
              alternative(get(get(row, "dataset"), "status"), () => value("")),
            ),
            ("text", call(get(row, "textContent"), "trim", [])),
          ])
        }),
      ]),
    ),
  ])

  ignore(
    put(
      state,
      "pass",
      and_then(value(equal(get(rows, "length"), value(1.0))), () => {
        value(equal(get(active_rows, "length"), value(1.0)))
      }),
    ),
  )
  if truth(get(state, "pass")) {
    value(true)
  } else {
    state
  }
}

///|
fn send_moon_code_prompt_and_assert_51(packet : V) -> V {
  value(
    equal(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"mooncode-input\"]"),
        ]),
        "value",
      ),
      binding(packet, 0),
    ),
  )
}

///|
fn run_moon_code_prompt_smoke_52() -> V {
  and_then(
    value(equal(get(global("document"), "readyState"), value("complete"))),
    () => {
      value(
        !(!truth(
          call(global("document"), "querySelector", [
            value("[data-testid=\"mooncode-center\"]"),
          ]),
        )),
      )
    },
  )
}

///|
fn run_moon_code_prompt_smoke_53() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"mooncode-chat-surface\"]"),
      ]),
      "textContent",
    ),
    "includes",
    [value("Ask MoonCode")],
  )
}

///|
fn run_moon_code_prompt_smoke_54() -> V {
  alternative(get(get(global("document"), "body"), "textContent"), () => {
    value("")
  })
}
