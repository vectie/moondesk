///|
/// ui/rabbita-desk/workspace-chat-projection.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__chat_element : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_with_chat : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_state_for : Ref[@bridge.V] = Ref(@bridge.missing)
  v_with_chat.val = @bridge.value((v_children : @bridge.V, v_run : @bridge.V) => {
    let v_previous_element : @bridge.V = @bridge.get(
      @bridge.global("globalThis"),
      "HTMLElement",
    )
    let v_previous_document : @bridge.V = @bridge.get(
      @bridge.global("globalThis"),
      "document",
    )
    let v_thread : @bridge.V = @bridge.construct(v__chat_element.val, [
      @bridge.value(""),
    ])
    @bridge.put(v_thread, "children", v_children) |> ignore
    @bridge.put(
      @bridge.global("globalThis"),
      "HTMLElement",
      v__chat_element.val,
    )
    |> ignore
    @bridge.put(
      @bridge.global("globalThis"),
      "document",
      @bridge.object([
        (
          "querySelector",
          @bridge.value((v_selector : @bridge.V) => {
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              v_selector,
              @bridge.value("[data-testid=\"wiki-chat-thread\"]"),
            ])
            |> ignore
            return v_thread
          }),
        ),
      ]),
    )
    |> ignore
    {
      let outcome = @bridge.attempt(() => {
        @bridge.invoke(v_run, [v_thread]) |> ignore
        None
      })
      @bridge.put(
        @bridge.global("globalThis"),
        "HTMLElement",
        v_previous_element,
      )
      |> ignore
      @bridge.put(@bridge.global("globalThis"), "document", v_previous_document)
      |> ignore
      match outcome {
        Ok(_) => ()
        Err(cause) => @bridge.throw_error(cause) |> ignore
      }
    }
    @bridge.missing
  })
  v_state_for.val = @bridge.value((v_children : @bridge.V, arg_1 : @bridge.V) => {
    let v_revision : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("1")
    })
    return @bridge.object([
      ("task_id", @bridge.value("projection-regression")),
      ("chat_count", @bridge.get(v_children, "length")),
      ("chat_revision", v_revision),
      (
        "chat_tail_role",
        @bridge.alternative(
          @bridge.get(
            @bridge.get(
              @bridge.call(v_children, "at", [
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ]),
              "dataset",
            ),
            "chatRole",
          ),
          () => @bridge.value(""),
        ),
      ),
      (
        "chat_tail_bytes",
        @bridge.alternative(
          @bridge.get(
            @bridge.get(
              @bridge.call(v_children, "at", [
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ]),
              "content",
            ),
            "length",
          ),
          () => @bridge.value(0),
        ),
      ),
    ])
  })
  v__chat_element.val = @bridge.factory(arguments => {
    let instance_172 = @bridge.call(@bridge.global("Object"), "create", [
      @bridge.get(@bridge.global("Object"), "prototype"),
    ])
    @bridge.put(
      instance_172,
      "querySelector",
      @bridge.value((v_selector : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                v_selector,
                @bridge.value(":scope > .wiki-chat-markdown"),
              ),
            ),
          ) {
          return @bridge.null_value
        }
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          v_selector,
          @bridge.value(":scope > p"),
        ])
        |> ignore
        @bridge.put(
          instance_172,
          "reads",
          @bridge.add(@bridge.get(instance_172, "reads"), @bridge.value(1)),
        )
        |> ignore
        return @bridge.object([
          ("textContent", @bridge.get(instance_172, "content")),
        ])
      }),
    )
    |> ignore
    @bridge.invoke(
      @bridge.value((
        v_content : @bridge.V,
        arg_1 : @bridge.V,
        arg_2 : @bridge.V,
      ) => {
        let v_role : @bridge.V = @bridge.defaulted(arg_1, () => {
          @bridge.value("assistant-stream")
        })
        let v_fragment : @bridge.V = @bridge.defaulted(arg_2, () => {
          @bridge.value(false)
        })
        @bridge.put(instance_172, "children", @bridge.list([])) |> ignore
        @bridge.put(instance_172, "content", v_content) |> ignore
        @bridge.put(instance_172, "reads", @bridge.value(0)) |> ignore
        @bridge.put(
          instance_172,
          "dataset",
          if @bridge.truth(v_fragment) {
            @bridge.object([("kind", v_role), ("payload", v_content)])
          } else {
            @bridge.object([("chatRole", v_role)])
          },
        )
        |> ignore
        @bridge.put(
          instance_172,
          "classList",
          @bridge.object([
            (
              "contains",
              @bridge.value((v_name : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    v_name,
                    if @bridge.truth(v_fragment) {
                      @bridge.value("wiki-chat-fragment")
                    } else {
                      @bridge.value("wiki-chat-message")
                    },
                  ),
                )
              }),
            ),
          ]),
        )
        |> ignore
        @bridge.missing
      }),
      arguments,
    )
    |> ignore
    instance_172
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "chat nonblank filtering matches trim for every leading UTF-16 code unit",
    ),
    @bridge.value(() => {
      @bridge.invoke(v_with_chat.val, [
        @bridge.list([]),
        @bridge.value((v_thread : @bridge.V) => {
          {
            let mut v_start : @bridge.V = @bridge.value(0)
            while @bridge.truth(
                    @bridge.value(
                      @bridge.compare(v_start, @bridge.value(65536), "<"),
                    ),
                  ) {
              let v_contents : @bridge.V = @bridge.call(
                @bridge.global("Array"),
                "from",
                [
                  @bridge.object([("length", @bridge.value(128))]),
                  @bridge.value((_v__ : @bridge.V, v_offset : @bridge.V) => {
                    @bridge.value(
                      "" +
                      @bridge.text(
                        @bridge.call(@bridge.global("String"), "fromCharCode", [
                          @bridge.add(v_start, v_offset),
                        ]),
                      ) +
                      " \t\n",
                    )
                  }),
                ],
              )
              @bridge.put(
                v_thread,
                "children",
                @bridge.call(v_contents, "map", [
                  @bridge.value((v_content : @bridge.V) => {
                    @bridge.construct(v__chat_element.val, [v_content])
                  }),
                ]),
              )
              |> ignore
              let v_result : @bridge.V = @bridge.invoke(
                @bridge.get(bindings, "projectChatFromDom"),
                [
                  @bridge.invoke(v_state_for.val, [
                    @bridge.get(v_thread, "children"),
                  ]),
                ],
              )
              @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
                v_result,
                @bridge.call(
                  @bridge.call(v_contents, "filter", [
                    @bridge.value((v_content : @bridge.V) => {
                      @bridge.call(v_content, "trim", [])
                    }),
                  ]),
                  "map",
                  [
                    @bridge.value((v_content : @bridge.V) => {
                      @bridge.object([
                        ("role", @bridge.value("assistant-stream")),
                        ("content", v_content),
                      ])
                    }),
                  ],
                ),
              ])
              |> ignore
              ({
                v_start = @bridge.add(v_start, @bridge.value(128))
                v_start
              })
              |> ignore
            }
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "chat projection preserves Unicode, HTML-like text, and long whitespace exactly",
    ),
    @bridge.value(() => {
      let v_whitespace : @bridge.V = @bridge.value(
        "\t\n\u{000b}\f\r              \u{2028}\u{2029}  　﻿",
      )
      let v_long_whitespace : @bridge.V = @bridge.call(v_whitespace, "repeat", [
        @bridge.value(4096),
      ])
      let v_contents : @bridge.V = @bridge.list([
        @bridge.value(""),
        v_whitespace,
        v_long_whitespace,
        @bridge.value("!"),
        @bridge.value("~"),
        @bridge.value(""),
        @bridge.value("\u{0000}"),
        @bridge.value(""),
        @bridge.value("᠎"),
        @bridge.value("​"),
        @bridge.value("😀"),
        @bridge.call(@bridge.global("String"), "fromCharCode", [
          @bridge.value(55296),
        ]),
        @bridge.call(@bridge.global("String"), "fromCharCode", [
          @bridge.value(57343),
        ]),
        @bridge.value("é"),
        @bridge.value("中文"),
        @bridge.value("<script>alert(\"&\")</script>\n'😀"),
        @bridge.value(
          "" +
          @bridge.text(v_long_whitespace) +
          "x" +
          @bridge.text(v_long_whitespace) +
          "",
        ),
        @bridge.value("x" + @bridge.text(v_long_whitespace) + ""),
        @bridge.value("" + @bridge.text(v_long_whitespace) + "😀"),
        @bridge.add(
          @bridge.call(@bridge.value("x"), "repeat", [
            @bridge.value(
              @bridge.number(@bridge.value(1024)) *
              @bridge.number(@bridge.value(1024)),
            ),
          ]),
          @bridge.value("\n\t😀<>&"),
        ),
      ])
      let v_nodes : @bridge.V = @bridge.call(v_contents, "map", [
        @bridge.value((v_content : @bridge.V) => {
          @bridge.construct(v__chat_element.val, [v_content])
        }),
      ])
      @bridge.invoke(v_with_chat.val, [
        v_nodes,
        @bridge.value(() => {
          @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.invoke(@bridge.get(bindings, "projectChatFromDom"), [
              @bridge.invoke(v_state_for.val, [v_nodes]),
            ]),
            @bridge.call(
              @bridge.call(v_contents, "filter", [
                @bridge.value((v_content : @bridge.V) => {
                  @bridge.call(v_content, "trim", [])
                }),
              ]),
              "map",
              [
                @bridge.value((v_content : @bridge.V) => {
                  @bridge.object([
                    ("role", @bridge.value("assistant-stream")),
                    ("content", v_content),
                  ])
                }),
              ],
            ),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "streamed tail updates preserve every character and prior entries without rereading them",
    ),
    @bridge.value(() => {
      let v_nodes : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
        @bridge.object([("length", @bridge.value(240))]),
        @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
          @bridge.construct(v__chat_element.val, [
            @bridge.value("message " + @bridge.text(v_index) + ""),
            if @bridge.truth(
                @bridge.value(
                  @bridge.number(v_index) % @bridge.number(@bridge.value(2)),
                ),
              ) {
              @bridge.value("assistant")
            } else {
              @bridge.value("user")
            },
          ])
        }),
      ])
      @bridge.put(
        @bridge.get(
          @bridge.call(v_nodes, "at", [
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ]),
          "dataset",
        ),
        "chatRole",
        @bridge.value("assistant-stream"),
      )
      |> ignore
      @bridge.invoke(v_with_chat.val, [
        v_nodes,
        @bridge.value(() => {
          let mut v_state : @bridge.V = @bridge.invoke(v_state_for.val, [
            v_nodes,
          ])
          let mut v_chat : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "projectChatFromDom"),
            [v_state],
          )
          let mut v_fingerprint : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "chatProjectionFingerprint"),
            [v_state],
          )
          let v_head : @bridge.V = @bridge.call(v_chat, "slice", [
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ])
          let v_payloads : @bridge.V = @bridge.list([
            @bridge.value("x"),
            @bridge.value("😀"),
            @bridge.value(" \t中文"),
            @bridge.value("​"),
            @bridge.call(@bridge.global("String"), "fromCharCode", [
              @bridge.value(55296),
            ]),
            @bridge.value("<&\"'>"),
          ])
          {
            let mut v_index : @bridge.V = @bridge.value(0)
            while @bridge.truth(
                    @bridge.value(
                      @bridge.compare(v_index, @bridge.value(24), "<"),
                    ),
                  ) {
              let v_content : @bridge.V = @bridge.add(
                @bridge.call(
                  @bridge.get(
                    v_payloads,
                    @bridge.text(
                      @bridge.value(
                        @bridge.number(v_index) %
                        @bridge.number(@bridge.get(v_payloads, "length")),
                      ),
                    ),
                  ),
                  "repeat",
                  [@bridge.value(131072)],
                ),
                @bridge.value("\n" + @bridge.text(v_index) + "  "),
              )
              let v_previous : @bridge.V = v_chat
              let v_previous_tail : @bridge.V = @bridge.call(v_chat, "at", [
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ])
              @bridge.put(
                @bridge.call(v_nodes, "at", [
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                ]),
                "content",
                v_content,
              )
              |> ignore
              ({
                v_state = @bridge.invoke(v_state_for.val, [
                  v_nodes,
                  @bridge.invoke(@bridge.global("String"), [
                    @bridge.add(v_index, @bridge.value(2)),
                  ]),
                ])
                v_state
              })
              |> ignore
              ({
                v_chat = @bridge.invoke(
                  @bridge.get(bindings, "projectChatFromDom"),
                  [v_state, v_chat, v_fingerprint],
                )
                v_chat
              })
              |> ignore
              ({
                v_fingerprint = @bridge.invoke(
                  @bridge.get(bindings, "chatProjectionFingerprint"),
                  [v_state],
                )
                v_fingerprint
              })
              |> ignore
              @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(v_chat, "length"),
                @bridge.value(240),
              ])
              |> ignore
              @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(
                  @bridge.call(v_chat, "at", [
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                  ]),
                  "content",
                ),
                v_content,
              ])
              |> ignore
              @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(
                  @bridge.call(v_chat, "at", [
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                  ]),
                  "role",
                ),
                @bridge.value("assistant-stream"),
              ])
              |> ignore
              @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.call(v_previous, "at", [
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                ]),
                v_previous_tail,
              ])
              |> ignore
              {
                let mut v_head_index : @bridge.V = @bridge.value(0)
                while @bridge.truth(
                        @bridge.value(
                          @bridge.compare(v_head_index, @bridge.value(239), "<"),
                        ),
                      ) {
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_chat, @bridge.text(v_head_index)),
                    @bridge.get(v_head, @bridge.text(v_head_index)),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.get(v_nodes, @bridge.text(v_head_index)),
                      "reads",
                    ),
                    @bridge.value(1),
                  ])
                  |> ignore
                  ({
                    v_head_index = @bridge.add(v_head_index, @bridge.value(1))
                    v_head_index
                  })
                  |> ignore
                }
              }
              ({
                v_index = @bridge.add(v_index, @bridge.value(1))
                v_index
              })
              |> ignore
            }
          }
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_nodes, "at", [
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ]),
              "reads",
            ),
            @bridge.value(25),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "unchanged fingerprints and blank streamed tails retain the previous projection",
    ),
    @bridge.value(() => {
      let v_tail : @bridge.V = @bridge.construct(v__chat_element.val, [
        @bridge.value("original"),
      ])
      @bridge.invoke(v_with_chat.val, [
        @bridge.list([v_tail]),
        @bridge.value(() => {
          let v_initial_state : @bridge.V = @bridge.invoke(v_state_for.val, [
            @bridge.list([v_tail]),
          ])
          let v_chat : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "projectChatFromDom"),
            [v_initial_state],
          )
          let v_fingerprint : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "chatProjectionFingerprint"),
            [v_initial_state],
          )
          @bridge.put(v_tail, "content", @bridge.value("not yet published"))
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.invoke(@bridge.get(bindings, "projectChatFromDom"), [
              v_initial_state, v_chat, v_fingerprint,
            ]),
            v_chat,
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_tail, "reads"),
            @bridge.value(1),
          ])
          |> ignore
          for
            item_5061 in @bridge.entries(
              @bridge.list([
                @bridge.value(""),
                @bridge.value(" \t\n"),
                @bridge.value("﻿　"),
              ]),
            ) {
            let v_blank : @bridge.V = item_5061
            @bridge.put(v_tail, "content", v_blank) |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.invoke(@bridge.get(bindings, "projectChatFromDom"), [
                @bridge.invoke(v_state_for.val, [
                  @bridge.list([v_tail]),
                  @bridge.value("2"),
                ]),
                v_chat,
                v_fingerprint,
              ]),
              v_chat,
            ])
            |> ignore
          }
          @bridge.put(v_tail, "content", @bridge.value("completion  \n"))
          |> ignore
          @bridge.put(
            @bridge.get(v_tail, "dataset"),
            "chatRole",
            @bridge.value("assistant"),
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.invoke(@bridge.get(bindings, "projectChatFromDom"), [
              @bridge.invoke(v_state_for.val, [
                @bridge.list([v_tail]),
                @bridge.value("3"),
              ]),
              v_chat,
              v_fingerprint,
            ]),
            @bridge.list([
              @bridge.object([
                ("role", @bridge.value("assistant")),
                ("content", @bridge.value("completion  \n")),
              ]),
            ]),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "typed fragments keep their existing raw payload and role rules",
    ),
    @bridge.value(() => {
      let v_nodes : @bridge.V = @bridge.list([
        @bridge.construct(v__chat_element.val, [
          @bridge.value("  "),
          @bridge.value("source_ref"),
          @bridge.value(true),
        ]),
        @bridge.construct(v__chat_element.val, [
          @bridge.value("{\"path\":\"x<&😀\"}"),
          @bridge.value(" artifact_ref "),
          @bridge.value(true),
        ]),
        @bridge.construct(v__chat_element.val, [
          @bridge.value(""),
          @bridge.value("source_ref"),
          @bridge.value(true),
        ]),
        @bridge.construct(v__chat_element.val, [
          @bridge.value("payload"),
          @bridge.value("  "),
          @bridge.value(true),
        ]),
        @bridge.construct(v__chat_element.val, [
          @bridge.value("  "),
          @bridge.value("assistant"),
        ]),
        @bridge.construct(v__chat_element.val, [
          @bridge.value(" keep\n "),
          @bridge.value(" assistant "),
        ]),
      ])
      @bridge.invoke(v_with_chat.val, [
        v_nodes,
        @bridge.value(() => {
          @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.invoke(@bridge.get(bindings, "projectChatFromDom"), [
              @bridge.invoke(v_state_for.val, [v_nodes]),
            ]),
            @bridge.list([
              @bridge.object([
                ("role", @bridge.value("source_ref")),
                ("content", @bridge.value("  ")),
              ]),
              @bridge.object([
                ("role", @bridge.value("artifact_ref")),
                ("content", @bridge.value("{\"path\":\"x<&😀\"}")),
              ]),
              @bridge.object([
                ("role", @bridge.value("assistant")),
                ("content", @bridge.value(" keep\n ")),
              ]),
            ]),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "markdown, raw and plain-text projections use the original content exactly once",
    ),
    @bridge.value(() => {
      let v_markdown : @bridge.V = @bridge.construct(v__chat_element.val, [
        @bridge.value("Markdown"),
      ])
      @bridge.put(
        v_markdown,
        "querySelector",
        @bridge.value((v_selector : @bridge.V) => {
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            v_selector,
            @bridge.value(":scope > .wiki-chat-markdown"),
          ])
          |> ignore
          return @bridge.object([
            ("textContent", @bridge.get(v_markdown, "content")),
          ])
        }),
      )
      |> ignore
      let v_raw : @bridge.V = @bridge.construct(v__chat_element.val, [
        @bridge.value("rendered"),
      ])
      @bridge.put(
        @bridge.get(v_raw, "dataset"),
        "markdownRaw",
        @bridge.value("**authored**"),
      )
      |> ignore
      let v_children : @bridge.V = @bridge.list([
        v_raw,
        v_markdown,
        @bridge.construct(v__chat_element.val, [@bridge.value("plain")]),
      ])
      @bridge.invoke(v_with_chat.val, [
        v_children,
        @bridge.value(() => {
          @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.call(
              @bridge.invoke(@bridge.get(bindings, "projectChatFromDom"), [
                @bridge.invoke(v_state_for.val, [v_children]),
              ]),
              "map",
              [@bridge.value((v_i : @bridge.V) => @bridge.get(v_i, "content"))],
            ),
            @bridge.list([
              @bridge.value("**authored**"),
              @bridge.value("Markdown"),
              @bridge.value("plain"),
            ]),
          ])
        }),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_raw, "reads"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "state arriving before its message nodes never commits a partial restoration",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_6808 : @bridge.V = @bridge.resolve(
          @bridge.invoke(
            @bridge.get(bindings, "load:./workspace-features-runtime.js"),
            [],
          ),
        )
        let v_chat_projection_ready : @bridge.V = @bridge.get(
          group_6808, "chatProjectionReady",
        )
        let v_state : @bridge.V = @bridge.object([
          ("workspace_mode", @bridge.value("Wiki")),
          ("workspace_id", @bridge.value("weekly")),
          ("task_id", @bridge.value("report")),
          ("chat_projection_key", @bridge.value("a")),
          ("chat_count", @bridge.value(2)),
          ("chat_tail_bytes", @bridge.value(8)),
        ])
        let v_thread : @bridge.V = @bridge.object([
          ("dataset", @bridge.object([("chatProjection", @bridge.value("a"))])),
          ("children", @bridge.list([])),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_invoke(v_chat_projection_ready, [
            v_state, @bridge.null_value,
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_invoke(v_chat_projection_ready, [v_state, v_thread]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_thread, "children"), "push", [
          @bridge.checked_construct(v__chat_element.val, [
            @bridge.value("Report"),
          ]),
          @bridge.checked_construct(v__chat_element.val, [
            @bridge.value("Answer"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_invoke(v_chat_projection_ready, [v_state, v_thread]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_invoke(v_chat_projection_ready, [
            {
              let object_7346 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_7346, v_state,
              ])
              |> ignore
              @bridge.put(object_7346, "task_id", @bridge.value("prior"))
              |> ignore
              @bridge.put(
                object_7346,
                "chat_projection_key",
                @bridge.value("b"),
              )
              |> ignore
              object_7346
            },
            v_thread,
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_invoke(v_chat_projection_ready, [
            {
              let object_7447 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_7447, v_state,
              ])
              |> ignore
              @bridge.put(object_7447, "workspace_id", @bridge.value("other"))
              |> ignore
              @bridge.put(
                object_7447,
                "chat_projection_key",
                @bridge.value("c"),
              )
              |> ignore
              object_7447
            },
            v_thread,
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_invoke(v_chat_projection_ready, [
            {
              let object_7553 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_7553, v_state,
              ])
              |> ignore
              @bridge.put(object_7553, "chat_count", @bridge.value(0)) |> ignore
              object_7553
            },
            v_thread,
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_invoke(v_chat_projection_ready, [
            {
              let object_7627 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_7627, v_state,
              ])
              |> ignore
              @bridge.put(object_7627, "workspace_mode", @bridge.value("Desk"))
              |> ignore
              object_7627
            },
            @bridge.null_value,
          ]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a rendered result retains its typed payload after its styling class changes",
    ),
    @bridge.value(() => {
      let v_message : @bridge.V = @bridge.construct(v__chat_element.val, [
        @bridge.value("Report"),
      ])
      let v_receipt : @bridge.V = @bridge.construct(v__chat_element.val, [
        @bridge.value("Done"),
      ])
      @bridge.put(
        v_receipt,
        "dataset",
        @bridge.object([
          ("kind", @bridge.value("background_result")),
          ("payload", @bridge.value("{\"summary\":\"Complete\"}")),
        ]),
      )
      |> ignore
      @bridge.put(
        v_receipt,
        "classList",
        @bridge.object([
          (
            "contains",
            @bridge.value((v_name : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  v_name,
                  @bridge.value("wiki-chat-background-result"),
                ),
              )
            }),
          ),
        ]),
      )
      |> ignore
      @bridge.invoke(v_with_chat.val, [
        @bridge.list([v_message, v_receipt]),
        @bridge.value(() => {
          @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.call(
              @bridge.invoke(@bridge.get(bindings, "projectChatFromDom"), [
                @bridge.invoke(v_state_for.val, [
                  @bridge.list([v_message, v_receipt]),
                ]),
              ]),
              "at",
              [@bridge.value(-@bridge.number(@bridge.value(1)))],
            ),
            @bridge.object([
              ("role", @bridge.value("background_result")),
              ("content", @bridge.value("{\"summary\":\"Complete\"}")),
            ]),
          ])
        }),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
