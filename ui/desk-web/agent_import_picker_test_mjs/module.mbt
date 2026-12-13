///|
/// ui/rabbita-desk/agent-import-picker.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_harness : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_binding_harness : Ref[@bridge.V] = Ref(@bridge.missing)
  v_harness.val = @bridge.value((v_action : @bridge.V, arg_1 : @bridge.V) => {
    let group_156 : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_read_error : @bridge.V = @bridge.defaulted(
      @bridge.get(group_156, "readError"),
      () => @bridge.value(false),
    )
    let v_input : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_listeners : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_timers : @bridge.V = @bridge.list([])
    let mut v_removed : @bridge.V = @bridge.value(false)
    let mut v_reads : @bridge.V = @bridge.value(0)
    v_input.val = @bridge.object([
      ("files", @bridge.list([])),
      (
        "click",
        @bridge.value(() => {
          @bridge.invoke(@bridge.global("queueMicrotask"), [
            @bridge.value(() => {
              @bridge.invoke(v_action, [v_input.val, v_listeners, v_timers])
            }),
          ])
          |> ignore
          @bridge.missing
        }),
      ),
      (
        "remove",
        @bridge.value(() => {
          ({
            v_removed = @bridge.value(true)
            v_removed
          })
          |> ignore
          @bridge.missing
        }),
      ),
    ])
    let v_context : @bridge.V = @bridge.object([
      (
        "document",
        @bridge.object([
          ("createElement", @bridge.value(() => v_input.val)),
          (
            "body",
            @bridge.object([
              ("appendChild", @bridge.value(() => @bridge.missing)),
            ]),
          ),
        ]),
      ),
      (
        "window",
        @bridge.object([
          (
            "addEventListener",
            @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
              @bridge.call(v_listeners, "set", [v_name, v_callback]) |> ignore
              @bridge.missing
            }),
          ),
          (
            "removeEventListener",
            @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.call(v_listeners, "get", [v_name]),
                      v_callback,
                    ),
                  ),
                ) {
                @bridge.call(v_listeners, "delete", [v_name]) |> ignore
              }
              @bridge.missing
            }),
          ),
        ]),
      ),
      (
        "setTimeout",
        @bridge.value((v_callback : @bridge.V) => {
          @bridge.call(v_timers, "push", [v_callback]) |> ignore
          @bridge.missing
        }),
      ),
      (
        "FileReader",
        @bridge.factory(_ => {
          let instance_782 = @bridge.call(@bridge.global("Object"), "create", [
            @bridge.get(@bridge.global("Object"), "prototype"),
          ])
          @bridge.put(
            instance_782,
            "readAsDataURL",
            @bridge.value((v_file : @bridge.V) => {
              ({
                v_reads = @bridge.add(v_reads, @bridge.value(1))
                v_reads
              })
              |> ignore
              @bridge.invoke(@bridge.global("queueMicrotask"), [
                @bridge.value(() => {
                  if @bridge.truth(v_read_error) {
                    @bridge.call(instance_782, "onerror", []) |> ignore
                  } else {
                    @bridge.put(
                      instance_782,
                      "result",
                      @bridge.get(v_file, "data"),
                    )
                    |> ignore
                    @bridge.call(instance_782, "onload", []) |> ignore
                  }
                  @bridge.missing
                }),
              ])
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          instance_782
        }),
      ),
    ])
    let v_pick : @bridge.V = @bridge.value(() => {
      @bridge.invoke(@bridge.get(bindings, "pickAgent"), [v_context])
    })
    return {
      let object_1046 = @bridge.object([])
      @bridge.put(object_1046, "pick", v_pick) |> ignore
      @bridge.put(object_1046, "input", v_input.val) |> ignore
      @bridge.put(object_1046, "listeners", v_listeners) |> ignore
      @bridge.put(object_1046, "timers", v_timers) |> ignore
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        object_1046,
        @bridge.value("removed"),
        @bridge.object([
          ("get", @bridge.value(() => { return v_removed })),
          ("configurable", @bridge.value(true)),
          ("enumerable", @bridge.value(true)),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        object_1046,
        @bridge.value("reads"),
        @bridge.object([
          ("get", @bridge.value(() => { return v_reads })),
          ("configurable", @bridge.value(true)),
          ("enumerable", @bridge.value(true)),
        ]),
      ])
      |> ignore
      object_1046
    }
  })
  v_binding_harness.val = @bridge.value((v_action : @bridge.V) => {
    let v_input : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_listeners : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_timers : @bridge.V = @bridge.list([])
    let mut v_removed : @bridge.V = @bridge.value(false)
    let mut v_reads : @bridge.V = @bridge.value(0)
    v_input.val = @bridge.object([
      ("files", @bridge.list([])),
      (
        "click",
        @bridge.value(() => {
          @bridge.invoke(@bridge.global("queueMicrotask"), [
            @bridge.value(() => {
              @bridge.invoke(v_action, [v_input.val, v_listeners, v_timers])
            }),
          ])
          |> ignore
          @bridge.missing
        }),
      ),
      (
        "remove",
        @bridge.value(() => {
          ({
            v_removed = @bridge.value(true)
            v_removed
          })
          |> ignore
          @bridge.missing
        }),
      ),
    ])
    let v_pick : @bridge.V = @bridge.value(() => {
      @bridge.invoke(@bridge.get(bindings, "pickBinding"), [
        @bridge.object([
          (
            "document",
            @bridge.object([
              ("createElement", @bridge.value(() => v_input.val)),
              (
                "body",
                @bridge.object([
                  ("appendChild", @bridge.value(() => @bridge.missing)),
                ]),
              ),
            ]),
          ),
          (
            "window",
            @bridge.object([
              (
                "addEventListener",
                @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
                  @bridge.call(v_listeners, "set", [v_name, v_callback])
                  |> ignore
                  @bridge.missing
                }),
              ),
              (
                "removeEventListener",
                @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.call(v_listeners, "get", [v_name]),
                          v_callback,
                        ),
                      ),
                    ) {
                    @bridge.call(v_listeners, "delete", [v_name]) |> ignore
                  }
                  @bridge.missing
                }),
              ),
            ]),
          ),
          (
            "setTimeout",
            @bridge.value((v_callback : @bridge.V) => {
              @bridge.call(v_timers, "push", [v_callback]) |> ignore
              @bridge.missing
            }),
          ),
        ]),
      ])
    })
    return {
      let object_4208 = @bridge.object([])
      @bridge.put(object_4208, "pick", v_pick) |> ignore
      @bridge.put(object_4208, "input", v_input.val) |> ignore
      @bridge.put(object_4208, "listeners", v_listeners) |> ignore
      @bridge.put(object_4208, "timers", v_timers) |> ignore
      @bridge.put(
        object_4208,
        "file",
        @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V, arg_2 : @bridge.V) => {
          let v_name : @bridge.V = @bridge.defaulted(arg_0, () => {
            @bridge.value("original.binding.json")
          })
          let v_size : @bridge.V = @bridge.defaulted(arg_1, () => {
            @bridge.value(64)
          })
          let v_content : @bridge.V = @bridge.defaulted(arg_2, () => {
            @bridge.value("{}")
          })
          return @bridge.object([
            ("name", v_name),
            ("size", v_size),
            ("lastModified", @bridge.value(1)),
            (
              "text",
              @bridge.value(() => {
                @bridge.promise(() => {
                  ({
                    v_reads = @bridge.add(v_reads, @bridge.value(1))
                    v_reads
                  })
                  |> ignore
                  return v_content
                })
              }),
            ),
          ])
        }),
      )
      |> ignore
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        object_4208,
        @bridge.value("reads"),
        @bridge.object([
          ("get", @bridge.value(() => { return v_reads })),
          ("configurable", @bridge.value(true)),
          ("enumerable", @bridge.value(true)),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        object_4208,
        @bridge.value("removed"),
        @bridge.object([
          ("get", @bridge.value(() => { return v_removed })),
          ("configurable", @bridge.value(true)),
          ("enumerable", @bridge.value(true)),
        ]),
      ])
      |> ignore
      object_4208
    }
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "package picker reads one immutable file once and cleans transient controls",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.value((v_input : @bridge.V) => {
            @bridge.put(
              v_input,
              "files",
              @bridge.list([
                @bridge.object([
                  ("name", @bridge.value("shared.moonbook-agent")),
                  ("size", @bridge.value(707957)),
                  ("lastModified", @bridge.value(1)),
                  (
                    "data",
                    @bridge.value("data:application/octet-stream;base64,e30="),
                  ),
                ]),
              ]),
            )
            |> ignore
            @bridge.call(v_input, "onchange", []) |> ignore
            @bridge.missing
          }),
        ])
        let v_result : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [@bridge.resolve(@bridge.checked_call(v_h, "pick", []))],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_result, "ok"),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_result, "files"), "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_result, "files"),
              @bridge.text(@bridge.value(0)),
            ),
            "name",
          ),
          @bridge.value("shared.moonbook-agent"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_result, "files"),
              @bridge.text(@bridge.value(0)),
            ),
            "content",
          ),
          @bridge.value("data:application/octet-stream;base64,e30="),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_h, "reads"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "input"), "accept"),
          @bridge.value(".moonbook-agent"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_h, "removed"),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "listeners"), "size"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "package picker cancel and focus fallback settle without upload bytes",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_1942 in @bridge.entries(
            @bridge.list([
              @bridge.value((v_input : @bridge.V) => {
                @bridge.call(v_input, "oncancel", [])
              }),
              @bridge.value((
                _v__input : @bridge.V,
                v_listeners : @bridge.V,
                v_timers : @bridge.V,
              ) => {
                @bridge.invoke(
                  @bridge.call(v_listeners, "get", [@bridge.value("focus")]),
                  [],
                )
                |> ignore
                @bridge.call(v_timers, @bridge.text(@bridge.value(0)), [])
                |> ignore
                @bridge.missing
              }),
            ]),
          ) {
          let v_action : @bridge.V = item_1942
          let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [v_action])
          let v_result : @bridge.V = @bridge.checked_call(
            @bridge.global("JSON"),
            "parse",
            [@bridge.resolve(@bridge.checked_call(v_h, "pick", []))],
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            v_result,
            @bridge.object([
              ("ok", @bridge.value(true)),
              ("files", @bridge.list([])),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_h, "reads"),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_h, "removed"),
            @bridge.value(true),
          ])
          |> ignore
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "package picker rejects wrong extension empty oversized and unreadable files",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_result : Ref[@bridge.V] = Ref(@bridge.missing)
        for
          item_2369 in @bridge.entries(
            @bridge.list([
              @bridge.object([
                ("name", @bridge.value("book.zip")),
                ("size", @bridge.value(1)),
              ]),
              @bridge.object([
                ("name", @bridge.value("book.moonbook-agent")),
                ("size", @bridge.value(0)),
              ]),
              @bridge.object([
                ("name", @bridge.value("book.moonbook-agent")),
                (
                  "size",
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(64)) *
                          @bridge.number(@bridge.value(1024)),
                        ),
                      ) *
                      @bridge.number(@bridge.value(1024)),
                    ),
                    @bridge.value(1),
                  ),
                ),
              ]),
            ]),
          ) {
          let v_file : @bridge.V = item_2369
          let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
            @bridge.value((v_input : @bridge.V) => {
              @bridge.put(v_input, "files", @bridge.list([v_file])) |> ignore
              @bridge.call(v_input, "onchange", []) |> ignore
              @bridge.missing
            }),
          ])
          let v_result : @bridge.V = @bridge.checked_call(
            @bridge.global("JSON"),
            "parse",
            [@bridge.resolve(@bridge.checked_call(v_h, "pick", []))],
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_result, "ok"),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_h, "reads"),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_h, "removed"),
            @bridge.value(true),
          ])
          |> ignore
        }
        v_h.val = @bridge.checked_invoke(v_harness.val, [
          @bridge.value((v_input : @bridge.V) => {
            @bridge.put(
              v_input,
              "files",
              @bridge.list([
                @bridge.object([
                  ("name", @bridge.value("book.moonbook-agent")),
                  ("size", @bridge.value(1)),
                ]),
              ]),
            )
            |> ignore
            @bridge.call(v_input, "onchange", []) |> ignore
            @bridge.missing
          }),
          @bridge.object([("readError", @bridge.value(true))]),
        ])
        v_result.val = @bridge.checked_call(@bridge.global("JSON"), "parse", [
          @bridge.resolve(@bridge.checked_call(v_h.val, "pick", [])),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_result.val, "ok"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_result.val, "error"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Could not read"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_h.val, "removed"),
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
      "package picker ignores duplicate change and delayed focus events",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.value((
            v_input : @bridge.V,
            v_listeners : @bridge.V,
            v_timers : @bridge.V,
          ) => {
            @bridge.put(
              v_input,
              "files",
              @bridge.list([
                @bridge.object([
                  ("name", @bridge.value("shared.moonbook-agent")),
                  ("size", @bridge.value(1)),
                  ("lastModified", @bridge.value(1)),
                  (
                    "data",
                    @bridge.value("data:application/octet-stream;base64,e30="),
                  ),
                ]),
              ]),
            )
            |> ignore
            @bridge.invoke(
              @bridge.call(v_listeners, "get", [@bridge.value("focus")]),
              [],
            )
            |> ignore
            @bridge.call(v_input, "onchange", []) |> ignore
            @bridge.call(v_input, "onchange", []) |> ignore
            @bridge.call(v_timers, @bridge.text(@bridge.value(0)), []) |> ignore
            @bridge.missing
          }),
        ])
        let v_result : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [@bridge.resolve(@bridge.checked_call(v_h, "pick", []))],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_result, "ok"),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_h, "reads"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_result, "files"), "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Town binding picker reads original text once and cleans controls after repeated events",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_original : @bridge.V = @bridge.value(
          "{\"contract\":\"moontown.portable-listing-binding.v1\"}",
        )
        v_h.val = @bridge.checked_invoke(v_binding_harness.val, [
          @bridge.value((
            v_input : @bridge.V,
            v_listeners : @bridge.V,
            v_timers : @bridge.V,
          ) => {
            @bridge.put(
              v_input,
              "files",
              @bridge.list([
                @bridge.call(v_h.val, "file", [
                  @bridge.value("original.binding.json"),
                  @bridge.get(v_original, "length"),
                  v_original,
                ]),
              ]),
            )
            |> ignore
            @bridge.invoke(
              @bridge.call(v_listeners, "get", [@bridge.value("focus")]),
              [],
            )
            |> ignore
            @bridge.call(v_input, "onchange", []) |> ignore
            @bridge.call(v_input, "onchange", []) |> ignore
            @bridge.call(v_timers, @bridge.text(@bridge.value(0)), []) |> ignore
            @bridge.missing
          }),
        ])
        let v_result : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [@bridge.resolve(@bridge.checked_call(v_h.val, "pick", []))],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_result, "ok"),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_result, "files"),
              @bridge.text(@bridge.value(0)),
            ),
            "content",
          ),
          v_original,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_h.val, "reads"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_h.val, "removed"),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h.val, "listeners"), "size"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Town binding cancel and focus fallback do not read a file or start import",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_5198 in @bridge.entries(
            @bridge.list([
              @bridge.value((v_input : @bridge.V) => {
                @bridge.call(v_input, "oncancel", [])
              }),
              @bridge.value((
                _v__input : @bridge.V,
                v_listeners : @bridge.V,
                v_timers : @bridge.V,
              ) => {
                @bridge.invoke(
                  @bridge.call(v_listeners, "get", [@bridge.value("focus")]),
                  [],
                )
                |> ignore
                @bridge.call(v_timers, @bridge.text(@bridge.value(0)), [])
                |> ignore
                @bridge.missing
              }),
            ]),
          ) {
          let v_action : @bridge.V = item_5198
          let v_h : @bridge.V = @bridge.checked_invoke(v_binding_harness.val, [
            v_action,
          ])
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.checked_call(@bridge.global("JSON"), "parse", [
              @bridge.resolve(@bridge.checked_call(v_h, "pick", [])),
            ]),
            @bridge.object([
              ("ok", @bridge.value(true)),
              ("files", @bridge.list([])),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_h, "reads"),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_h, "removed"),
            @bridge.value(true),
          ])
          |> ignore
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Town binding picker rejects wrong extension size and read failure without retaining controls",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : Ref[@bridge.V] = Ref(@bridge.missing)
        for
          item_5623 in @bridge.entries(
            @bridge.list([
              @bridge.list([@bridge.value("binding.txt"), @bridge.value(1)]),
              @bridge.list([@bridge.value("binding.json"), @bridge.value(0)]),
              @bridge.list([
                @bridge.value("binding.json"),
                @bridge.add(
                  @bridge.value(
                    @bridge.number(@bridge.value(128)) *
                    @bridge.number(@bridge.value(1024)),
                  ),
                  @bridge.value(1),
                ),
              ]),
            ]),
          ) {
          let group_5634 : @bridge.V = item_5623
          let v_name : @bridge.V = @bridge.get(group_5634, "0")
          let v_size : @bridge.V = @bridge.get(group_5634, "1")
          let v_h : Ref[@bridge.V] = Ref(@bridge.missing)
          v_h.val = @bridge.checked_invoke(v_binding_harness.val, [
            @bridge.value((v_input : @bridge.V) => {
              @bridge.put(
                v_input,
                "files",
                @bridge.list([@bridge.call(v_h.val, "file", [v_name, v_size])]),
              )
              |> ignore
              @bridge.call(v_input, "onchange", []) |> ignore
              @bridge.missing
            }),
          ])
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.checked_call(@bridge.global("JSON"), "parse", [
                @bridge.resolve(@bridge.checked_call(v_h.val, "pick", [])),
              ]),
              "ok",
            ),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_h.val, "reads"),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_h.val, "removed"),
            @bridge.value(true),
          ])
          |> ignore
        }
        v_h.val = @bridge.checked_invoke(v_binding_harness.val, [
          @bridge.value((v_input : @bridge.V) => {
            @bridge.put(
              v_input,
              "files",
              @bridge.list([
                @bridge.object([
                  ("name", @bridge.value("binding.json")),
                  ("size", @bridge.value(10)),
                  (
                    "text",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        return @bridge.invalid(
                          @bridge.checked_construct(@bridge.global("Error"), [
                            @bridge.value("read failed"),
                          ]),
                        )
                      })
                    }),
                  ),
                ]),
              ]),
            )
            |> ignore
            @bridge.call(v_input, "onchange", []) |> ignore
            @bridge.missing
          }),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(@bridge.global("JSON"), "parse", [
              @bridge.resolve(@bridge.checked_call(v_h.val, "pick", [])),
            ]),
            "ok",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_h.val, "removed"),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
