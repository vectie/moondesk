///|
/// ui/rabbita-desk/mooncode-task-intent-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__element : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__input : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__select : Ref[@bridge.V] = Ref(@bridge.missing)
  v__element.val = @bridge.factory(arguments => {
    let instance_310 = @bridge.call(@bridge.global("Object"), "create", [
      @bridge.get(@bridge.global("Object"), "prototype"),
    ])
    @bridge.put(
      instance_310,
      "append",
      @bridge.variadic(
        @bridge.value((v_children : @bridge.V) => {
          for item_479 in @bridge.entries(v_children) {
            let v_child : @bridge.V = item_479
            @bridge.put(v_child, "parentElement", instance_310) |> ignore
            @bridge.call(@bridge.get(instance_310, "children"), "push", [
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
      instance_310,
      "prepend",
      @bridge.variadic(
        @bridge.value((v_children : @bridge.V) => {
          for
            item_595 in @bridge.entries(@bridge.call(v_children, "reverse", [])) {
            let v_child : @bridge.V = item_595
            @bridge.put(v_child, "parentElement", instance_310) |> ignore
            @bridge.call(@bridge.get(instance_310, "children"), "unshift", [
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
      instance_310,
      "setAttribute",
      @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
        @bridge.put(
          @bridge.get(instance_310, "attributes"),
          @bridge.text(v_key),
          v_value,
        )
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_310,
      "getAttribute",
      @bridge.value((v_key : @bridge.V) => {
        return @bridge.or_else(
          @bridge.get(
            @bridge.get(instance_310, "attributes"),
            @bridge.text(v_key),
          ),
          () => @bridge.null_value,
        )
      }),
    )
    |> ignore
    @bridge.put(
      instance_310,
      "closest",
      @bridge.value(() => {
        return if @bridge.truth(
            @bridge.get(@bridge.get(instance_310, "dataset"), "runtime"),
          ) {
          instance_310
        } else {
          @bridge.method_if(
            @bridge.get(instance_310, "parentElement"),
            "closest",
            [],
          )
        }
      }),
    )
    |> ignore
    @bridge.put(
      instance_310,
      "addEventListener",
      @bridge.value((v_kind : @bridge.V, v_listener : @bridge.V) => {
        @bridge.put(
          @bridge.get(instance_310, "listeners"),
          @bridge.text(v_kind),
          v_listener,
        )
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_310,
      "dispatchEvent",
      @bridge.value((v_event : @bridge.V) => {
        @bridge.put(instance_310, "lastEvent", v_event) |> ignore
        @bridge.method_if(
          @bridge.get(instance_310, "listeners"),
          @bridge.text(@bridge.get(v_event, "type")),
          [v_event],
        )
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_310,
      "querySelector",
      @bridge.value((v_selector : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                v_selector,
                @bridge.value(".mooncode-composer-settings > summary"),
              ),
            ),
          ) {
          return @bridge.or_else(
            @bridge.or_else(
              @bridge.call(@bridge.get(instance_310, "children"), "find", [
                @bridge.value((v_child : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_child, "tag"),
                      @bridge.value("summary"),
                    ),
                  )
                }),
              ]),
              () => {
                @bridge.method_if(
                  @bridge.call(@bridge.get(instance_310, "children"), "find", [
                    @bridge.value((v_child : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_child, "className"),
                          @bridge.value("mooncode-composer-settings"),
                        ),
                      )
                    }),
                  ]),
                  "querySelector",
                  [v_selector],
                )
              },
            ),
            () => @bridge.null_value,
          )
        }
        let group_1353 : @bridge.V = @bridge.alternative(
          @bridge.call(v_selector, "match", [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "^\\[data-(testid|mooncode-control-sync)=\"([^\"]+)\"\\]$",
              ),
              @bridge.value(""),
            ]),
          ]),
          () => @bridge.list([]),
        )
        let v_attr : @bridge.V = @bridge.get(group_1353, "1")
        let v_value : @bridge.V = @bridge.get(group_1353, "2")
        let v_key : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_attr, @bridge.value("testid"))),
          ) {
          @bridge.value("testid")
        } else {
          @bridge.value("mooncodeControlSync")
        }
        for item_1520 in @bridge.entries(@bridge.get(instance_310, "children")) {
          let v_child : @bridge.V = item_1520
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.get(v_child, "dataset"),
                    @bridge.text(v_key),
                  ),
                  v_value,
                ),
              ),
            ) {
            return v_child
          }
          let v_match : @bridge.V = @bridge.call(v_child, "querySelector", [
            v_selector,
          ])
          if @bridge.truth(v_match) {
            return v_match
          }
        }
        return @bridge.null_value
      }),
    )
    |> ignore
    @bridge.invoke(
      @bridge.value((arg_0 : @bridge.V) => {
        let v_tag : @bridge.V = @bridge.defaulted(arg_0, () => {
          @bridge.value("div")
        })
        @bridge.put(instance_310, "tag", v_tag) |> ignore
        @bridge.put(instance_310, "dataset", @bridge.object([])) |> ignore
        @bridge.put(instance_310, "children", @bridge.list([])) |> ignore
        @bridge.put(instance_310, "listeners", @bridge.object([])) |> ignore
        @bridge.put(instance_310, "attributes", @bridge.object([])) |> ignore
        @bridge.missing
      }),
      arguments,
    )
    |> ignore
    instance_310
  })
  v__input.val = @bridge.factory(
    arguments => {
      let instance_1713 = @bridge.inherit_instance(
        v__element.val,
        @bridge.invoke(
          @bridge.value(() => @bridge.list([@bridge.value("input")])),
          arguments,
        ),
      )
      @bridge.invoke(
        @bridge.value(() => {
          @bridge.put(instance_1713, "value", @bridge.value("")) |> ignore
          @bridge.missing
        }),
        arguments,
      )
      |> ignore
      instance_1713
    },
    base=v__element.val,
  )
  v__select.val = @bridge.factory(
    arguments => {
      let instance_1796 = @bridge.inherit_instance(
        v__element.val,
        @bridge.invoke(
          @bridge.value(() => @bridge.list([@bridge.value("select")])),
          arguments,
        ),
      )
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        instance_1796,
        @bridge.value("options"),
        @bridge.object([
          (
            "get",
            @bridge.value(() => {
              return @bridge.get(instance_1796, "children")
            }),
          ),
          ("set", @bridge.missing),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        instance_1796,
        @bridge.value("value"),
        @bridge.object([
          (
            "get",
            @bridge.value(() => {
              return @bridge.or_else(
                @bridge.or_else(
                  @bridge.or_else(@bridge.get(instance_1796, "selectedValue"), () => {
                    @bridge.get(
                      @bridge.call(
                        @bridge.get(instance_1796, "children"),
                        "find",
                        [
                          @bridge.value((v_option : @bridge.V) => {
                            @bridge.get(v_option, "selected")
                          }),
                        ],
                      ),
                      "value",
                    )
                  }),
                  () => {
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(instance_1796, "children"),
                        @bridge.text(@bridge.value(0)),
                      ),
                      "value",
                    )
                  },
                ),
                () => @bridge.value(""),
              )
            }),
          ),
          (
            "set",
            @bridge.value((v_value : @bridge.V) => {
              @bridge.put(instance_1796, "selectedValue", v_value) |> ignore
              @bridge.missing
            }),
          ),
        ]),
      ])
      |> ignore
      @bridge.put(
        instance_1796,
        "replaceChildren",
        @bridge.variadic(
          @bridge.value((v_children : @bridge.V) => {
            @bridge.put(instance_1796, "children", @bridge.list([])) |> ignore
            @bridge.call(
              instance_1796,
              "append",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_children]),
              ]),
            )
            |> ignore
            @bridge.missing
          }),
        ),
      )
      |> ignore
      @bridge.invoke(
        @bridge.value(() => {
          @bridge.put(instance_1796, "selectedValue", @bridge.missing) |> ignore
          @bridge.missing
        }),
        arguments,
      )
      |> ignore
      instance_1796
    },
    base=v__element.val,
  )
  let v_mount : @bridge.V = @bridge.value((arg_0 : @bridge.V) => {
    let v_task_intent : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.value("auto")
    })
    let v_root : @bridge.V = @bridge.construct(v__element.val, [])
    @bridge.put(
      v_root,
      "dataset",
      @bridge.object([
        ("runtime", @bridge.value("mooncode-composer-controls-v1")),
        ("models", @bridge.value("moongate/example")),
        ("selectedModel", @bridge.value("moongate/example")),
        ("taskIntent", v_task_intent),
      ]),
    )
    |> ignore
    let v_sync : @bridge.V = @bridge.construct(v__input.val, [])
    @bridge.put(
      @bridge.get(v_sync, "dataset"),
      "mooncodeControlSync",
      @bridge.value("task-intent"),
    )
    |> ignore
    @bridge.call(v_root, "append", [v_sync]) |> ignore
    let v_scope : @bridge.V = @bridge.object([
      (
        "querySelectorAll",
        @bridge.value((v_selector : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  v_selector,
                  @bridge.value(
                    "[data-runtime=\"mooncode-composer-controls-v1\"]",
                  ),
                ),
              ),
            ) {
            @bridge.list([v_root])
          } else {
            @bridge.list([])
          }
        }),
      ),
    ])
    return @bridge.object([
      ("root", v_root),
      ("sync", v_sync),
      ("scope", v_scope),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "task purpose lazy control survives repeat install reset and reopen",
    ),
    @bridge.value(() => {
      let v_names : @bridge.V = @bridge.list([
        @bridge.value("HTMLElement"),
        @bridge.value("HTMLInputElement"),
        @bridge.value("HTMLSelectElement"),
        @bridge.value("InputEvent"),
        @bridge.value("document"),
      ])
      let v_prior : @bridge.V = @bridge.construct(@bridge.global("Map"), [
        @bridge.call(v_names, "map", [
          @bridge.value((v_name : @bridge.V) => {
            @bridge.list([
              v_name,
              @bridge.get(@bridge.global("globalThis"), @bridge.text(v_name)),
            ])
          }),
        ]),
      ])
      {
        let outcome = @bridge.attempt(() => {
          @bridge.call(@bridge.global("Object"), "assign", [
            @bridge.global("globalThis"),
            @bridge.object([
              ("HTMLElement", v__element.val),
              ("HTMLInputElement", v__input.val),
              ("HTMLSelectElement", v__select.val),
              (
                "InputEvent",
                @bridge.factory(arguments => {
                  let instance_3058 = @bridge.call(
                    @bridge.global("Object"),
                    "create",
                    [@bridge.get(@bridge.global("Object"), "prototype")],
                  )
                  @bridge.invoke(
                    @bridge.value((v_type : @bridge.V, v_options : @bridge.V) => {
                      @bridge.put(instance_3058, "type", v_type) |> ignore
                      @bridge.call(@bridge.global("Object"), "assign", [
                        instance_3058, v_options,
                      ])
                      |> ignore
                      @bridge.missing
                    }),
                    arguments,
                  )
                  |> ignore
                  instance_3058
                }),
              ),
              (
                "document",
                @bridge.object([
                  (
                    "createElement",
                    @bridge.value((v_tag : @bridge.V) => {
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(v_tag, @bridge.value("select")),
                          ),
                        ) {
                        @bridge.construct(v__select.val, [])
                      } else {
                        @bridge.construct(v__element.val, [v_tag])
                      }
                    }),
                  ),
                ]),
              ),
            ]),
          ])
          |> ignore
          let group_3259 : @bridge.V = @bridge.invoke(v_mount, [])
          let v_root : @bridge.V = @bridge.get(group_3259, "root")
          let v_sync : @bridge.V = @bridge.get(group_3259, "sync")
          let v_scope : @bridge.V = @bridge.get(group_3259, "scope")
          @bridge.invoke(
            @bridge.get(bindings, "installMoonCodeDeveloperTools"),
            [v_scope],
          )
          |> ignore
          let v_select : @bridge.V = @bridge.call(v_root, "querySelector", [
            @bridge.value("[data-testid=\"mooncode-task-intent-select\"]"),
          ])
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_select])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.call(@bridge.get(v_select, "options"), "map", [
              @bridge.value((v_option : @bridge.V) => {
                @bridge.get(v_option, "value")
              }),
            ]),
            @bridge.list([
              @bridge.value("auto"),
              @bridge.value("read_only"),
              @bridge.value("workspace_change"),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_select, "value"),
            @bridge.value("auto"),
          ])
          |> ignore
          @bridge.put(v_select, "value", @bridge.value("read_only")) |> ignore
          @bridge.call(v_select, "dispatchEvent", [
            @bridge.object([("type", @bridge.value("change"))]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_sync, "value"),
            @bridge.value("read_only"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_sync, "lastEvent"), "type"),
            @bridge.value("input"),
          ])
          |> ignore
          @bridge.put(
            @bridge.get(v_root, "dataset"),
            "taskIntent",
            @bridge.value("read_only"),
          )
          |> ignore
          @bridge.invoke(
            @bridge.get(bindings, "installMoonCodeDeveloperTools"),
            [v_scope],
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_select, "value"),
            @bridge.value("read_only"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_root, "children"), "length"),
            @bridge.value(3),
          ])
          |> ignore
          @bridge.put(
            @bridge.get(v_root, "dataset"),
            "taskIntent",
            @bridge.value("auto"),
          )
          |> ignore
          @bridge.invoke(
            @bridge.get(bindings, "installMoonCodeDeveloperTools"),
            [v_scope],
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_select, "value"),
            @bridge.value("auto"),
          ])
          |> ignore
          let v_reopened : @bridge.V = @bridge.invoke(v_mount, [
            @bridge.value("workspace_change"),
          ])
          @bridge.invoke(
            @bridge.get(bindings, "installMoonCodeDeveloperTools"),
            [@bridge.get(v_reopened, "scope")],
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(@bridge.get(v_reopened, "root"), "querySelector", [
                @bridge.value("[data-testid=\"mooncode-task-intent-select\"]"),
              ]),
              "value",
            ),
            @bridge.value("workspace_change"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(v_reopened, "root"), "children"),
              "length",
            ),
            @bridge.value(3),
          ])
          |> ignore
          None
        })
        for item_4319 in @bridge.entries(v_prior) {
          let group_4330 : @bridge.V = item_4319
          let v_name : @bridge.V = @bridge.get(group_4330, "0")
          let v_value : @bridge.V = @bridge.get(group_4330, "1")
          (if @bridge.truth(
              @bridge.value(@bridge.equal(v_value, @bridge.missing)),
            ) {
            @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_name))
          } else {
            @bridge.put(
              @bridge.global("globalThis"),
              @bridge.text(v_name),
              v_value,
            )
          })
          |> ignore
        }
        match outcome {
          Ok(_) => ()
          Err(cause) => @bridge.throw_error(cause) |> ignore
        }
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
