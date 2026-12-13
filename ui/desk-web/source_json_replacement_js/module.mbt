///|
/// ui/rabbita-desk/source-json-replacement.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_prepare_json_replacement : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_apply_json_replacement : Ref[@bridge.V] = Ref(@bridge.missing)
  // One exact source-range edit. Never round-trip JSON through JavaScript values.
  v_prepare_json_replacement.val = @bridge.value((
    v_text : @bridge.V,
    v_pointer : @bridge.V,
    v_replacement_input : @bridge.V,
  ) => {
    let v_node : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "resolveJsonPointer"),
      [
        @bridge.invoke(@bridge.get(bindings, "parseJsonDocument"), [v_text]),
        v_pointer,
      ],
    )
    let mut v_replacement_node : @bridge.V = @bridge.missing
    match
      @bridge.attempt(() => {
        ({
          v_replacement_node = @bridge.invoke(
            @bridge.get(bindings, "parseJsonDocument"),
            [v_replacement_input],
          )
          v_replacement_node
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
              "Replacement must be one strict JSON value: " +
              @bridge.text(@bridge.get(v_error, "message")) +
              "",
            ),
          ]),
        )
      }
    }
    let v_replacement : @bridge.V = @bridge.call(v_replacement_input, "slice", [
      @bridge.get(v_replacement_node, "start"),
      @bridge.get(v_replacement_node, "end"),
    ])
    let v_before : @bridge.V = @bridge.call(v_text, "slice", [
      @bridge.get(v_node, "start"),
      @bridge.get(v_node, "end"),
    ])
    let v_output : @bridge.V = @bridge.add(
      @bridge.add(
        @bridge.call(v_text, "slice", [
          @bridge.value(0),
          @bridge.get(v_node, "start"),
        ]),
        v_replacement,
      ),
      @bridge.call(v_text, "slice", [@bridge.get(v_node, "end")]),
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
        ("replacementInput", v_replacement_input),
        ("before", v_before),
        ("replacement", v_replacement),
        ("output", v_output),
        ("start", @bridge.get(v_node, "start")),
        ("end", @bridge.get(v_node, "end")),
        ("beforeType", @bridge.get(v_node, "type")),
        ("afterType", @bridge.get(v_replacement_node, "type")),
        ("changed", @bridge.value(!@bridge.equal(v_before, v_replacement))),
      ]),
    ])
  })
  v_apply_json_replacement.val = @bridge.value((
    v_plan : @bridge.V,
    v_text : @bridge.V,
    v_pointer : @bridge.V,
    v_replacement_input : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_plan)), () => {
              @bridge.value(!@bridge.equal(@bridge.get(v_plan, "text"), v_text))
            }),
            () => {
              @bridge.value(
                !@bridge.equal(@bridge.get(v_plan, "pointer"), v_pointer),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_plan, "replacementInput"),
                v_replacement_input,
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Draft, displayed target or replacement changed. Preview the replacement again.",
          ),
        ]),
      )
    }
    return @bridge.get(v_plan, "output")
  })
  @bridge.object([
    ("prepareJsonReplacement", v_prepare_json_replacement.val),
    ("applyJsonReplacement", v_apply_json_replacement.val),
  ])
}
