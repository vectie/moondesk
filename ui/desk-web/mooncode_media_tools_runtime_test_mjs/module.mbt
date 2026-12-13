///|
/// ui/rabbita-desk/mooncode-media-tools-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_finish_recognition : Ref[@bridge.V] = Ref(@bridge.missing)
  v_fixture.val = @bridge.value(() => {
    let v__element : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_target : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_recognition : Ref[@bridge.V] = Ref(@bridge.missing)
    let v__recognition : Ref[@bridge.V] = Ref(@bridge.missing)
    v__element.val = @bridge.factory(arguments => {
      let instance_268 = @bridge.call(@bridge.global("Object"), "create", [
        @bridge.get(@bridge.global("Object"), "prototype"),
      ])
      @bridge.put(
        instance_268,
        "addEventListener",
        @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
          @bridge.put(
            @bridge.get(instance_268, "events"),
            @bridge.text(v_name),
            v_callback,
          )
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_268,
        "setAttribute",
        @bridge.value((v_name : @bridge.V, v_value : @bridge.V) => {
          @bridge.put(instance_268, @bridge.text(v_name), v_value) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_268,
        "getAttribute",
        @bridge.value((v_name : @bridge.V) => {
          return @bridge.or_else(
            @bridge.get(instance_268, @bridge.text(v_name)),
            () => @bridge.null_value,
          )
        }),
      )
      |> ignore
      @bridge.put(
        instance_268,
        "append",
        @bridge.variadic(
          @bridge.value((v_children : @bridge.V) => {
            for item_660 in @bridge.entries(v_children) {
              let v_child : @bridge.V = item_660
              @bridge.put(v_child, "parentElement", instance_268) |> ignore
              @bridge.call(@bridge.get(instance_268, "children"), "push", [
                v_child,
              ])
              |> ignore
            }
            @bridge.missing
          }),
        ),
      )
      |> ignore
      @bridge.put(
        instance_268,
        "insertBefore",
        @bridge.value((v_child : @bridge.V, v_reference : @bridge.V) => {
          @bridge.put(v_child, "parentElement", instance_268) |> ignore
          @bridge.put(
            instance_268,
            "children",
            @bridge.call(@bridge.get(instance_268, "children"), "filter", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(!@bridge.equal(v_item, v_child))
              }),
            ]),
          )
          |> ignore
          let v_index : @bridge.V = @bridge.call(
            @bridge.get(instance_268, "children"),
            "indexOf",
            [v_reference],
          )
          @bridge.call(@bridge.get(instance_268, "children"), "splice", [
            if @bridge.truth(
                @bridge.value(@bridge.compare(v_index, @bridge.value(0), "<")),
              ) {
              @bridge.get(@bridge.get(instance_268, "children"), "length")
            } else {
              v_index
            },
            @bridge.value(0),
            v_child,
          ])
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        instance_268,
        @bridge.value("nextElementSibling"),
        @bridge.object([
          (
            "get",
            @bridge.value(() => {
              let v_siblings : @bridge.V = @bridge.alternative(
                @bridge.get(
                  @bridge.get(instance_268, "parentElement"),
                  "children",
                ),
                () => @bridge.list([]),
              )
              return @bridge.alternative(
                @bridge.get(
                  v_siblings,
                  @bridge.text(
                    @bridge.add(
                      @bridge.call(v_siblings, "indexOf", [instance_268]),
                      @bridge.value(1),
                    ),
                  ),
                ),
                () => @bridge.null_value,
              )
            }),
          ),
          ("set", @bridge.missing),
        ]),
      ])
      |> ignore
      @bridge.put(
        instance_268,
        "contains",
        @bridge.value((v_element : @bridge.V) => {
          return @bridge.alternative(
            @bridge.value(@bridge.equal(v_element, instance_268)),
            () => {
              @bridge.call(@bridge.get(instance_268, "children"), "some", [
                @bridge.value((v_child : @bridge.V) => {
                  @bridge.call(v_child, "contains", [v_element])
                }),
              ])
            },
          )
        }),
      )
      |> ignore
      @bridge.put(
        instance_268,
        "querySelector",
        @bridge.value(() => { return @bridge.null_value }),
      )
      |> ignore
      @bridge.put(
        instance_268,
        "dispatchEvent",
        @bridge.value((v_event : @bridge.V) => {
          @bridge.method_if(
            @bridge.get(instance_268, "events"),
            @bridge.text(@bridge.get(v_event, "type")),
            [v_event],
          )
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_268,
        "click",
        @bridge.value(() => {
          @bridge.method_if(@bridge.get(instance_268, "events"), "click", [])
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_268,
        "closest",
        @bridge.value(() => { return v_target.val }),
      )
      |> ignore
      @bridge.put(
        instance_268,
        "focus",
        @bridge.value(() => {
          @bridge.put(instance_268, "focused", @bridge.value(true)) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.invoke(
        @bridge.value(() => {
          @bridge.put(instance_268, "dataset", @bridge.object([])) |> ignore
          @bridge.put(instance_268, "events", @bridge.object([])) |> ignore
          @bridge.put(instance_268, "children", @bridge.list([])) |> ignore
          @bridge.put(instance_268, "value", @bridge.value("")) |> ignore
          @bridge.put(instance_268, "textContent", @bridge.value("")) |> ignore
          @bridge.put(instance_268, "isConnected", @bridge.value(true))
          |> ignore
          @bridge.put(
            instance_268,
            "classList",
            @bridge.object([("add", @bridge.value(() => @bridge.missing))]),
          )
          |> ignore
          @bridge.missing
        }),
        arguments,
      )
      |> ignore
      instance_268
    })
    v_target.val = @bridge.construct(v__element.val, [])
    let v_footer : @bridge.V = @bridge.construct(v__element.val, [])
    let v_attachment : @bridge.V = @bridge.construct(v__element.val, [])
    @bridge.call(v_footer, "append", [v_attachment]) |> ignore
    @bridge.call(v_target.val, "append", [v_footer]) |> ignore
    @bridge.put(
      v_target.val,
      "querySelector",
      @bridge.value((v_selector : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(v_selector, @bridge.value(".composer-footer")),
            ),
          ) {
          v_footer
        } else {
          @bridge.null_value
        }
      }),
    )
    |> ignore
    @bridge.put(
      v_footer,
      "querySelector",
      @bridge.value((v_selector : @bridge.V) => {
        if @bridge.truth(
            @bridge.call(v_selector, "includes", [
              @bridge.value("mooncode-attach-image"),
            ]),
          ) {
          v_attachment
        } else {
          @bridge.null_value
        }
      }),
    )
    |> ignore
    let v_field : @bridge.V = @bridge.construct(v__element.val, [])
    let v_root : @bridge.V = @bridge.construct(v__element.val, [])
    @bridge.put(
      v_root,
      "dataset",
      @bridge.object([
        ("workspaceId", @bridge.value("book")),
        ("sessionId", @bridge.value("chat")),
      ]),
    )
    |> ignore
    let v_send : @bridge.V = @bridge.construct(v__element.val, [])
    let mut v_sent : @bridge.V = @bridge.value(0)
    @bridge.call(v_send, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        ({
          let prior = v_sent
          ({
            v_sent = @bridge.add(v_sent, @bridge.value(1))
            v_sent
          })
          |> ignore
          prior
        })
        |> ignore
        @bridge.put(v_field, "value", @bridge.value("")) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    v_recognition.val = @bridge.list([])
    let v_spoken : @bridge.V = @bridge.list([])
    let v_answers : @bridge.V = @bridge.list([])
    let mut v_mounted : @bridge.V = @bridge.value(false)
    v__recognition.val = @bridge.factory(arguments => {
      let instance_2108 = @bridge.call(@bridge.global("Object"), "create", [
        @bridge.get(@bridge.global("Object"), "prototype"),
      ])
      @bridge.put(instance_2108, "start", @bridge.value(() => @bridge.missing))
      |> ignore
      @bridge.put(instance_2108, "abort", @bridge.value(() => @bridge.missing))
      |> ignore
      @bridge.put(
        instance_2108,
        "stop",
        @bridge.value(() => {
          @bridge.call(instance_2108, "onend", []) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.invoke(
        @bridge.value(() => {
          @bridge.call(v_recognition.val, "push", [instance_2108]) |> ignore
          @bridge.missing
        }),
        arguments,
      )
      |> ignore
      instance_2108
    })
    let v_window : @bridge.V = {
      let object_2252 = @bridge.object([])
      @bridge.put(object_2252, "SpeechRecognition", v__recognition.val)
      |> ignore
      @bridge.put(
        object_2252,
        "SpeechSynthesisUtterance",
        @bridge.factory(arguments => {
          let instance_2320 = @bridge.call(@bridge.global("Object"), "create", [
            @bridge.get(@bridge.global("Object"), "prototype"),
          ])
          @bridge.invoke(
            @bridge.value((v_text : @bridge.V) => {
              @bridge.put(instance_2320, "text", v_text) |> ignore
              @bridge.missing
            }),
            arguments,
          )
          |> ignore
          instance_2320
        }),
      )
      |> ignore
      @bridge.put(
        object_2252,
        "speechSynthesis",
        @bridge.object([
          ("cancel", @bridge.value(() => @bridge.missing)),
          (
            "speak",
            @bridge.value((v_value : @bridge.V) => {
              @bridge.call(v_spoken, "push", [v_value]) |> ignore
              @bridge.missing
            }),
          ),
        ]),
      )
      |> ignore
      @bridge.put(object_2252, "events", @bridge.object([])) |> ignore
      @bridge.put(
        object_2252,
        "addEventListener",
        @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
          @bridge.put(
            @bridge.get(object_2252, "events"),
            @bridge.text(v_name),
            v_callback,
          )
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        object_2252,
        "dispatchEvent",
        @bridge.value(() => @bridge.missing),
      )
      |> ignore
      object_2252
    }
    let v_document : @bridge.V = @bridge.object([
      ("documentElement", @bridge.construct(v__element.val, [])),
      (
        "createElement",
        @bridge.value(() => @bridge.construct(v__element.val, [])),
      ),
      (
        "querySelector",
        @bridge.value((v_selector : @bridge.V) => {
          if @bridge.truth(@bridge.value(!@bridge.truth(v_mounted))) {
            @bridge.null_value
          } else if @bridge.truth(
              @bridge.call(v_selector, "includes", [
                @bridge.value("mooncode-input"),
              ]),
            ) {
            v_field
          } else if @bridge.truth(
              @bridge.call(v_selector, "includes", [
                @bridge.value("mooncode-center"),
              ]),
            ) {
            v_root
          } else if @bridge.truth(
              @bridge.call(v_selector, "includes", [
                @bridge.value("mooncode-send"),
              ]),
            ) {
            v_send
          } else {
            @bridge.null_value
          }
        }),
      ),
      ("querySelectorAll", @bridge.value(() => { return v_answers })),
    ])
    let v_sandbox : @bridge.V = @bridge.object([
      ("iconMarkup", @bridge.get(bindings, "iconMarkup")),
      ("setIconButton", @bridge.get(bindings, "setIconButton")),
      ("document", v_document),
      ("window", v_window),
      ("navigator", @bridge.object([("language", @bridge.value("en-US"))])),
      (
        "SpeechSynthesisUtterance",
        @bridge.get(v_window, "SpeechSynthesisUtterance"),
      ),
      (
        "MutationObserver",
        @bridge.factory(_ => {
          let instance_3073 = @bridge.call(@bridge.global("Object"), "create", [
            @bridge.get(@bridge.global("Object"), "prototype"),
          ])
          @bridge.put(
            instance_3073,
            "observe",
            @bridge.value(() => @bridge.missing),
          )
          |> ignore
          instance_3073
        }),
      ),
      (
        "InputEvent",
        @bridge.factory(arguments => {
          let instance_3113 = @bridge.call(@bridge.global("Object"), "create", [
            @bridge.get(@bridge.global("Object"), "prototype"),
          ])
          @bridge.invoke(
            @bridge.value((v_type : @bridge.V, v_values : @bridge.V) => {
              @bridge.put(instance_3113, "type", v_type) |> ignore
              @bridge.call(@bridge.global("Object"), "assign", [
                instance_3113, v_values,
              ])
              |> ignore
              @bridge.missing
            }),
            arguments,
          )
          |> ignore
          instance_3113
        }),
      ),
      (
        "requestAnimationFrame",
        @bridge.value((v_callback : @bridge.V) => @bridge.invoke(v_callback, [])),
      ),
    ])
    @bridge.put(
      v_sandbox,
      "api",
      @bridge.invoke(@bridge.get(bindings, "instantiate"), [
        @bridge.value("./mooncode-media-tools-runtime.js"),
        v_sandbox,
        @bridge.object([
          ("iconMarkup", @bridge.get(bindings, "iconMarkup")),
          ("setIconButton", @bridge.get(bindings, "setIconButton")),
        ]),
      ]),
    )
    |> ignore
    ({
      v_mounted = @bridge.value(true)
      v_mounted
    })
    |> ignore
    @bridge.call(@bridge.get(v_sandbox, "api"), "installMoonCodeMediaTools", [])
    |> ignore
    return {
      let object_3423 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [object_3423, v_sandbox])
      |> ignore
      @bridge.put(object_3423, "field", v_field) |> ignore
      @bridge.put(object_3423, "root", v_root) |> ignore
      @bridge.put(object_3423, "target", v_target.val) |> ignore
      @bridge.put(object_3423, "footer", v_footer) |> ignore
      @bridge.put(object_3423, "attachment", v_attachment) |> ignore
      @bridge.put(object_3423, "recognition", v_recognition.val) |> ignore
      @bridge.put(object_3423, "spoken", v_spoken) |> ignore
      @bridge.put(object_3423, "answers", v_answers) |> ignore
      @bridge.put(object_3423, "sent", @bridge.value(() => { return v_sent }))
      |> ignore
      object_3423
    }
  })
  v_finish_recognition.val = @bridge.value((
    v_recognition : @bridge.V,
    v_text : @bridge.V,
  ) => {
    let v_result : @bridge.V = @bridge.list([
      @bridge.object([("transcript", v_text)]),
    ])
    @bridge.put(v_result, "isFinal", @bridge.value(true)) |> ignore
    @bridge.call(v_recognition, "onresult", [
      @bridge.object([
        ("resultIndex", @bridge.value(0)),
        ("results", @bridge.list([v_result])),
      ]),
    ])
    |> ignore
    @bridge.call(v_recognition, "onend", []) |> ignore
    @bridge.missing
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "dictation preserves the draft and requires review before sending",
    ),
    @bridge.value(() => {
      let v_f : @bridge.V = @bridge.invoke(v_fixture.val, [])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.get(@bridge.get(v_f, "api"), "state"), "shell"),
          "parentElement",
        ),
        @bridge.get(v_f, "footer"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.get(@bridge.get(v_f, "api"), "state"), "shell"),
          "nextElementSibling",
        ),
        @bridge.get(v_f, "attachment"),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_f, "field"),
        "value",
        @bridge.value("Existing question"),
      )
      |> ignore
      @bridge.call(@bridge.get(v_f, "api"), "startListening", []) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(
          @bridge.get(@bridge.get(@bridge.get(v_f, "api"), "state"), "dictate"),
          "getAttribute",
          [@bridge.value("aria-pressed")],
        ),
        @bridge.value("true"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(
          @bridge.get(@bridge.get(@bridge.get(v_f, "api"), "state"), "dictate"),
          "getAttribute",
          [@bridge.value("aria-label")],
        ),
        @bridge.value("Stop dictation"),
      ])
      |> ignore
      @bridge.invoke(v_finish_recognition.val, [
        @bridge.call(@bridge.get(v_f, "recognition"), "at", [
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ]),
        @bridge.value("Please explain this error"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_f, "field"), "value"),
        @bridge.value("Existing question\nPlease explain this error"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_f, "sent", []),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(
          @bridge.get(@bridge.get(@bridge.get(v_f, "api"), "state"), "dictate"),
          "getAttribute",
          [@bridge.value("aria-pressed")],
        ),
        @bridge.value("false"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "media popover dismisses on Escape with focus return and on outside pointer",
    ),
    @bridge.value(() => {
      let v_f : @bridge.V = @bridge.invoke(v_fixture.val, [])
      @bridge.put(
        @bridge.get(@bridge.get(@bridge.get(v_f, "api"), "state"), "shell"),
        "open",
        @bridge.value(true),
      )
      |> ignore
      let mut v_prevented : @bridge.V = @bridge.value(false)
      @bridge.call(
        @bridge.get(@bridge.get(v_f, "window"), "events"),
        "keydown",
        [
          @bridge.object([
            ("key", @bridge.value("Escape")),
            (
              "preventDefault",
              @bridge.value(() => {
                ({
                  v_prevented = @bridge.value(true)
                  v_prevented
                })
                |> ignore
                @bridge.missing
              }),
            ),
            ("stopPropagation", @bridge.value(() => @bridge.missing)),
          ]),
        ],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.get(@bridge.get(v_f, "api"), "state"), "shell"),
          "open",
        ),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.get(@bridge.get(v_f, "api"), "state"), "summary"),
          "focused",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        v_prevented,
        @bridge.value(true),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(@bridge.get(@bridge.get(v_f, "api"), "state"), "shell"),
        "open",
        @bridge.value(true),
      )
      |> ignore
      @bridge.call(
        @bridge.get(@bridge.get(v_f, "window"), "events"),
        "pointerdown",
        [
          @bridge.object([
            (
              "target",
              @bridge.get(
                @bridge.get(@bridge.get(v_f, "api"), "state"),
                "dictate",
              ),
            ),
          ]),
        ],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.get(@bridge.get(v_f, "api"), "state"), "shell"),
          "open",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(
        @bridge.get(@bridge.get(v_f, "window"), "events"),
        "pointerdown",
        [@bridge.object([("target", @bridge.get(v_f, "field"))])],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.get(@bridge.get(v_f, "api"), "state"), "shell"),
          "open",
        ),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "voice turns send once, wait for a completed answer, then listen again",
    ),
    @bridge.value(() => {
      let v_f : @bridge.V = @bridge.invoke(v_fixture.val, [])
      @bridge.call(
        @bridge.get(
          @bridge.get(@bridge.get(v_f, "api"), "state"),
          "voiceButton",
        ),
        "click",
        [],
      )
      |> ignore
      @bridge.invoke(v_finish_recognition.val, [
        @bridge.call(@bridge.get(v_f, "recognition"), "at", [
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ]),
        @bridge.value("What changed?"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_f, "sent", []),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(@bridge.get(v_f, "api"), "state"), "waiting"),
        @bridge.value(true),
      ])
      |> ignore
      let v_answer : @bridge.V = @bridge.object([
        (
          "dataset",
          @bridge.object([
            ("status", @bridge.value("running")),
            ("commandId", @bridge.value("turn")),
          ]),
        ),
        (
          "querySelector",
          @bridge.value(() => {
            @bridge.object([("innerText", @bridge.value("The build is fixed."))])
          }),
        ),
      ])
      @bridge.call(@bridge.get(v_f, "answers"), "push", [v_answer]) |> ignore
      @bridge.call(@bridge.get(v_f, "api"), "installMoonCodeMediaTools", [])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_f, "spoken"), "length"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_answer, "dataset"),
        "status",
        @bridge.value("done"),
      )
      |> ignore
      @bridge.call(@bridge.get(v_f, "api"), "installMoonCodeMediaTools", [])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_f, "spoken"), "length"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(@bridge.get(v_f, "api"), "state"), "waiting"),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(
        @bridge.get(@bridge.get(v_f, "spoken"), @bridge.text(@bridge.value(0))),
        "onend",
        [],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_f, "recognition"), "length"),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "stopping read aloud prevents a cancelled utterance from resuming",
    ),
    @bridge.value(() => {
      let v_f : @bridge.V = @bridge.invoke(v_fixture.val, [])
      @bridge.call(@bridge.get(v_f, "api"), "speak", [
        @bridge.value("First sentence. Second sentence."),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_f, "spoken"), "length"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_f, "api"), "stopVoice", []) |> ignore
      @bridge.call(
        @bridge.get(@bridge.get(v_f, "spoken"), @bridge.text(@bridge.value(0))),
        "onend",
        [],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_f, "spoken"), "length"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a camera permission result arriving after navigation closes its tracks",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_f : @bridge.V = @bridge.checked_invoke(v_fixture.val, [])
        let mut v_resolve : @bridge.V = @bridge.missing
        let mut v_stopped : @bridge.V = @bridge.value(0)
        @bridge.put(
          @bridge.get(v_f, "navigator"),
          "mediaDevices",
          @bridge.object([
            (
              "getUserMedia",
              @bridge.value(() => {
                @bridge.construct(@bridge.global("Promise"), [
                  @bridge.value((v_done : @bridge.V) => {
                    ({
                      v_resolve = v_done
                      v_resolve
                    })
                    |> ignore
                    @bridge.missing
                  }),
                ])
              }),
            ),
          ]),
        )
        |> ignore
        let v_pending : @bridge.V = @bridge.checked_call(
          @bridge.get(v_f, "api"),
          "startCapture",
          [@bridge.value("camera")],
        )
        @bridge.put(
          @bridge.get(@bridge.get(v_f, "root"), "dataset"),
          "sessionId",
          @bridge.value("another-chat"),
        )
        |> ignore
        @bridge.checked_invoke(v_resolve, [
          @bridge.object([
            (
              "getTracks",
              @bridge.value(() => {
                @bridge.list([
                  @bridge.object([
                    (
                      "stop",
                      @bridge.value(() => {
                        let prior = v_stopped
                        ({
                          v_stopped = @bridge.add(v_stopped, @bridge.value(1))
                          v_stopped
                        })
                        |> ignore
                        prior
                      }),
                    ),
                  ]),
                ])
              }),
            ),
          ]),
        ])
        |> ignore
        @bridge.resolve(v_pending) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_stopped,
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(@bridge.get(v_f, "api"), "state"), "stream"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "switching chats ends provider voice and clears its transient transcript",
    ),
    @bridge.value(() => {
      let v_f : @bridge.V = @bridge.invoke(v_fixture.val, [])
      let mut v_closed : @bridge.V = @bridge.value(0)
      @bridge.put(
        @bridge.get(@bridge.get(v_f, "api"), "state"),
        "realtime",
        @bridge.object([
          (
            "close",
            @bridge.value(() => {
              ({
                let prior = v_closed
                ({
                  v_closed = @bridge.add(v_closed, @bridge.value(1))
                  v_closed
                })
                |> ignore
                prior
              })
              |> ignore
              @bridge.missing
            }),
          ),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.get(@bridge.get(v_f, "api"), "state"),
          "realtimeTranscript",
        ),
        "textContent",
        @bridge.value("You: discuss the previous Book"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(@bridge.get(v_f, "root"), "dataset"),
        "sessionId",
        @bridge.value("another-chat"),
      )
      |> ignore
      @bridge.call(@bridge.get(v_f, "api"), "installMoonCodeMediaTools", [])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        v_closed,
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.get(v_f, "api"), "state"),
            "realtimeTranscript",
          ),
          "textContent",
        ),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
