///|
/// ui/rabbita-desk/source-json-copy.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_prepare_json_copy : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_apply_json_copy : Ref[@bridge.V] = Ref(@bridge.missing)
  // ancestor into its descendant. No decoding/re-encoding of the value occurs.
  v_prepare_json_copy.val = @bridge.value((
    v_text : @bridge.V,
    v_pointer : @bridge.V,
    v_destination : @bridge.V,
    v_key : @bridge.V,
    v_position : @bridge.V,
  ) => {
    let v_root : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "parseJsonDocument"),
      [v_text],
    )
    let v_source : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "resolveJsonPointer"),
      [v_root, v_pointer],
    )
    let v_target : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "resolveJsonPointer"),
      [v_root, v_destination],
    )
    let v_raw : @bridge.V = @bridge.call(v_text, "slice", [
      @bridge.get(v_source, "start"),
      @bridge.get(v_source, "end"),
    ])
    let v_insertion : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "prepareJsonInsertion"),
      [v_text, v_destination, v_key, v_position, v_raw],
    )
    let v_copied_pointer : @bridge.V = @bridge.add(
      @bridge.add(v_destination, @bridge.value("/")),
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_target, "type"), @bridge.value("array")),
          ),
        ) {
        v_position
      } else {
        @bridge.call(
          @bridge.call(v_key, "replaceAll", [
            @bridge.value("~"),
            @bridge.value("~0"),
          ]),
          "replaceAll",
          [@bridge.value("/"), @bridge.value("~1")],
        )
      },
    )
    let v_copied : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "resolveJsonPointer"),
      [
        @bridge.invoke(@bridge.get(bindings, "parseJsonDocument"), [
          @bridge.get(v_insertion, "output"),
        ]),
        v_copied_pointer,
      ],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.call(@bridge.get(v_insertion, "output"), "slice", [
              @bridge.get(v_copied, "start"),
              @bridge.get(v_copied, "end"),
            ]),
            v_raw,
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Copied value did not retain its exact text."),
        ]),
      )
    }
    return @bridge.call(@bridge.global("Object"), "freeze", [
      @bridge.object([
        ("text", v_text),
        ("pointer", v_pointer),
        ("destination", v_destination),
        ("key", v_key),
        ("position", v_position),
        ("copiedPointer", v_copied_pointer),
        ("output", @bridge.get(v_insertion, "output")),
        ("raw", v_raw),
        ("before", @bridge.get(v_insertion, "before")),
        ("after", @bridge.get(v_insertion, "after")),
      ]),
    ])
  })
  v_apply_json_copy.val = @bridge.value((
    v_plan : @bridge.V,
    v_text : @bridge.V,
    v_pointer : @bridge.V,
    v_destination : @bridge.V,
    v_key : @bridge.V,
    v_position : @bridge.V,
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
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_plan, "destination"),
                    v_destination,
                  ),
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
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Draft, source or destination changed. Preview the copy again.",
          ),
        ]),
      )
    }
    return @bridge.get(v_plan, "output")
  })
  @bridge.object([
    ("prepareJsonCopy", v_prepare_json_copy.val),
    ("applyJsonCopy", v_apply_json_copy.val),
  ])
}
