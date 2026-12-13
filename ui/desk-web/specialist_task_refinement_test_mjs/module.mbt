///|
/// ui/rabbita-desk/specialist-task-refinement.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_source : @bridge.V = @bridge.object([
    ("contract", @bridge.value("moondesk.specialist-preset.v1")),
    ("id", @bridge.value("original")),
    ("revision", @bridge.value(4)),
    ("name", @bridge.value("Report writer")),
    ("purpose", @bridge.value("Explain the evidence")),
    ("example", @bridge.value("Explain the example")),
    (
      "book",
      @bridge.object([
        ("workspace_id", @bridge.value("book")),
        ("book_id", @bridge.value("book")),
        ("version", @bridge.value("1")),
        ("name", @bridge.value("Book")),
      ]),
    ),
    ("capabilities", @bridge.list([])),
    ("knowledge_paths", @bridge.list([@bridge.value("wiki/guide.md")])),
    (
      "task_form",
      @bridge.object([
        ("contract", @bridge.value("moondesk.specialist-task-form.v1")),
        ("template", @bridge.value("Explain {{topic}}")),
      ]),
    ),
  ])
  let v_file_content : @bridge.V = @bridge.value("﻿Exact 001.20\r\n海😀")
  let v_files : @bridge.V = @bridge.list([
    @bridge.object([
      ("name", @bridge.value("evidence.txt")),
      ("content", v_file_content),
      (
        "bytes",
        @bridge.get(
          @bridge.call(
            @bridge.construct(@bridge.global("TextEncoder"), []),
            "encode",
            [v_file_content],
          ),
          "length",
        ),
      ),
    ]),
  ])
  let v_observation : @bridge.V = @bridge.object([
    ("row_index", @bridge.value(0)),
    ("row_number", @bridge.value(2)),
    ("original_cells", @bridge.list([@bridge.value("Exports")])),
    ("inputs", @bridge.object([("topic", @bridge.value("Exports"))])),
    ("task", @bridge.value("Explain Exports")),
    (
      "brief",
      @bridge.invoke(@bridge.get(bindings, "withTaskFiles"), [
        @bridge.invoke(@bridge.get(bindings, "specialistBrief"), [
          v_source,
          @bridge.value("Explain Exports"),
        ]),
        v_files,
      ]),
    ),
    ("output", @bridge.value("An unsupported claim")),
    ("notes", @bridge.value("Separate facts from inference")),
  ])
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "refinement copies the exact observed task, source and files into an independent ordinary variant",
    ),
    @bridge.value(() => {
      let v_creator : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_csv : @bridge.V = @bridge.object([
        (
          "creator",
          @bridge.invoke(@bridge.global("structuredClone"), [v_source]),
        ),
        (
          "observations",
          @bridge.list([
            @bridge.invoke(@bridge.global("structuredClone"), [v_observation]),
          ]),
        ),
        (
          "observationFiles",
          @bridge.list([
            @bridge.invoke(@bridge.global("structuredClone"), [v_files]),
          ]),
        ),
      ])
      let group_1390 : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "beginTaskRefinement"),
        [v_csv, @bridge.value(0), @bridge.get(bindings, "specialistBrief")],
      )
      let v_draft : @bridge.V = @bridge.get(group_1390, "draft")
      let v_context : @bridge.V = @bridge.get(group_1390, "context")
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_draft, "id"),
        @bridge.missing,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_draft, "variant"), "source_id"),
        @bridge.get(v_source, "id"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_draft, "task_form"),
        @bridge.get(v_source, "task_form"),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_csv, "creator"),
        "purpose",
        @bridge.value("Later source"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.get(v_csv, "observations"),
          @bridge.text(@bridge.value(0)),
        ),
        "task",
        @bridge.value("Other task"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.get(
            @bridge.get(v_csv, "observationFiles"),
            @bridge.text(@bridge.value(0)),
          ),
          @bridge.text(@bridge.value(0)),
        ),
        "content",
        @bridge.value("Other file"),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_context, "source"),
        v_source,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_context, "observation"),
        v_observation,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_context, "files"),
        v_files,
      ])
      |> ignore
      v_creator.val = {
        let object_1880 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [object_1880, v_draft])
        |> ignore
        @bridge.put(object_1880, "id", @bridge.value("variant")) |> ignore
        @bridge.put(object_1880, "contract", @bridge.get(v_source, "contract"))
        |> ignore
        @bridge.put(object_1880, "revision", @bridge.value(1)) |> ignore
        @bridge.put(
          object_1880,
          "purpose",
          @bridge.add(
            @bridge.get(v_source, "purpose"),
            @bridge.value(". Cite evidence and label unsupported inferences."),
          ),
        )
        |> ignore
        object_1880
      }
      @bridge.put(
        @bridge.get(v_creator.val, "task_form"),
        "template",
        @bridge.value("A future task for {{reader}}"),
      )
      |> ignore
      let v_brief : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "refinedTaskBrief"),
        [v_context, v_creator.val, @bridge.get(bindings, "specialistBrief")],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(v_brief, "includes", [
          @bridge.value("Representative task:\nExplain Exports"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(v_brief, "includes", [
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.get(
              @bridge.get(v_files, @bridge.text(@bridge.value(0))),
              "content",
            ),
          ]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        v_brief,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Other file|Other task|unsupported claim"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.global("Object"), "hasOwn", [
          v_creator.val,
          @bridge.value("observation"),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "historical file observations cannot silently retry using changed or missing snapshots",
    ),
    @bridge.value(() => {
      let v_csv : @bridge.V = @bridge.object([
        ("creator", v_source),
        ("observations", @bridge.list([v_observation])),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "beginTaskRefinement"), [
            v_csv,
            @bridge.value(0),
            @bridge.get(bindings, "specialistBrief"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("snapshots are unavailable"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "beginTaskRefinement"), [
            {
              let object_2728 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_2728, v_csv,
              ])
              |> ignore
              @bridge.put(
                object_2728,
                "observationFiles",
                @bridge.list([
                  @bridge.list([
                    {
                      let object_2758 = @bridge.object([])
                      @bridge.call(@bridge.global("Object"), "assign", [
                        object_2758,
                        @bridge.get(v_files, @bridge.text(@bridge.value(0))),
                      ])
                      |> ignore
                      @bridge.put(
                        object_2758,
                        "content",
                        @bridge.value("Changed"),
                      )
                      |> ignore
                      object_2758
                    },
                  ]),
                ]),
              )
              |> ignore
              object_2728
            },
            @bridge.value(0),
            @bridge.get(bindings, "specialistBrief"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("snapshots are unavailable"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_plain : @bridge.V = {
        let object_2865 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_2865, v_observation,
        ])
        |> ignore
        @bridge.put(
          object_2865,
          "brief",
          @bridge.invoke(@bridge.get(bindings, "specialistBrief"), [
            v_source,
            @bridge.get(v_observation, "task"),
          ]),
        )
        |> ignore
        object_2865
      }
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "beginTaskRefinement"), [
              @bridge.object([
                ("creator", v_source),
                ("observations", @bridge.list([v_plain])),
              ]),
              @bridge.value(0),
              @bridge.get(bindings, "specialistBrief"),
            ]),
            "context",
          ),
          "files",
        ),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "same-task retry requires an actual purpose correction, a separate identity and bounded complete brief",
    ),
    @bridge.value(() => {
      let group_3186 : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "beginTaskRefinement"),
        [
          @bridge.object([
            ("creator", v_source),
            ("observations", @bridge.list([v_observation])),
            ("observationFiles", @bridge.list([v_files])),
          ]),
          @bridge.value(0),
          @bridge.get(bindings, "specialistBrief"),
        ],
      )
      let v_draft : @bridge.V = @bridge.get(group_3186, "draft")
      let v_context : @bridge.V = @bridge.get(group_3186, "context")
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "refinedTaskBrief"), [
            v_context,
            {
              let object_3372 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_3372, v_source,
              ])
              |> ignore
              @bridge.put(object_3372, "id", @bridge.value("variant")) |> ignore
              object_3372
            },
            @bridge.get(bindings, "specialistBrief"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("concrete correction"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "refinedTaskBrief"), [
            v_context,
            {
              let object_3491 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_3491, v_source,
              ])
              |> ignore
              @bridge.put(object_3491, "purpose", @bridge.value("Corrected"))
              |> ignore
              object_3491
            },
            @bridge.get(bindings, "specialistBrief"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("concrete correction"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "refinedTaskBrief"), [
            {
              let object_3608 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_3608, v_context,
              ])
              |> ignore
              @bridge.put(object_3608, "files", @bridge.list([])) |> ignore
              object_3608
            },
            {
              let object_3635 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_3635, v_draft,
              ])
              |> ignore
              @bridge.put(object_3635, "id", @bridge.value("variant")) |> ignore
              @bridge.put(object_3635, "purpose", @bridge.value("Corrected"))
              |> ignore
              object_3635
            },
            @bridge.value(() => {
              @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(48001)])
            }),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("48,000"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
