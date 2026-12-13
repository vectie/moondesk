///|
/// ui/rabbita-desk/source-position-memory.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_bounded_editor_position : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_safe_local_storage : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__source_position_memory : Ref[@bridge.V] = Ref(@bridge.missing)
  v_bounded_editor_position.val = @bridge.value((
    v_position : @bridge.V,
    v_text : @bridge.V,
  ) => {
    let v_bound : @bridge.V = @bridge.value((v_value : @bridge.V) => {
      let mut v_offset : @bridge.V = @bridge.call(
        @bridge.global("Math"),
        "max",
        [
          @bridge.value(0),
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.get(v_text, "length"),
            @bridge.alternative(
              @bridge.invoke(@bridge.global("Number"), [v_value]),
              () => @bridge.value(0),
            ),
          ]),
        ],
      )
      if @bridge.truth(
          @bridge.and_then(
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("[\\uD800-\\uDBFF]"),
                @bridge.value(""),
              ]),
              "test",
              [
                @bridge.alternative(
                  @bridge.get(
                    v_text,
                    @bridge.text(
                      @bridge.value(
                        @bridge.number(v_offset) -
                        @bridge.number(@bridge.value(1)),
                      ),
                    ),
                  ),
                  () => @bridge.value(""),
                ),
              ],
            ),
            () => {
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("[\\uDC00-\\uDFFF]"),
                  @bridge.value(""),
                ]),
                "test",
                [
                  @bridge.alternative(
                    @bridge.get(v_text, @bridge.text(v_offset)),
                    () => @bridge.value(""),
                  ),
                ],
              )
            },
          ),
        ) {
        ({
          let prior = v_offset
          ({
            v_offset = @bridge.value(
              @bridge.number(v_offset) - @bridge.number(@bridge.value(1)),
            )
            v_offset
          })
          |> ignore
          prior
        })
        |> ignore
      }
      return v_offset
    })
    return @bridge.object([
      ("start", @bridge.invoke(v_bound, [@bridge.get(v_position, "start")])),
      ("end", @bridge.invoke(v_bound, [@bridge.get(v_position, "end")])),
      (
        "direction",
        @bridge.alternative(@bridge.get(v_position, "direction"), () => {
          @bridge.value("none")
        }),
      ),
      (
        "scrollTop",
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0),
          @bridge.alternative(
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_position, "scrollTop"),
            ]),
            () => @bridge.value(0),
          ),
        ]),
      ),
      (
        "scrollLeft",
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0),
          @bridge.alternative(
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_position, "scrollLeft"),
            ]),
            () => @bridge.value(0),
          ),
        ]),
      ),
    ])
  })
  v_safe_local_storage.val = @bridge.value(() => {
    match
      @bridge.attempt(() => {
        return Some(@bridge.get(@bridge.global("globalThis"), "localStorage"))
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.null_value
    }
    @bridge.missing
  })
  v__source_position_memory.val = @bridge.factory(arguments => {
    let instance_620 = @bridge.call(@bridge.global("Object"), "create", [
      @bridge.get(@bridge.global("Object"), "prototype"),
    ])
    @bridge.put(
      instance_620,
      "key",
      @bridge.value((v_workspace : @bridge.V, v_path : @bridge.V) => {
        return @bridge.value(
          "moondesk.source.position:" +
          @bridge.text(
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.list([v_workspace, v_path]),
            ]),
          ) +
          "",
        )
      }),
    )
    |> ignore
    @bridge.put(
      instance_620,
      "save",
      @bridge.value((
        v_workspace : @bridge.V,
        v_path : @bridge.V,
        v_position : @bridge.V,
      ) => {
        let v_key : Ref[@bridge.V] = Ref(@bridge.missing)
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_workspace)), () => {
              @bridge.value(!@bridge.truth(v_path))
            }),
          ) {
          return @bridge.missing
        }
        v_key.val = @bridge.call(instance_620, "key", [v_workspace, v_path])
        let v_value : @bridge.V = @bridge.object([
          ("start", @bridge.get(v_position, "start")),
          ("end", @bridge.get(v_position, "end")),
          ("direction", @bridge.get(v_position, "direction")),
          ("scrollTop", @bridge.get(v_position, "scrollTop")),
          ("scrollLeft", @bridge.get(v_position, "scrollLeft")),
        ])
        @bridge.call(@bridge.get(instance_620, "positions"), "set", [
          v_key.val,
          v_value,
        ])
        |> ignore
        match
          @bridge.attempt(() => {
            @bridge.method_if(@bridge.get(instance_620, "storage"), "setItem", [
              v_key.val,
              @bridge.call(@bridge.global("JSON"), "stringify", [v_value]),
            ])
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_620,
      "read",
      @bridge.value((
        v_workspace : @bridge.V,
        v_path : @bridge.V,
        v_text : @bridge.V,
      ) => {
        let v_key : Ref[@bridge.V] = Ref(@bridge.missing)
        v_key.val = @bridge.call(instance_620, "key", [v_workspace, v_path])
        let mut v_saved : @bridge.V = @bridge.call(
          @bridge.get(instance_620, "positions"),
          "get",
          [v_key.val],
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_saved))) {
          match
            @bridge.attempt(() => {
              ({
                v_saved = @bridge.call(@bridge.global("JSON"), "parse", [
                  @bridge.alternative(
                    @bridge.method_if(
                      @bridge.get(instance_620, "storage"),
                      "getItem",
                      [v_key.val],
                    ),
                    () => @bridge.value("null"),
                  ),
                ])
                v_saved
              })
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => ()
          }
        }
        return if @bridge.truth(
            @bridge.and_then(v_saved, () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.value(@bridge.kind(v_saved)),
                  @bridge.value("object"),
                ),
              )
            }),
          ) {
          @bridge.invoke(v_bounded_editor_position.val, [v_saved, v_text])
        } else {
          @bridge.null_value
        }
      }),
    )
    |> ignore
    @bridge.invoke(
      @bridge.value((arg_0 : @bridge.V) => {
        let v_storage : @bridge.V = @bridge.defaulted(arg_0, () => {
          @bridge.invoke(v_safe_local_storage.val, [])
        })
        @bridge.put(instance_620, "storage", v_storage) |> ignore
        @bridge.put(
          instance_620,
          "positions",
          @bridge.construct(@bridge.global("Map"), []),
        )
        |> ignore
        @bridge.missing
      }),
      arguments,
    )
    |> ignore
    instance_620
  })
  @bridge.object([
    ("boundedEditorPosition", v_bounded_editor_position.val),
    ("SourcePositionMemory", v__source_position_memory.val),
  ])
}
