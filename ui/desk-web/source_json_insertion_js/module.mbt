///|
/// ui/rabbita-desk/source-json-insertion.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_prepare_json_insertion : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_apply_json_insertion : Ref[@bridge.V] = Ref(@bridge.missing)
  // Insert only new bytes; existing whitespace, keys and number tokens stay exact.
  v_prepare_json_insertion.val = @bridge.value((
    v_text : @bridge.V,
    v_pointer : @bridge.V,
    v_key : @bridge.V,
    v_position : @bridge.V,
    v_value_input : @bridge.V,
  ) => {
    let v_start : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_node : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "resolveJsonPointer"),
      [
        @bridge.invoke(@bridge.get(bindings, "parseJsonDocument"), [v_text]),
        v_pointer,
      ],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.list([@bridge.value("object"), @bridge.value("array")]),
              "includes",
              [@bridge.get(v_node, "type")],
            ),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Select an object or array to insert into."),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^(?:0|[1-9]\\d*)$"),
                  @bridge.value(""),
                ]),
                "test",
                [v_position],
              ),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.invoke(@bridge.global("Number"), [v_position]),
                @bridge.get(@bridge.get(v_node, "children"), "length"),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Position must be an integer from 0 to " +
            @bridge.text(@bridge.get(@bridge.get(v_node, "children"), "length")) +
            ", without leading zeroes.",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(@bridge.get(v_node, "type"), @bridge.value("object")),
          ),
          () => {
            @bridge.call(@bridge.get(v_node, "children"), "some", [
              @bridge.value((v_child : @bridge.V) => {
                @bridge.value(@bridge.equal(@bridge.get(v_child, "key"), v_key))
              }),
            ])
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "This object already has that decoded key. Choose a new key or replace the existing value.",
          ),
        ]),
      )
    }
    let mut v_value : @bridge.V = @bridge.missing
    match
      @bridge.attempt(() => {
        ({
          v_value = @bridge.invoke(@bridge.get(bindings, "parseJsonDocument"), [
            v_value_input,
          ])
          v_value
        })
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(failure) => {
        let v_error : @bridge.V = failure
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "Insertion must be one strict JSON value: " +
              @bridge.text(@bridge.get(v_error, "message")) +
              "",
            ),
          ]),
        )
      }
    }
    let v_raw : @bridge.V = @bridge.call(v_value_input, "slice", [
      @bridge.get(v_value, "start"),
      @bridge.get(v_value, "end"),
    ])
    let v_member : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_node, "type"), @bridge.value("object")),
        ),
      ) {
      @bridge.value(
        "" +
        @bridge.text(@bridge.call(@bridge.global("JSON"), "stringify", [v_key])) +
        ": " +
        @bridge.text(v_raw) +
        "",
      )
    } else {
      v_raw
    }
    let v_index : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
      v_position,
    ])
    v_start.val = if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            v_index,
            @bridge.get(@bridge.get(v_node, "children"), "length"),
            "<",
          ),
        ),
      ) {
      @bridge.get(
        @bridge.get(@bridge.get(v_node, "children"), @bridge.text(v_index)),
        "memberStart",
      )
    } else if @bridge.truth(
        @bridge.get(@bridge.get(v_node, "children"), "length"),
      ) {
      @bridge.get(
        @bridge.get(
          @bridge.call(@bridge.get(v_node, "children"), "at", [
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ]),
          "node",
        ),
        "end",
      )
    } else {
      @bridge.add(@bridge.get(v_node, "start"), @bridge.value(1))
    }
    let v_insertion : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            v_index,
            @bridge.get(@bridge.get(v_node, "children"), "length"),
            "<",
          ),
        ),
      ) {
      @bridge.value("" + @bridge.text(v_member) + ",")
    } else {
      @bridge.value(
        "" +
        @bridge.text(
          if @bridge.truth(
              @bridge.get(@bridge.get(v_node, "children"), "length"),
            ) {
            @bridge.value(",")
          } else {
            @bridge.value("")
          },
        ) +
        "" +
        @bridge.text(v_member) +
        "",
      )
    }
    let v_output : @bridge.V = @bridge.add(
      @bridge.add(
        @bridge.call(v_text, "slice", [@bridge.value(0), v_start.val]),
        v_insertion,
      ),
      @bridge.call(v_text, "slice", [v_start.val]),
    )
    match
      @bridge.attempt(() => {
        @bridge.invoke(@bridge.get(bindings, "parseJsonDocument"), [v_output])
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(failure) => {
        let v_error : @bridge.V = failure
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "Result cannot be explored: " +
              @bridge.text(@bridge.get(v_error, "message")) +
              "",
            ),
          ]),
        )
      }
    }
    return @bridge.call(@bridge.global("Object"), "freeze", [
      @bridge.object([
        ("text", v_text),
        ("pointer", v_pointer),
        ("key", v_key),
        ("position", v_position),
        ("valueInput", v_value_input),
        ("start", v_start.val),
        ("insertion", v_insertion),
        ("output", v_output),
        (
          "before",
          @bridge.call(v_text, "slice", [
            @bridge.get(v_node, "start"),
            @bridge.get(v_node, "end"),
          ]),
        ),
        (
          "after",
          @bridge.call(v_output, "slice", [
            @bridge.get(v_node, "start"),
            @bridge.add(
              @bridge.get(v_node, "end"),
              @bridge.get(v_insertion, "length"),
            ),
          ]),
        ),
      ]),
    ])
  })
  v_apply_json_insertion.val = @bridge.value((
    v_plan : @bridge.V,
    v_text : @bridge.V,
    v_pointer : @bridge.V,
    v_key : @bridge.V,
    v_position : @bridge.V,
    v_value_input : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_plan)), () => {
                  @bridge.value(
                    !@bridge.equal(@bridge.get(v_plan, "text"), v_text),
                  )
                }),
                () => {
                  @bridge.value(
                    !@bridge.equal(@bridge.get(v_plan, "pointer"), v_pointer),
                  )
                },
              ),
              () => {
                @bridge.value(!@bridge.equal(@bridge.get(v_plan, "key"), v_key))
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(@bridge.get(v_plan, "position"), v_position),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(@bridge.get(v_plan, "valueInput"), v_value_input),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Draft, target or insertion changed. Preview the insertion again.",
          ),
        ]),
      )
    }
    return @bridge.get(v_plan, "output")
  })
  @bridge.object([
    ("prepareJsonInsertion", v_prepare_json_insertion.val),
    ("applyJsonInsertion", v_apply_json_insertion.val),
  ])
}
