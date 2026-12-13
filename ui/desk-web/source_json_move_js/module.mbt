///|
/// ui/rabbita-desk/source-json-move.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_pointer_of : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prepare_json_move : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_apply_json_move : Ref[@bridge.V] = Ref(@bridge.missing)
  // after removal, making same-array reorder unambiguous (0 means first).
  v_prepare_json_move.val = @bridge.value((
    v_text : @bridge.V,
    v_pointer : @bridge.V,
    v_destination : @bridge.V,
    v_key : @bridge.V,
    v_position : @bridge.V,
  ) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_pointer))) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Choose a member or item; the document root cannot be moved.",
          ),
        ]),
      )
    }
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
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.list([@bridge.value("object"), @bridge.value("array")]),
              "includes",
              [@bridge.get(v_target, "type")],
            ),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Destination must be an object or array."),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(@bridge.equal(v_destination, v_pointer)),
          () => {
            @bridge.call(v_destination, "startsWith", [
              @bridge.add(v_pointer, @bridge.value("/")),
            ])
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("A value cannot move into itself or its descendant."),
        ]),
      )
    }
    let v_from : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "jsonPointerTokens"),
      [v_pointer],
    )
    let v_into : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "jsonPointerTokens"),
      [v_destination],
    )
    let v_parent_tokens : @bridge.V = @bridge.call(v_from, "slice", [
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(1))),
    ])
    let v_parent : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "resolveJsonPointer"),
      [v_root, @bridge.invoke(v_pointer_of.val, [v_parent_tokens])],
    )
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_parent, "type"),
                  @bridge.value("array"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_into, "length"),
                    @bridge.get(v_parent_tokens, "length"),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.call(v_parent_tokens, "every", [
                @bridge.value((v_part : @bridge.V, v_index : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      v_part,
                      @bridge.get(v_into, @bridge.text(v_index)),
                    ),
                  )
                }),
              ])
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(
                    v_into,
                    @bridge.text(@bridge.get(v_parent_tokens, "length")),
                  ),
                ]),
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.call(v_from, "at", [
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                  ]),
                ]),
                ">",
              ),
            )
          },
        ),
      ) {
      @bridge.put(
        v_into,
        @bridge.text(@bridge.get(v_parent_tokens, "length")),
        @bridge.invoke(@bridge.global("String"), [
          @bridge.value(
            @bridge.number(
              @bridge.invoke(@bridge.global("Number"), [
                @bridge.get(
                  v_into,
                  @bridge.text(@bridge.get(v_parent_tokens, "length")),
                ),
              ]),
            ) -
            @bridge.number(@bridge.value(1)),
          ),
        ]),
      )
      |> ignore
    }
    let v_target_pointer : @bridge.V = @bridge.invoke(v_pointer_of.val, [v_into])
    let v_removal : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "prepareJsonRemoval"),
      [v_text, v_pointer],
    )
    let v_insertion : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "prepareJsonInsertion"),
      [
        @bridge.get(v_removal, "output"),
        v_target_pointer,
        v_key,
        v_position,
        @bridge.call(v_text, "slice", [
          @bridge.get(v_source, "start"),
          @bridge.get(v_source, "end"),
        ]),
      ],
    )
    if @bridge.truth(
        @bridge.value(@bridge.equal(@bridge.get(v_insertion, "output"), v_text)),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "No change. Choose a different position or destination.",
          ),
        ]),
      )
    }
    let v_moved_pointer : @bridge.V = @bridge.add(
      @bridge.add(v_target_pointer, @bridge.value("/")),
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
    let v_output_root : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "parseJsonDocument"),
      [@bridge.get(v_insertion, "output")],
    )
    let v_moved : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "resolveJsonPointer"),
      [v_output_root, v_moved_pointer],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.call(@bridge.get(v_insertion, "output"), "slice", [
              @bridge.get(v_moved, "start"),
              @bridge.get(v_moved, "end"),
            ]),
            @bridge.call(v_text, "slice", [
              @bridge.get(v_source, "start"),
              @bridge.get(v_source, "end"),
            ]),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Moved value did not retain its exact text."),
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
        ("targetPointer", v_target_pointer),
        ("movedPointer", v_moved_pointer),
        ("output", @bridge.get(v_insertion, "output")),
        ("sourceBefore", @bridge.get(v_removal, "before")),
        ("sourceAfter", @bridge.get(v_removal, "after")),
        ("destinationBefore", @bridge.get(v_insertion, "before")),
        ("destinationAfter", @bridge.get(v_insertion, "after")),
      ]),
    ])
  })
  v_apply_json_move.val = @bridge.value((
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
            "Draft, source or destination changed. Preview the move again.",
          ),
        ]),
      )
    }
    return @bridge.get(v_plan, "output")
  })
  v_pointer_of.val = @bridge.value((v_tokens : @bridge.V) => {
    @bridge.call(
      @bridge.call(v_tokens, "map", [
        @bridge.value((v_key : @bridge.V) => {
          @bridge.add(
            @bridge.value("/"),
            @bridge.call(
              @bridge.call(v_key, "replaceAll", [
                @bridge.value("~"),
                @bridge.value("~0"),
              ]),
              "replaceAll",
              [@bridge.value("/"), @bridge.value("~1")],
            ),
          )
        }),
      ]),
      "join",
      [@bridge.value("")],
    )
  })
  @bridge.object([
    ("prepareJsonMove", v_prepare_json_move.val),
    ("applyJsonMove", v_apply_json_move.val),
  ])
}
