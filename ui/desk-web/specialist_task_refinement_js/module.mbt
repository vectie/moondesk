///|
/// ui/rabbita-desk/specialist-task-refinement.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_clone : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_begin_task_refinement : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_refined_task_brief : Ref[@bridge.V] = Ref(@bridge.missing)
  // creator schema. The source, task, response and file bytes are fixed together.
  v_begin_task_refinement.val = @bridge.value((
    v_csv : @bridge.V,
    v_index : @bridge.V,
    v_brief_for : @bridge.V,
  ) => {
    let v_observation : @bridge.V = @bridge.and_then(
      @bridge.call(@bridge.global("Number"), "isInteger", [v_index]),
      () => {
        @bridge.get(@bridge.get(v_csv, "observations"), @bridge.text(v_index))
      },
    )
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_observation)), () => {
          @bridge.value(!@bridge.truth(@bridge.get(v_csv, "creator")))
        }),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Choose a saved operator observation to improve its creator.",
          ),
        ]),
      )
    }
    let v_files : @bridge.V = @bridge.alternative(
      @bridge.get(@bridge.get(v_csv, "observationFiles"), @bridge.text(v_index)),
      () => @bridge.list([]),
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.invoke(@bridge.get(bindings, "withTaskFiles"), [
              @bridge.invoke(v_brief_for, [
                @bridge.get(v_csv, "creator"),
                @bridge.get(v_observation, "task"),
              ]),
              v_files,
            ]),
            @bridge.get(v_observation, "brief"),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "The captured task-file snapshots are unavailable or do not match this observation. Record a new observation with the intended files before retrying; the original observation is kept.",
          ),
        ]),
      )
    }
    let v_source : @bridge.V = @bridge.invoke(v_clone.val, [
      @bridge.get(v_csv, "creator"),
    ])
    let v_draft : @bridge.V = @bridge.invoke(v_clone.val, [v_source])
    @bridge.remove(v_draft, "id") |> ignore
    @bridge.remove(v_draft, "revision") |> ignore
    @bridge.remove(v_draft, "contract") |> ignore
    @bridge.remove(v_draft, "imported_from") |> ignore
    @bridge.put(
      v_draft,
      "name",
      @bridge.add(
        @bridge.call(@bridge.get(v_source, "name"), "slice", [
          @bridge.value(0),
          @bridge.value(90),
        ]),
        @bridge.value(" refined"),
      ),
    )
    |> ignore
    @bridge.put(
      v_draft,
      "variant",
      @bridge.object([
        ("contract", @bridge.value("moondesk.specialist-variant.v1")),
        ("source_id", @bridge.get(v_source, "id")),
        ("source_revision", @bridge.get(v_source, "revision")),
        ("source_name", @bridge.get(v_source, "name")),
      ]),
    )
    |> ignore
    return @bridge.object([
      ("draft", v_draft),
      (
        "context",
        @bridge.object([
          ("source", v_source),
          ("observation", @bridge.invoke(v_clone.val, [v_observation])),
          ("files", @bridge.invoke(v_clone.val, [v_files])),
          ("number", @bridge.add(v_index, @bridge.value(1))),
          ("preview", @bridge.value("")),
        ]),
      ),
    ])
  })
  v_refined_task_brief.val = @bridge.value((
    v_context : @bridge.V,
    v_creator : @bridge.V,
    v_brief_for : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_context)), () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_creator, "id"),
                @bridge.get(@bridge.get(v_context, "source"), "id"),
              ),
            )
          }),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.call(@bridge.get(v_creator, "purpose"), "trim", []),
                @bridge.call(
                  @bridge.get(@bridge.get(v_context, "source"), "purpose"),
                  "trim",
                  [],
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Write a concrete correction in Purpose before creating this independent variant.",
          ),
        ]),
      )
    }
    let v_brief : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "withTaskFiles"),
      [
        @bridge.invoke(v_brief_for, [
          v_creator,
          @bridge.get(@bridge.get(v_context, "observation"), "task"),
        ]),
        @bridge.get(v_context, "files"),
      ],
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_brief, "length"),
            @bridge.value(48000),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "The corrected brief exceeds the 48,000-character chat limit. Shorten Purpose before retrying; the captured task is kept.",
          ),
        ]),
      )
    }
    return v_brief
  })
  v_clone.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.call(@bridge.global("JSON"), "parse", [
      @bridge.call(@bridge.global("JSON"), "stringify", [v_value]),
    ])
  })
  @bridge.object([
    ("beginTaskRefinement", v_begin_task_refinement.val),
    ("refinedTaskBrief", v_refined_task_brief.val),
  ])
}
