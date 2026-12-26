///|
/// ui/rabbita-desk/workspace-features-performance.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__fake_element : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_with_fake_chat_dom : Ref[@bridge.V] = Ref(@bridge.missing)
  v_with_fake_chat_dom.val = @bridge.value((
    v_children : @bridge.V,
    v_body : @bridge.V,
  ) => {
    let v_prior_element : @bridge.V = @bridge.get(
      @bridge.global("globalThis"),
      "HTMLElement",
    )
    let v_prior_document : @bridge.V = @bridge.get(
      @bridge.global("globalThis"),
      "document",
    )
    let v_thread : @bridge.V = @bridge.construct(v__fake_element.val, [
      @bridge.value(""),
      @bridge.value(""),
    ])
    @bridge.put(v_thread, "children", v_children) |> ignore
    @bridge.put(
      @bridge.global("globalThis"),
      "HTMLElement",
      v__fake_element.val,
    )
    |> ignore
    @bridge.put(
      @bridge.global("globalThis"),
      "document",
      @bridge.object([
        (
          "querySelector",
          @bridge.value((v_selector : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    v_selector,
                    @bridge.value("[data-testid=\"wiki-chat-thread\"]"),
                  ),
                ),
              ) {
              v_thread
            } else {
              @bridge.null_value
            }
          }),
        ),
      ]),
    )
    |> ignore
    {
      let outcome = @bridge.attempt(() => {
        return Some(@bridge.invoke(v_body, [v_thread]))
      })
      @bridge.put(@bridge.global("globalThis"), "HTMLElement", v_prior_element)
      |> ignore
      @bridge.put(@bridge.global("globalThis"), "document", v_prior_document)
      |> ignore
      match outcome {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => return @bridge.throw_error(failure)
      }
    }
    @bridge.missing
  })
  v__fake_element.val = @bridge.factory(arguments => {
    let instance_278 = @bridge.call(@bridge.global("Object"), "create", [
      @bridge.get(@bridge.global("Object"), "prototype"),
    ])
    @bridge.put(
      instance_278,
      "querySelector",
      @bridge.value((v_selector : @bridge.V) => {
        return if @bridge.truth(
            @bridge.value(
              @bridge.equal(v_selector, @bridge.value(":scope > p")),
            ),
          ) {
          @bridge.object([("textContent", @bridge.get(instance_278, "content"))])
        } else {
          @bridge.null_value
        }
      }),
    )
    |> ignore
    @bridge.invoke(
      @bridge.value((
        v_role : @bridge.V,
        v_content : @bridge.V,
        arg_2 : @bridge.V,
      ) => {
        let v_fragment : @bridge.V = @bridge.defaulted(arg_2, () => {
          @bridge.value(false)
        })
        @bridge.put(instance_278, "children", @bridge.list([])) |> ignore
        @bridge.put(
          instance_278,
          "dataset",
          if @bridge.truth(v_fragment) {
            @bridge.object([("kind", v_role), ("payload", v_content)])
          } else {
            @bridge.object([("chatRole", v_role)])
          },
        )
        |> ignore
        @bridge.put(instance_278, "content", v_content) |> ignore
        @bridge.put(
          instance_278,
          "classList",
          @bridge.object([
            (
              "contains",
              @bridge.value((v_value : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    v_value,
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
    instance_278
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("1 MiB streamed answer fingerprint remains suffix-bounded"),
    @bridge.value(() => {
      let v_response : @bridge.V = @bridge.call(@bridge.value("x"), "repeat", [
        @bridge.value(
          @bridge.number(@bridge.value(1024)) *
          @bridge.number(@bridge.value(1024)),
        ),
      ])
      let v_chat : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
        @bridge.object([("length", @bridge.value(239))]),
        @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
          @bridge.object([
            (
              "role",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.number(v_index) % @bridge.number(@bridge.value(2)),
                  ),
                ) {
                @bridge.value("assistant")
              } else {
                @bridge.value("user")
              },
            ),
            ("content", @bridge.value("message " + @bridge.text(v_index) + "")),
          ])
        }),
      ])
      @bridge.call(v_chat, "push", [
        @bridge.object([
          ("role", @bridge.value("assistant-stream")),
          ("content", v_response),
        ]),
      ])
      |> ignore
      let v_started : @bridge.V = @bridge.call(
        @bridge.get(bindings, "performance"),
        "now",
        [],
      )
      let mut v_fingerprint : @bridge.V = @bridge.value("")
      {
        let mut v_index : @bridge.V = @bridge.value(0)
        while @bridge.truth(
                @bridge.value(
                  @bridge.compare(v_index, @bridge.value(1000), "<"),
                ),
              ) {
          ({
            v_fingerprint = @bridge.invoke(
              @bridge.get(bindings, "conversationPersistenceFingerprint"),
              [
                @bridge.value("task"),
                @bridge.value("documents/large.docx"),
                @bridge.value("working"),
                v_chat,
              ],
            )
            v_fingerprint
          })
          |> ignore
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
        }
      }
      let v_elapsed : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.call(@bridge.get(bindings, "performance"), "now", []),
        ) -
        @bridge.number(v_started),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_fingerprint,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("1048576"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(@bridge.compare(v_elapsed, @bridge.value(250), "<")),
        @bridge.value(
          "suffix fingerprint took " +
          @bridge.text(@bridge.call(v_elapsed, "toFixed", [@bridge.value(1)])) +
          " ms",
        ),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "hundreds of typed locations are parsed without transcript inference",
    ),
    @bridge.value(() => {
      let v_chat : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
        @bridge.object([("length", @bridge.value(600))]),
        @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
          @bridge.object([
            (
              "role",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.number(v_index) % @bridge.number(@bridge.value(2)),
                  ),
                ) {
                @bridge.value("source_ref")
              } else {
                @bridge.value("artifact_ref")
              },
            ),
            (
              "content",
              @bridge.call(@bridge.global("JSON"), "stringify", [
                if @bridge.truth(
                    @bridge.value(
                      @bridge.number(v_index) % @bridge.number(@bridge.value(2)),
                    ),
                  ) {
                  @bridge.object([
                    ("workspace_path", @bridge.value("documents/forecast.xlsx")),
                    (
                      "sheet",
                      @bridge.value(
                        "Sheet " +
                        @bridge.text(
                          @bridge.value(
                            @bridge.number(v_index) %
                            @bridge.number(@bridge.value(8)),
                          ),
                        ) +
                        "",
                      ),
                    ),
                    (
                      "cell_range",
                      @bridge.value(
                        "A" +
                        @bridge.text(v_index) +
                        ":D" +
                        @bridge.text(v_index) +
                        "",
                      ),
                    ),
                    (
                      "label",
                      @bridge.value("Citation " + @bridge.text(v_index) + ""),
                    ),
                  ])
                } else {
                  @bridge.object([
                    (
                      "path",
                      @bridge.value(
                        "outputs/artifact-" + @bridge.text(v_index) + ".xlsx",
                      ),
                    ),
                    (
                      "mime_type",
                      @bridge.value(
                        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                      ),
                    ),
                  ])
                },
              ]),
            ),
          ])
        }),
      ])
      let v_started : @bridge.V = @bridge.call(
        @bridge.get(bindings, "performance"),
        "now",
        [],
      )
      let v_sources : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "typedSourceEntries"),
        [v_chat],
      )
      let v_elapsed : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.call(@bridge.get(bindings, "performance"), "now", []),
        ) -
        @bridge.number(v_started),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_sources, "length"),
        @bridge.value(600),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_sources, @bridge.text(@bridge.value(1))),
            "location",
          ),
          "sheet",
        ),
        @bridge.value("Sheet 1"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(@bridge.compare(v_elapsed, @bridge.value(250), "<")),
        @bridge.value(
          "typed source parsing took " +
          @bridge.text(@bridge.call(v_elapsed, "toFixed", [@bridge.value(1)])) +
          " ms",
        ),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("240-message projection updates only the streamed tail"),
    @bridge.value(() => {
      let v_nodes : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
        @bridge.object([("length", @bridge.value(240))]),
        @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
          @bridge.construct(v__fake_element.val, [
            if @bridge.truth(
                @bridge.value(
                  @bridge.number(v_index) % @bridge.number(@bridge.value(2)),
                ),
              ) {
              @bridge.value("assistant")
            } else {
              @bridge.value("user")
            },
            @bridge.value("message " + @bridge.text(v_index) + ""),
          ])
        }),
      ])
      @bridge.invoke(v_with_fake_chat_dom.val, [
        v_nodes,
        @bridge.value(() => {
          let mut v_state : @bridge.V = @bridge.object([
            ("task_id", @bridge.value("task-long")),
            ("chat_count", @bridge.value(240)),
            ("chat_revision", @bridge.value("0")),
            ("chat_tail_role", @bridge.value("assistant-stream")),
            (
              "chat_tail_bytes",
              @bridge.get(
                @bridge.get(
                  @bridge.call(v_nodes, "at", [
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                  ]),
                  "content",
                ),
                "length",
              ),
            ),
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
          let mut v_chat : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "projectChatFromDom"),
            [v_state, @bridge.list([]), @bridge.value("")],
          )
          let mut v_fingerprint : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "chatProjectionFingerprint"),
            [v_state],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_chat, "length"),
            @bridge.value(240),
          ])
          |> ignore
          // A time budget alone can pass on a fast machine even when every
          // revision walks all 239 earlier messages.
          let first = v_nodes.get_with_index(0)
          let classes = @bridge.get(first, "classList")
          let contains = @bridge.get(classes, "contains")
          let mut scans = 0
          @bridge.put(
            classes,
            "contains",
            @bridge.value((name : @bridge.V) => {
              scans += 1
              @bridge.invoke(contains, [name])
            }),
          )
          |> ignore
          let v_large : @bridge.V = @bridge.call(@bridge.value("x"), "repeat", [
            @bridge.value(
              @bridge.number(@bridge.value(1024)) *
              @bridge.number(@bridge.value(1024)),
            ),
          ])
          @bridge.put(
            @bridge.call(v_nodes, "at", [
              @bridge.value(-@bridge.number(@bridge.value(1))),
            ]),
            "content",
            v_large,
          )
          |> ignore
          ({
            v_state = {
              let object_3495 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_3495, v_state,
              ])
              |> ignore
              @bridge.put(
                object_3495,
                "chat_tail_bytes",
                @bridge.get(v_large, "length"),
              )
              |> ignore
              object_3495
            }
            v_state
          })
          |> ignore
          let v_started : @bridge.V = @bridge.call(
            @bridge.get(bindings, "performance"),
            "now",
            [],
          )
          {
            let mut v_index : @bridge.V = @bridge.value(0)
            while @bridge.truth(
                    @bridge.value(
                      @bridge.compare(v_index, @bridge.value(1000), "<"),
                    ),
                  ) {
              @bridge.put(
                @bridge.call(v_nodes, "at", [
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                ]),
                "content",
                @bridge.value(
                  "" + @bridge.text(v_large) + "" + @bridge.text(v_index) + "",
                ),
              )
              |> ignore
              ({
                v_state = {
                  let object_3691 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_3691, v_state,
                  ])
                  |> ignore
                  @bridge.put(
                    object_3691,
                    "chat_revision",
                    @bridge.invoke(@bridge.global("String"), [
                      @bridge.add(v_index, @bridge.value(1)),
                    ]),
                  )
                  |> ignore
                  @bridge.put(
                    object_3691,
                    "chat_tail_bytes",
                    @bridge.add(
                      @bridge.get(v_large, "length"),
                      @bridge.get(
                        @bridge.invoke(@bridge.global("String"), [v_index]),
                        "length",
                      ),
                    ),
                  )
                  |> ignore
                  object_3691
                }
                v_state
              })
              |> ignore
              let v_next_fingerprint : @bridge.V = @bridge.invoke(
                @bridge.get(bindings, "chatProjectionFingerprint"),
                [v_state],
              )
              ({
                v_chat = @bridge.invoke(
                  @bridge.get(bindings, "projectChatFromDom"),
                  [v_state, v_chat, v_fingerprint],
                )
                v_chat
              })
              |> ignore
              ({
                v_fingerprint = v_next_fingerprint
                v_fingerprint
              })
              |> ignore
              ({
                v_index = @bridge.add(v_index, @bridge.value(1))
                v_index
              })
              |> ignore
            }
          }
          let v_elapsed : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.call(@bridge.get(bindings, "performance"), "now", []),
            ) -
            @bridge.number(v_started),
          )
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(
              @bridge.get(
                @bridge.call(v_chat, "at", [
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                ]),
                "content",
              ),
              "endsWith",
              [@bridge.value("999")],
            ),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.value(scans),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.value(@bridge.compare(v_elapsed, @bridge.value(250), "<")),
            @bridge.value(
              "tail projection took " +
              @bridge.text(
                @bridge.call(v_elapsed, "toFixed", [@bridge.value(1)]),
              ) +
              " ms",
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
      "rapid conversation replacement remains bounded at the visible transcript policy",
    ),
    @bridge.value(() => {
      let v_nodes : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
        @bridge.object([("length", @bridge.value(240))]),
        @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
          @bridge.construct(v__fake_element.val, [
            if @bridge.truth(
                @bridge.value(
                  @bridge.number(v_index) % @bridge.number(@bridge.value(2)),
                ),
              ) {
              @bridge.value("assistant")
            } else {
              @bridge.value("user")
            },
            @bridge.value("file-a message " + @bridge.text(v_index) + ""),
          ])
        }),
      ])
      @bridge.invoke(v_with_fake_chat_dom.val, [
        v_nodes,
        @bridge.value((v_thread : @bridge.V) => {
          let mut v_chat : @bridge.V = @bridge.list([])
          let mut v_fingerprint : @bridge.V = @bridge.value("")
          let v_started : @bridge.V = @bridge.call(
            @bridge.get(bindings, "performance"),
            "now",
            [],
          )
          {
            let mut v_switch_index : @bridge.V = @bridge.value(0)
            while @bridge.truth(
                    @bridge.value(
                      @bridge.compare(v_switch_index, @bridge.value(80), "<"),
                    ),
                  ) {
              @bridge.put(
                v_thread,
                "children",
                @bridge.call(v_nodes, "map", [
                  @bridge.value((_v_node : @bridge.V, v_index : @bridge.V) => {
                    @bridge.construct(v__fake_element.val, [
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.number(v_index) %
                            @bridge.number(@bridge.value(2)),
                          ),
                        ) {
                        @bridge.value("assistant")
                      } else {
                        @bridge.value("user")
                      },
                      @bridge.value(
                        "file-" +
                        @bridge.text(v_switch_index) +
                        " message " +
                        @bridge.text(v_index) +
                        "",
                      ),
                    ])
                  }),
                ]),
              )
              |> ignore
              let v_state : @bridge.V = @bridge.object([
                (
                  "task_id",
                  @bridge.value("task-" + @bridge.text(v_switch_index) + ""),
                ),
                ("chat_count", @bridge.value(240)),
                (
                  "chat_revision",
                  @bridge.invoke(@bridge.global("String"), [v_switch_index]),
                ),
                ("chat_tail_role", @bridge.value("assistant")),
                (
                  "chat_tail_bytes",
                  @bridge.get(
                    @bridge.get(
                      @bridge.call(@bridge.get(v_thread, "children"), "at", [
                        @bridge.value(-@bridge.number(@bridge.value(1))),
                      ]),
                      "content",
                    ),
                    "length",
                  ),
                ),
              ])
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
              ({
                v_switch_index = @bridge.add(v_switch_index, @bridge.value(1))
                v_switch_index
              })
              |> ignore
            }
          }
          let v_elapsed : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.call(@bridge.get(bindings, "performance"), "now", []),
            ) -
            @bridge.number(v_started),
          )
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_chat, "at", [
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ]),
              "content",
            ),
            @bridge.value("file-79 message 239"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.value(@bridge.compare(v_elapsed, @bridge.value(250), "<")),
            @bridge.value(
              "rapid replacement took " +
              @bridge.text(
                @bridge.call(v_elapsed, "toFixed", [@bridge.value(1)]),
              ) +
              " ms",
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
  @bridge.object([])
}
