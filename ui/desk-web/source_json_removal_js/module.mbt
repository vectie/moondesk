///|
/// ui/rabbita-desk/source-json-removal.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_prepare_json_removal : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_apply_json_removal : Ref[@bridge.V] = Ref(@bridge.missing)
  v_prepare_json_removal.val = @bridge.value((
    v_text : @bridge.V,
    v_pointer : @bridge.V,
  ) => {
    let v_child : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_end : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(@bridge.value(!@bridge.truth(v_pointer))) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Choose a member or array item; the document root cannot be removed.",
          ),
        ]),
      )
    }
    let v_root : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "parseJsonDocument"),
      [v_text],
    )
    let v_node : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "resolveJsonPointer"),
      [v_root, v_pointer],
    )
    let v_parent_pointer : @bridge.V = @bridge.call(v_pointer, "slice", [
      @bridge.value(0),
      @bridge.call(v_pointer, "lastIndexOf", [@bridge.value("/")]),
    ])
    let v_parent : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "resolveJsonPointer"),
      [v_root, v_parent_pointer],
    )
    let v_index : @bridge.V = @bridge.call(
      @bridge.get(v_parent, "children"),
      "findIndex",
      [
        @bridge.value((v_child : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_child, "node"), v_node))
        }),
      ],
    )
    v_child.val = @bridge.get(
      @bridge.get(v_parent, "children"),
      @bridge.text(v_index),
    )
    let v_start : @bridge.V = if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              v_index,
              @bridge.value(
                @bridge.number(
                  @bridge.get(@bridge.get(v_parent, "children"), "length"),
                ) -
                @bridge.number(@bridge.value(1)),
              ),
            ),
          ),
          () => @bridge.value(@bridge.compare(v_index, @bridge.value(0), ">")),
        ),
      ) {
      @bridge.get(
        @bridge.get(
          @bridge.get(
            @bridge.get(v_parent, "children"),
            @bridge.text(
              @bridge.value(
                @bridge.number(v_index) - @bridge.number(@bridge.value(1)),
              ),
            ),
          ),
          "node",
        ),
        "end",
      )
    } else {
      @bridge.get(v_child.val, "memberStart")
    }
    v_end.val = if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            v_index,
            @bridge.value(
              @bridge.number(
                @bridge.get(@bridge.get(v_parent, "children"), "length"),
              ) -
              @bridge.number(@bridge.value(1)),
            ),
            "<",
          ),
        ),
      ) {
      @bridge.get(
        @bridge.get(
          @bridge.get(v_parent, "children"),
          @bridge.text(@bridge.add(v_index, @bridge.value(1))),
        ),
        "memberStart",
      )
    } else {
      @bridge.get(v_node, "end")
    }
    let v_output : @bridge.V = @bridge.add(
      @bridge.call(v_text, "slice", [@bridge.value(0), v_start]),
      @bridge.call(v_text, "slice", [v_end.val]),
    )
    @bridge.invoke(@bridge.get(bindings, "parseJsonDocument"), [v_output])
    |> ignore
    return @bridge.call(@bridge.global("Object"), "freeze", [
      @bridge.object([
        ("text", v_text),
        ("pointer", v_pointer),
        ("parentPointer", v_parent_pointer),
        ("start", v_start),
        ("end", v_end.val),
        ("output", v_output),
        (
          "before",
          @bridge.call(v_text, "slice", [
            @bridge.get(v_parent, "start"),
            @bridge.get(v_parent, "end"),
          ]),
        ),
        (
          "after",
          @bridge.call(v_output, "slice", [
            @bridge.get(v_parent, "start"),
            @bridge.value(
              @bridge.number(@bridge.get(v_parent, "end")) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_end.val) - @bridge.number(v_start),
                ),
              ),
            ),
          ]),
        ),
      ]),
    ])
  })
  v_apply_json_removal.val = @bridge.value((
    v_plan : @bridge.V,
    v_text : @bridge.V,
    v_pointer : @bridge.V,
  ) => {
    if @bridge.truth(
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
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Draft or target changed. Preview the removal again."),
        ]),
      )
    }
    return @bridge.get(v_plan, "output")
  })
  @bridge.object([
    ("prepareJsonRemoval", v_prepare_json_removal.val),
    ("applyJsonRemoval", v_apply_json_removal.val),
  ])
}
