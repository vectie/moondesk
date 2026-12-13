///|
/// ui/rabbita-desk/source-json-comparison.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__j_s_o_n__c_o_m_p_a_r_i_s_o_n__l_i_m_i_t : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v__j_s_o_n__c_o_m_p_a_r_i_s_o_n__r_u_l_e_s : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_child_pointer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_checked_document : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_compare_json_documents : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_json_comparison_report : Ref[@bridge.V] = Ref(@bridge.missing)
  v_checked_document.val = @bridge.value((
    v_text : @bridge.V,
    v_label : @bridge.V,
  ) => {
    let v_visit : Ref[@bridge.V] = Ref(@bridge.missing)
    let mut v_root : @bridge.V = @bridge.missing
    match
      @bridge.attempt(() => {
        ({
          v_root = @bridge.invoke(@bridge.get(bindings, "parseJsonDocument"), [
            v_text,
          ])
          v_root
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
              "" +
              @bridge.text(v_label) +
              ": " +
              @bridge.text(@bridge.get(v_error, "message")) +
              "",
            ),
          ]),
        )
      }
    }
    v_visit.val = @bridge.value((v_node : @bridge.V, v_pointer : @bridge.V) => {
      let v_seen : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
      for item_790 in @bridge.entries(@bridge.get(v_node, "children")) {
        let v_child : @bridge.V = item_790
        let v_next : @bridge.V = @bridge.invoke(v_child_pointer.val, [
          v_pointer,
          @bridge.get(v_child, "key"),
        ])
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_node, "type"),
                  @bridge.value("object"),
                ),
              ),
              () => @bridge.call(v_seen, "has", [@bridge.get(v_child, "key")]),
            ),
          ) {
          return @bridge.throw_error(
            @bridge.construct(@bridge.global("Error"), [
              @bridge.value(
                "" +
                @bridge.text(v_label) +
                ": duplicate object member at " +
                @bridge.text(
                  @bridge.call(@bridge.global("JSON"), "stringify", [v_next]),
                ) +
                ". Rename or remove the duplicate before comparing.",
              ),
            ]),
          )
        }
        @bridge.call(v_seen, "add", [@bridge.get(v_child, "key")]) |> ignore
        @bridge.invoke(v_visit.val, [@bridge.get(v_child, "node"), v_next])
        |> ignore
      }
      @bridge.missing
    })
    @bridge.invoke(v_visit.val, [v_root, @bridge.value("")]) |> ignore
    return v_root
  })
  // Changes are disjoint subtrees, not an executable JSON Patch or merge plan.
  v_compare_json_documents.val = @bridge.value((
    v_before_text : @bridge.V,
    v_after_text : @bridge.V,
  ) => {
    let v_visit : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_before_root : @bridge.V = @bridge.invoke(v_checked_document.val, [
      v_before_text,
      @bridge.value("Reference JSON"),
    ])
    let v_after_root : @bridge.V = @bridge.invoke(v_checked_document.val, [
      v_after_text,
      @bridge.value("Current draft"),
    ])
    let v_changes : @bridge.V = @bridge.list([])
    let mut v_report_units : @bridge.V = @bridge.value(0)
    let v_snapshot : @bridge.V = @bridge.value((
      v_node : @bridge.V,
      v_text : @bridge.V,
    ) => {
      if @bridge.truth(v_node) {
        @bridge.object([
          ("type", @bridge.get(v_node, "type")),
          (
            "json",
            @bridge.call(v_text, "slice", [
              @bridge.get(v_node, "start"),
              @bridge.get(v_node, "end"),
            ]),
          ),
          ("start", @bridge.get(v_node, "start")),
          ("end", @bridge.get(v_node, "end")),
        ])
      } else {
        @bridge.null_value
      }
    })
    let v_add : @bridge.V = @bridge.value((
      v_pointer : @bridge.V,
      v_before : @bridge.V,
      v_after : @bridge.V,
    ) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_changes, "length"),
              v__j_s_o_n__c_o_m_p_a_r_i_s_o_n__l_i_m_i_t.val,
              ">=",
            ),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "Comparison exceeds 1,000 differences. Compare smaller JSON documents; no partial report was produced.",
            ),
          ]),
        )
      }
      ({
        v_report_units = @bridge.add(
          v_report_units,
          @bridge.add(
            @bridge.add(
              @bridge.get(v_pointer, "length"),
              if @bridge.truth(v_before) {
                @bridge.value(
                  @bridge.number(@bridge.get(v_before, "end")) -
                  @bridge.number(@bridge.get(v_before, "start")),
                )
              } else {
                @bridge.value(0)
              },
            ),
            if @bridge.truth(v_after) {
              @bridge.value(
                @bridge.number(@bridge.get(v_after, "end")) -
                @bridge.number(@bridge.get(v_after, "start")),
              )
            } else {
              @bridge.value(0)
            },
          ),
        )
        v_report_units
      })
      |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(v_report_units, @bridge.value(1000000), ">"),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "Comparison paths and changed values exceed 1,000,000 UTF-16 units. Compare smaller JSON documents; no partial report was produced.",
            ),
          ]),
        )
      }
      @bridge.call(v_changes, "push", [
        @bridge.object([
          (
            "kind",
            if @bridge.truth(@bridge.value(!@bridge.truth(v_before))) {
              @bridge.value("added")
            } else if @bridge.truth(@bridge.value(!@bridge.truth(v_after))) {
              @bridge.value("removed")
            } else {
              @bridge.value("changed")
            },
          ),
          ("pointer", v_pointer),
          ("before", @bridge.invoke(v_snapshot, [v_before, v_before_text])),
          ("after", @bridge.invoke(v_snapshot, [v_after, v_after_text])),
        ]),
      ])
      |> ignore
      @bridge.missing
    })
    v_visit.val = @bridge.value((
      v_before : @bridge.V,
      v_after : @bridge.V,
      v_pointer : @bridge.V,
    ) => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_before)), () => {
              @bridge.value(!@bridge.truth(v_after))
            }),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_before, "type"),
                  @bridge.get(v_after, "type"),
                ),
              )
            },
          ),
        ) {
        @bridge.invoke(v_add, [v_pointer, v_before, v_after]) |> ignore
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_before, "type"),
              @bridge.value("object"),
            ),
          ),
        ) {
        let v_old_members : @bridge.V = @bridge.construct(
          @bridge.global("Map"),
          [
            @bridge.call(@bridge.get(v_before, "children"), "map", [
              @bridge.value((v_child : @bridge.V) => {
                @bridge.list([
                  @bridge.get(v_child, "key"),
                  @bridge.get(v_child, "node"),
                ])
              }),
            ]),
          ],
        )
        let v_new_members : @bridge.V = @bridge.construct(
          @bridge.global("Map"),
          [
            @bridge.call(@bridge.get(v_after, "children"), "map", [
              @bridge.value((v_child : @bridge.V) => {
                @bridge.list([
                  @bridge.get(v_child, "key"),
                  @bridge.get(v_child, "node"),
                ])
              }),
            ]),
          ],
        )
        for item_2757 in @bridge.entries(v_old_members) {
          let group_2768 : @bridge.V = item_2757
          let v_key : @bridge.V = @bridge.get(group_2768, "0")
          let v_node : @bridge.V = @bridge.get(group_2768, "1")
          @bridge.invoke(v_visit.val, [
            v_node,
            @bridge.call(v_new_members, "get", [v_key]),
            @bridge.invoke(v_child_pointer.val, [v_pointer, v_key]),
          ])
          |> ignore
        }
        for item_2862 in @bridge.entries(v_new_members) {
          let group_2873 : @bridge.V = item_2862
          let v_key : @bridge.V = @bridge.get(group_2873, "0")
          let v_node : @bridge.V = @bridge.get(group_2873, "1")
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(@bridge.call(v_old_members, "has", [v_key])),
              ),
            ) {
            @bridge.invoke(v_visit.val, [
              @bridge.null_value,
              v_node,
              @bridge.invoke(v_child_pointer.val, [v_pointer, v_key]),
            ])
            |> ignore
          }
        }
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_before, "type"), @bridge.value("array")),
          ),
        ) {
        let mut v_index : @bridge.V = @bridge.value(0)
        while @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    v_index,
                    @bridge.call(@bridge.global("Math"), "max", [
                      @bridge.get(@bridge.get(v_before, "children"), "length"),
                      @bridge.get(@bridge.get(v_after, "children"), "length"),
                    ]),
                    "<",
                  ),
                ),
              ) {
          @bridge.invoke(v_visit.val, [
            @bridge.get(
              @bridge.get(
                @bridge.get(v_before, "children"),
                @bridge.text(v_index),
              ),
              "node",
            ),
            @bridge.get(
              @bridge.get(
                @bridge.get(v_after, "children"),
                @bridge.text(v_index),
              ),
              "node",
            ),
            @bridge.invoke(v_child_pointer.val, [
              v_pointer,
              @bridge.invoke(@bridge.global("String"), [v_index]),
            ]),
          ])
          |> ignore
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
        }
      } else {
        let v_left : @bridge.V = @bridge.call(v_before_text, "slice", [
          @bridge.get(v_before, "start"),
          @bridge.get(v_before, "end"),
        ])
        let v_right : @bridge.V = @bridge.call(v_after_text, "slice", [
          @bridge.get(v_after, "start"),
          @bridge.get(v_after, "end"),
        ])
        let v_same : @bridge.V = if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_before, "type"),
                @bridge.value("string"),
              ),
            ),
          ) {
          @bridge.value(
            @bridge.equal(
              @bridge.call(@bridge.global("JSON"), "parse", [v_left]),
              @bridge.call(@bridge.global("JSON"), "parse", [v_right]),
            ),
          )
        } else {
          @bridge.value(@bridge.equal(v_left, v_right))
        }
        if @bridge.truth(@bridge.value(!@bridge.truth(v_same))) {
          @bridge.invoke(v_add, [v_pointer, v_before, v_after]) |> ignore
        }
      }
      @bridge.missing
    })
    @bridge.invoke(v_visit.val, [v_before_root, v_after_root, @bridge.value("")])
    |> ignore
    let v_counts : @bridge.V = @bridge.object([
      ("added", @bridge.value(0)),
      ("removed", @bridge.value(0)),
      ("changed", @bridge.value(0)),
      ("total", @bridge.get(v_changes, "length")),
    ])
    for item_3633 in @bridge.entries(v_changes) {
      let v_change : @bridge.V = item_3633
      @bridge.put(
        v_counts,
        @bridge.text(@bridge.get(v_change, "kind")),
        @bridge.add(
          @bridge.get(v_counts, @bridge.text(@bridge.get(v_change, "kind"))),
          @bridge.value(1),
        ),
      )
      |> ignore
    }
    return @bridge.object([
      ("schema", @bridge.value("moondesk.json-comparison.v1")),
      (
        "rules",
        {
          let object_3745 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_3745,
            v__j_s_o_n__c_o_m_p_a_r_i_s_o_n__r_u_l_e_s.val,
          ])
          |> ignore
          object_3745
        },
      ),
      ("counts", v_counts),
      ("changes", v_changes),
    ])
  })
  v_json_comparison_report.val = @bridge.value((
    v_comparison : @bridge.V,
    v_source : @bridge.V,
  ) => {
    return @bridge.add(
      @bridge.call(@bridge.global("JSON"), "stringify", [
        {
          let object_3879 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_3879, v_comparison,
          ])
          |> ignore
          @bridge.put(
            object_3879,
            "source",
            @bridge.object([
              (
                "workspaceId",
                @bridge.alternative(@bridge.get(v_source, "workspaceId"), () => {
                  @bridge.value("")
                }),
              ),
              (
                "path",
                @bridge.alternative(@bridge.get(v_source, "sourcePath"), () => {
                  @bridge.value("")
                }),
              ),
              ("before", @bridge.value("Pasted reference JSON")),
              ("after", @bridge.value("Current unsaved editor draft")),
              (
                "offsets",
                @bridge.value(
                  "Zero-based UTF-16 units in each input; not on-disk byte offsets",
                ),
              ),
              (
                "scope",
                @bridge.value(
                  "Changed subtrees only. Read-only comparison, not a patch, merge, saved version or acceptance receipt.",
                ),
              ),
            ]),
          )
          |> ignore
          object_3879
        },
        @bridge.null_value,
        @bridge.value(2),
      ]),
      @bridge.value("\n"),
    )
  })
  v__j_s_o_n__c_o_m_p_a_r_i_s_o_n__l_i_m_i_t.val = @bridge.value(1000)
  v__j_s_o_n__c_o_m_p_a_r_i_s_o_n__r_u_l_e_s.val = @bridge.call(
    @bridge.global("Object"),
    "freeze",
    [
      @bridge.object([
        (
          "objects",
          @bridge.value("Match decoded member names; ignore member order."),
        ),
        (
          "arrays",
          @bridge.value(
            "Compare zero-based positions; do not infer moves or record identities.",
          ),
        ),
        (
          "strings",
          @bridge.value(
            "Compare decoded values; ignore equivalent escape spelling.",
          ),
        ),
        (
          "numbers",
          @bridge.value(
            "Compare exact JSON tokens; do not round or infer numeric equivalence.",
          ),
        ),
      ]),
    ],
  )
  v_child_pointer.val = @bridge.value((v_pointer : @bridge.V, v_key : @bridge.V) => {
    @bridge.value(
      "" +
      @bridge.text(v_pointer) +
      "/" +
      @bridge.text(
        @bridge.call(
          @bridge.call(v_key, "replace", [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("~"),
              @bridge.value("g"),
            ]),
            @bridge.value("~0"),
          ]),
          "replace",
          [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("\\/"),
              @bridge.value("g"),
            ]),
            @bridge.value("~1"),
          ],
        ),
      ) +
      "",
    )
  })
  @bridge.object([
    ("JSON_COMPARISON_LIMIT", v__j_s_o_n__c_o_m_p_a_r_i_s_o_n__l_i_m_i_t.val),
    ("JSON_COMPARISON_RULES", v__j_s_o_n__c_o_m_p_a_r_i_s_o_n__r_u_l_e_s.val),
    ("compareJsonDocuments", v_compare_json_documents.val),
    ("jsonComparisonReport", v_json_comparison_report.val),
  ])
}
