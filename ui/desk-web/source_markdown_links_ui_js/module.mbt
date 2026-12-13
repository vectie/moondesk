///|
/// ui/rabbita-desk/source-markdown-links-ui.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_states : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__p_a_g_e__s_i_z_e : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_generation : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_find : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_action : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_identity : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_supported : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_panel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_invalidate_review : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_invalidate : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_markdown_links : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_change_markdown_links : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_act_markdown_links : Ref[@bridge.V] = Ref(@bridge.missing)
  v_button.val = @bridge.value((v_name : @bridge.V, v_label : @bridge.V) => {
    let v_node : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("button")],
    )
    @bridge.put(v_node, "type", @bridge.value("button")) |> ignore
    @bridge.put(v_node, "className", @bridge.value("secondary-button"))
    |> ignore
    @bridge.put(
      @bridge.get(v_node, "dataset"),
      "action",
      @bridge.value("source-markdown-links-" + @bridge.text(v_name) + ""),
    )
    |> ignore
    @bridge.put(v_node, "textContent", v_label) |> ignore
    return v_node
  })
  v_create_panel.val = @bridge.value((v_surface : @bridge.V) => {
    let v_panel : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("details")],
    )
    @bridge.call(v_panel, "setAttribute", [
      @bridge.value("data-markdown-links"),
      @bridge.value(""),
    ])
    |> ignore
    let v_title : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("summary")],
    )
    @bridge.put(
      v_title,
      "textContent",
      @bridge.value("Inspect and retarget Markdown links"),
    )
    |> ignore
    let v_help : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("p")],
    )
    @bridge.put(
      v_help,
      "textContent",
      @bridge.value(
        "Inspect supported single-line inline links and images in this draft. Code, reference links, raw HTML blocks and blockquotes are excluded. This is a bounded source scanner, not a renderer or broken-link checker. Destinations are never opened or fetched.",
      ),
    )
    |> ignore
    let v_status : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("p")],
    )
    @bridge.call(v_status, "setAttribute", [
      @bridge.value("data-markdown-links-status"),
      @bridge.value(""),
    ])
    |> ignore
    @bridge.call(v_status, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("status"),
    ])
    |> ignore
    let v_results : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.call(v_results, "setAttribute", [
      @bridge.value("data-markdown-links-results"),
      @bridge.value(""),
    ])
    |> ignore
    let v_edit : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.call(v_edit, "setAttribute", [
      @bridge.value("data-markdown-links-edit"),
      @bridge.value(""),
    ])
    |> ignore
    @bridge.put(v_edit, "hidden", @bridge.value(true)) |> ignore
    let v_selected : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("p")],
    )
    @bridge.call(v_selected, "setAttribute", [
      @bridge.value("data-markdown-links-selected"),
      @bridge.value(""),
    ])
    |> ignore
    let v_replacement : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("input")],
    )
    @bridge.call(v_replacement, "setAttribute", [
      @bridge.value("data-markdown-links-replacement"),
      @bridge.value(""),
    ])
    |> ignore
    @bridge.call(v_replacement, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("New Markdown destination token"),
    ])
    |> ignore
    @bridge.put(v_replacement, "spellcheck", @bridge.value(false)) |> ignore
    @bridge.put(
      v_replacement,
      "placeholder",
      @bridge.value("docs/guide.md or <docs/user guide.md>"),
    )
    |> ignore
    let v_review : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("pre")],
    )
    @bridge.call(v_review, "setAttribute", [
      @bridge.value("data-markdown-links-review"),
      @bridge.value(""),
    ])
    |> ignore
    @bridge.put(
      @bridge.get(v_review, "style"),
      "whiteSpace",
      @bridge.value("pre-wrap"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_review, "style"),
      "maxHeight",
      @bridge.value("16rem"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_review, "style"),
      "overflow",
      @bridge.value("auto"),
    )
    |> ignore
    @bridge.call(v_edit, "append", [
      v_selected,
      v_replacement,
      @bridge.invoke(v_button.val, [
        @bridge.value("review-one"),
        @bridge.value("Preview this occurrence"),
      ]),
      @bridge.invoke(v_button.val, [
        @bridge.value("review-matching"),
        @bridge.value("Preview all exact matching destinations"),
      ]),
      v_review,
      @bridge.invoke(v_button.val, [
        @bridge.value("apply"),
        @bridge.value("Apply reviewed destinations to draft"),
      ]),
      @bridge.invoke(v_button.val, [
        @bridge.value("cancel"),
        @bridge.value("Cancel link edit"),
      ]),
    ])
    |> ignore
    @bridge.call(v_panel, "append", [
      v_title,
      v_help,
      @bridge.invoke(v_button.val, [
        @bridge.value("inspect"),
        @bridge.value("Inspect current draft links"),
      ]),
      v_status,
      v_results,
      @bridge.invoke(v_button.val, [
        @bridge.value("previous"),
        @bridge.value("Previous links"),
      ]),
      @bridge.invoke(v_button.val, [
        @bridge.value("next"),
        @bridge.value("Next links"),
      ]),
      v_edit,
    ])
    |> ignore
    @bridge.call(v_surface, "append", [v_panel]) |> ignore
    return v_panel
  })
  v_invalidate_review.val = @bridge.value((
    v_panel : @bridge.V,
    v_state : @bridge.V,
  ) => {
    @bridge.put(v_state, "plan", @bridge.null_value) |> ignore
    @bridge.put(
      @bridge.invoke(v_find.val, [v_panel, @bridge.value("review")]),
      "textContent",
      @bridge.value(""),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_action.val, [v_panel, @bridge.value("apply")]),
      "disabled",
      @bridge.value(true),
    )
    |> ignore
    @bridge.missing
  })
  v_invalidate.val = @bridge.value((
    v_panel : @bridge.V,
    v_state : @bridge.V,
    v_message : @bridge.V,
  ) => {
    @bridge.put(v_state, "links", @bridge.null_value) |> ignore
    @bridge.put(v_state, "selected", @bridge.null_value) |> ignore
    @bridge.put(v_state, "page", @bridge.value(0)) |> ignore
    @bridge.put(
      v_state,
      "generation",
      {
        v_generation.val = @bridge.add(v_generation.val, @bridge.value(1))
        v_generation.val
      },
    )
    |> ignore
    @bridge.invoke(v_invalidate_review.val, [v_panel, v_state]) |> ignore
    @bridge.call(
      @bridge.invoke(v_find.val, [v_panel, @bridge.value("results")]),
      "replaceChildren",
      [],
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_find.val, [v_panel, @bridge.value("edit")]),
      "hidden",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_find.val, [v_panel, @bridge.value("status")]),
      "textContent",
      v_message,
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_action.val, [v_panel, @bridge.value("previous")]),
      "disabled",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_action.val, [v_panel, @bridge.value("next")]),
      "disabled",
      @bridge.value(true),
    )
    |> ignore
    @bridge.missing
  })
  v_sync_markdown_links.val = @bridge.value((v_parts : @bridge.V) => {
    let mut v_panel : @bridge.V = @bridge.call(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-markdown-links]")],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(@bridge.invoke(v_supported.val, [v_parts])),
        ),
      ) {
      if @bridge.truth(v_panel) {
        @bridge.put(v_panel, "hidden", @bridge.value(true)) |> ignore
        @bridge.call(v_states.val, "delete", [v_panel]) |> ignore
        @bridge.put(
          @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement")]),
          "value",
          @bridge.value(""),
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v_find.val, [v_panel, @bridge.value("results")]),
          "replaceChildren",
          [],
        )
        |> ignore
      }
      return @bridge.missing
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(v_panel))) {
      ({
        v_panel = @bridge.invoke(v_create_panel.val, [
          @bridge.get(v_parts, "surface"),
        ])
        v_panel
      })
      |> ignore
    }
    @bridge.put(v_panel, "hidden", @bridge.value(false)) |> ignore
    let mut v_state : @bridge.V = @bridge.call(v_states.val, "get", [v_panel])
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_state)), () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_state, "identity"),
              @bridge.invoke(v_identity.val, [v_parts]),
            ),
          )
        }),
      ) {
      ({
        v_state = @bridge.object([
          ("identity", @bridge.invoke(v_identity.val, [v_parts])),
          ("text", @bridge.get(@bridge.get(v_parts, "editor"), "value")),
          ("disabled", @bridge.get(@bridge.get(v_parts, "editor"), "disabled")),
        ])
        v_state
      })
      |> ignore
      @bridge.call(v_states.val, "set", [v_panel, v_state]) |> ignore
      @bridge.put(
        @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement")]),
        "value",
        @bridge.value(""),
      )
      |> ignore
      @bridge.invoke(v_invalidate.val, [
        v_panel,
        v_state,
        @bridge.value(
          "Inspect the current draft to choose a link destination. Changes remain unsaved until ordinary Save.",
        ),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_state, "text"),
              @bridge.get(@bridge.get(v_parts, "editor"), "value"),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_state, "disabled"),
                @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_invalidate.val, [
        v_panel,
        v_state,
        @bridge.value(
          "Draft or editor availability changed. Inspect links again before editing.",
        ),
      ])
      |> ignore
      @bridge.put(
        v_state,
        "text",
        @bridge.get(@bridge.get(v_parts, "editor"), "value"),
      )
      |> ignore
      @bridge.put(
        v_state,
        "disabled",
        @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
      )
      |> ignore
    }
    for
      item_4434 in @bridge.entries(
        @bridge.list([
          @bridge.value("inspect"),
          @bridge.value("review-one"),
          @bridge.value("review-matching"),
          @bridge.value("cancel"),
        ]),
      ) {
      let v_name : @bridge.V = item_4434
      @bridge.put(
        @bridge.invoke(v_action.val, [v_panel, v_name]),
        "disabled",
        @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
      )
      |> ignore
    }
    @bridge.put(
      @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement")]),
      "disabled",
      @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
    )
    |> ignore
    @bridge.missing
  })
  v_change_markdown_links.val = @bridge.value((v_parts : @bridge.V) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_parts))) {
      return @bridge.missing
    }
    @bridge.invoke(v_sync_markdown_links.val, [v_parts]) |> ignore
    let v_panel : @bridge.V = @bridge.call(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-markdown-links]")],
    )
    let v_state : @bridge.V = @bridge.call(v_states.val, "get", [v_panel])
    if @bridge.truth(v_state) {
      @bridge.invoke(v_invalidate_review.val, [v_panel, v_state]) |> ignore
      @bridge.put(
        @bridge.invoke(v_find.val, [v_panel, @bridge.value("status")]),
        "textContent",
        @bridge.value("Destination changed. Preview it before applying."),
      )
      |> ignore
    }
    @bridge.missing
  })
  v_render.val = @bridge.value((v_panel : @bridge.V, v_state : @bridge.V) => {
    @bridge.put(
      v_state,
      "generation",
      {
        v_generation.val = @bridge.add(v_generation.val, @bridge.value(1))
        v_generation.val
      },
    )
    |> ignore
    let v_start : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(v_state, "page")) *
      @bridge.number(v__p_a_g_e__s_i_z_e.val),
    )
    @bridge.put(
      @bridge.invoke(v_find.val, [v_panel, @bridge.value("status")]),
      "textContent",
      if @bridge.truth(@bridge.get(@bridge.get(v_state, "links"), "length")) {
        @bridge.value(
          "" +
          @bridge.text(@bridge.get(@bridge.get(v_state, "links"), "length")) +
          " supported inline destinations. Showing " +
          @bridge.text(@bridge.add(v_start, @bridge.value(1))) +
          "–" +
          @bridge.text(
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.add(v_start, v__p_a_g_e__s_i_z_e.val),
              @bridge.get(@bridge.get(v_state, "links"), "length"),
            ]),
          ) +
          ". Exact matching includes both links and images; excluded syntax is not included.",
        )
      } else {
        @bridge.value(
          "No supported inline destinations found. Reference links and excluded syntax are not included.",
        )
      },
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v_find.val, [v_panel, @bridge.value("results")]),
      "replaceChildren",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(
            @bridge.call(@bridge.get(v_state, "links"), "slice", [
              v_start,
              @bridge.add(v_start, v__p_a_g_e__s_i_z_e.val),
            ]),
            "map",
            [
              @bridge.value((v_link : @bridge.V, v_offset : @bridge.V) => {
                let v_row : @bridge.V = @bridge.call(
                  @bridge.global("document"),
                  "createElement",
                  [@bridge.value("div")],
                )
                let v_label : @bridge.V = @bridge.call(
                  @bridge.global("document"),
                  "createElement",
                  [@bridge.value("p")],
                )
                @bridge.call(v_label, "setAttribute", [
                  @bridge.value("data-i18n-scope"),
                  @bridge.value("content"),
                ])
                |> ignore
                @bridge.put(
                  v_label,
                  "textContent",
                  @bridge.value(
                    "" +
                    @bridge.text(
                      @bridge.invoke(@bridge.get(bindings, "uiText"), [
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_link, "kind"),
                                @bridge.value("image"),
                              ),
                            ),
                          ) {
                          @bridge.value("Image")
                        } else {
                          @bridge.value("Link")
                        },
                      ]),
                    ) +
                    " · L" +
                    @bridge.text(@bridge.get(v_link, "line")) +
                    ":" +
                    @bridge.text(@bridge.get(v_link, "column")) +
                    " · " +
                    @bridge.text(
                      @bridge.call(@bridge.get(v_link, "label"), "slice", [
                        @bridge.value(0),
                        @bridge.value(120),
                      ]),
                    ) +
                    " → " +
                    @bridge.text(
                      @bridge.call(
                        @bridge.get(v_link, "destination"),
                        "slice",
                        [@bridge.value(0), @bridge.value(300)],
                      ),
                    ) +
                    "" +
                    @bridge.text(
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(
                                @bridge.get(v_link, "destination"),
                                "length",
                              ),
                              @bridge.value(300),
                              ">",
                            ),
                          ),
                        ) {
                        @bridge.invoke(@bridge.get(bindings, "uiText"), [
                          @bridge.value(
                            " [shortened; full token in edit field]",
                          ),
                        ])
                      } else {
                        @bridge.value("")
                      },
                    ) +
                    "",
                  ),
                )
                |> ignore
                @bridge.call(v_row, "append", [v_label]) |> ignore
                for
                  item_5970 in @bridge.entries(
                    @bridge.list([
                      @bridge.list([
                        @bridge.value("select"),
                        @bridge.value("Select destination in editor"),
                      ]),
                      @bridge.list([
                        @bridge.value("edit"),
                        @bridge.value("Edit destination"),
                      ]),
                    ]),
                  ) {
                  let group_5981 : @bridge.V = item_5970
                  let v_kind : @bridge.V = @bridge.get(group_5981, "0")
                  let v_title : @bridge.V = @bridge.get(group_5981, "1")
                  let v_control : @bridge.V = @bridge.invoke(v_button.val, [
                    v_kind, v_title,
                  ])
                  @bridge.put(
                    @bridge.get(v_control, "dataset"),
                    "markdownLinksIndex",
                    @bridge.invoke(@bridge.global("String"), [
                      @bridge.add(v_start, v_offset),
                    ]),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.get(v_control, "dataset"),
                    "markdownLinksGeneration",
                    @bridge.invoke(@bridge.global("String"), [
                      @bridge.get(v_state, "generation"),
                    ]),
                  )
                  |> ignore
                  @bridge.call(v_row, "append", [v_control]) |> ignore
                }
                return v_row
              }),
            ],
          ),
        ]),
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_action.val, [v_panel, @bridge.value("previous")]),
      "disabled",
      @bridge.value(
        @bridge.equal(@bridge.get(v_state, "page"), @bridge.value(0)),
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_action.val, [v_panel, @bridge.value("next")]),
      "disabled",
      @bridge.value(
        @bridge.compare(
          @bridge.add(v_start, v__p_a_g_e__s_i_z_e.val),
          @bridge.get(@bridge.get(v_state, "links"), "length"),
          ">=",
        ),
      ),
    )
    |> ignore
    @bridge.missing
  })
  v_act_markdown_links.val = @bridge.value((
    v_parts : @bridge.V,
    v_target : @bridge.V,
    v_reveal : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_parts)), () => {
                @bridge.value(
                  !@bridge.truth(@bridge.invoke(v_supported.val, [v_parts])),
                )
              }),
              () => @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.get(v_parts, "surface"), "isConnected"),
                ),
              )
            },
          ),
          () => @bridge.get(v_target, "disabled"),
        ),
      ) {
      return @bridge.missing
    }
    let v_panel : @bridge.V = @bridge.call(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-markdown-links]")],
    )
    let v_previous : @bridge.V = @bridge.call(v_states.val, "get", [v_panel])
    @bridge.invoke(v_sync_markdown_links.val, [v_parts]) |> ignore
    let v_state : @bridge.V = @bridge.call(v_states.val, "get", [v_panel])
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_previous)), () => {
          @bridge.value(!@bridge.equal(v_previous, v_state))
        }),
      ) {
      return @bridge.missing
    }
    let v_kind : @bridge.V = @bridge.call(
      @bridge.get(@bridge.get(v_target, "dataset"), "action"),
      "slice",
      [@bridge.get(@bridge.value("source-markdown-links-"), "length")],
    )
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_kind, @bridge.value("inspect"))),
      ) {
      @bridge.invoke(v_invalidate.val, [v_panel, v_state, @bridge.value("")])
      |> ignore
      match
        @bridge.attempt(() => {
          @bridge.put(
            v_state,
            "links",
            @bridge.invoke(@bridge.get(bindings, "markdownLinks"), [
              @bridge.get(@bridge.get(v_parts, "editor"), "value"),
            ]),
          )
          |> ignore
          @bridge.invoke(v_render.val, [v_panel, v_state]) |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          @bridge.invoke(v_invalidate.val, [
            v_panel,
            v_state,
            @bridge.get(v_error, "message"),
          ])
          |> ignore
        }
      }
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_state, "links"))),
      ) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("previous"))),
          () => @bridge.value(@bridge.equal(v_kind, @bridge.value("next"))),
        ),
      ) {
      @bridge.put(
        v_state,
        "page",
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0),
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "ceil", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(@bridge.get(v_state, "links"), "length"),
                    ) /
                    @bridge.number(v__p_a_g_e__s_i_z_e.val),
                  ),
                ]),
              ) -
              @bridge.number(@bridge.value(1)),
            ),
            @bridge.add(
              @bridge.get(v_state, "page"),
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_kind, @bridge.value("next"))),
                ) {
                @bridge.value(1)
              } else {
                @bridge.value(-@bridge.number(@bridge.value(1)))
              },
            ),
          ]),
        ]),
      )
      |> ignore
      @bridge.invoke(v_render.val, [v_panel, v_state]) |> ignore
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("select"))),
          () => @bridge.value(@bridge.equal(v_kind, @bridge.value("edit"))),
        ),
      ) {
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(
                @bridge.get(v_target, "dataset"),
                "markdownLinksGeneration",
              ),
              @bridge.invoke(@bridge.global("String"), [
                @bridge.get(v_state, "generation"),
              ]),
            ),
          ),
        ) {
        return @bridge.missing
      }
      let v_link : @bridge.V = @bridge.get(
        @bridge.get(v_state, "links"),
        @bridge.text(
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.get(@bridge.get(v_target, "dataset"), "markdownLinksIndex"),
          ]),
        ),
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_link))) {
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("select"))),
        ) {
        @bridge.invoke(v_reveal, [
          v_parts,
          @bridge.object([
            (
              "path",
              @bridge.get(
                @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
                "sourcePath",
              ),
            ),
            ("start", @bridge.get(v_link, "destinationStart")),
            ("end", @bridge.get(v_link, "destinationEnd")),
            ("line", @bridge.get(v_link, "line")),
          ]),
        ])
        |> ignore
      } else {
        @bridge.invoke(v_invalidate_review.val, [v_panel, v_state]) |> ignore
        @bridge.put(v_state, "selected", v_link) |> ignore
        @bridge.put(
          @bridge.invoke(v_find.val, [v_panel, @bridge.value("edit")]),
          "hidden",
          @bridge.value(false),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement")]),
          "value",
          @bridge.get(v_link, "destination"),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_find.val, [v_panel, @bridge.value("selected")]),
          "textContent",
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value(
              "Edit destination at L" +
              @bridge.text(@bridge.get(v_link, "line")) +
              ":" +
              @bridge.text(@bridge.get(v_link, "column")) +
              ". Labels and titles stay unchanged.",
            ),
          ]),
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement")]),
          "focus",
          [],
        )
        |> ignore
      }
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_kind, @bridge.value("cancel"))),
      ) {
      @bridge.invoke(v_invalidate_review.val, [v_panel, v_state]) |> ignore
      @bridge.put(v_state, "selected", @bridge.null_value) |> ignore
      @bridge.put(
        @bridge.invoke(v_find.val, [v_panel, @bridge.value("edit")]),
        "hidden",
        @bridge.value(true),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement")]),
        "value",
        @bridge.value(""),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v_find.val, [v_panel, @bridge.value("status")]),
        "textContent",
        @bridge.value("Link edit cancelled. The draft is unchanged."),
      )
      |> ignore
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_state, "selected"))),
      ) {
      return @bridge.missing
    }
    match
      @bridge.attempt(() => {
        let v_replacement : @bridge.V = @bridge.get(
          @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement")]),
          "value",
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_kind, @bridge.value("review-one"))),
              () => {
                @bridge.value(
                  @bridge.equal(v_kind, @bridge.value("review-matching")),
                )
              },
            ),
          ) {
          let v_plan : Ref[@bridge.V] = Ref(@bridge.missing)
          @bridge.invoke(v_invalidate_review.val, [v_panel, v_state]) |> ignore
          @bridge.put(
            v_state,
            "plan",
            @bridge.invoke(
              @bridge.get(bindings, "prepareMarkdownLinkReplacement"),
              [
                @bridge.get(@bridge.get(v_parts, "editor"), "value"),
                @bridge.get(
                  @bridge.get(v_state, "selected"),
                  "destinationStart",
                ),
                v_replacement,
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_kind, @bridge.value("review-one")),
                    ),
                  ) {
                  @bridge.value("one")
                } else {
                  @bridge.value("matching")
                },
              ],
            ),
          )
          |> ignore
          v_plan.val = @bridge.get(v_state, "plan")
          let v_shortened : @bridge.V = @bridge.value(
            @bridge.compare(
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.get(@bridge.get(v_plan.val, "before"), "length"),
                @bridge.get(v_replacement, "length"),
              ]),
              @bridge.value(4000),
              ">",
            ),
          )
          @bridge.put(
            @bridge.invoke(v_find.val, [v_panel, @bridge.value("review")]),
            "textContent",
            @bridge.add(
              @bridge.add(
                @bridge.value(
                  "" +
                  @bridge.text(
                    @bridge.invoke(@bridge.get(bindings, "uiText"), [
                      @bridge.value("Before:"),
                    ]),
                  ) +
                  "\n" +
                  @bridge.text(
                    @bridge.call(@bridge.get(v_plan.val, "before"), "slice", [
                      @bridge.value(0),
                      @bridge.value(4000),
                    ]),
                  ) +
                  "\n" +
                  @bridge.text(
                    @bridge.invoke(@bridge.get(bindings, "uiText"), [
                      @bridge.value("After:"),
                    ]),
                  ) +
                  "\n" +
                  @bridge.text(
                    @bridge.call(v_replacement, "slice", [
                      @bridge.value(0),
                      @bridge.value(4000),
                    ]),
                  ) +
                  "\n" +
                  @bridge.text(
                    @bridge.invoke(@bridge.get(bindings, "uiText"), [
                      @bridge.value(
                        "Affected occurrences (" +
                        @bridge.text(
                          @bridge.get(
                            @bridge.get(v_plan.val, "matches"),
                            "length",
                          ),
                        ) +
                        "):",
                      ),
                    ]),
                  ) +
                  "\n",
                ),
                @bridge.call(
                  @bridge.call(@bridge.get(v_plan.val, "matches"), "map", [
                    @bridge.value((v_link : @bridge.V) => {
                      @bridge.value(
                        "" +
                        @bridge.text(
                          @bridge.invoke(@bridge.get(bindings, "uiText"), [
                            if @bridge.truth(
                                @bridge.value(
                                  @bridge.equal(
                                    @bridge.get(v_link, "kind"),
                                    @bridge.value("image"),
                                  ),
                                ),
                              ) {
                              @bridge.value("Image")
                            } else {
                              @bridge.value("Link")
                            },
                          ]),
                        ) +
                        " L" +
                        @bridge.text(@bridge.get(v_link, "line")) +
                        ":" +
                        @bridge.text(@bridge.get(v_link, "column")) +
                        "",
                      )
                    }),
                  ]),
                  "join",
                  [@bridge.value("\n")],
                ),
              ),
              if @bridge.truth(v_shortened) {
                @bridge.add(
                  @bridge.value("\n"),
                  @bridge.invoke(@bridge.get(bindings, "uiText"), [
                    @bridge.value(
                      "Token previews shortened at 4,000 UTF-16 units. Inspect the full destination field and source before applying.",
                    ),
                  ]),
                )
              } else {
                @bridge.value("")
              },
            ),
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v_find.val, [v_panel, @bridge.value("status")]),
            "textContent",
            if @bridge.truth(@bridge.get(v_plan.val, "changed")) {
              @bridge.value(
                "Review " +
                @bridge.text(
                  @bridge.get(@bridge.get(v_plan.val, "matches"), "length"),
                ) +
                " destination replacement" +
                @bridge.text(
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            @bridge.get(v_plan.val, "matches"),
                            "length",
                          ),
                          @bridge.value(1),
                        ),
                      ),
                    ) {
                    @bridge.value("")
                  } else {
                    @bridge.value("s")
                  },
                ) +
                " in the current draft. No file is saved.",
              )
            } else {
              @bridge.value(
                "No change: the destination token is already identical.",
              )
            },
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v_action.val, [v_panel, @bridge.value("apply")]),
            "disabled",
            @bridge.value(!@bridge.truth(@bridge.get(v_plan.val, "changed"))),
          )
          |> ignore
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("apply"))),
          ) {
          let v_plan : Ref[@bridge.V] = Ref(@bridge.missing)
          v_plan.val = @bridge.get(v_state, "plan")
          let v_output : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "applyMarkdownLinkReplacement"),
            [
              v_plan.val,
              @bridge.get(@bridge.get(v_parts, "editor"), "value"),
              @bridge.get(@bridge.get(v_state, "selected"), "destinationStart"),
              v_replacement,
              @bridge.get(v_plan.val, "scope"),
            ],
          )
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_plan.val, "changed"))),
            ) {
            return Some(@bridge.missing)
          }
          let v_selection : @bridge.V = @bridge.list([
            @bridge.get(@bridge.get(v_parts, "editor"), "selectionStart"),
            @bridge.get(@bridge.get(v_parts, "editor"), "selectionEnd"),
            @bridge.get(@bridge.get(v_parts, "editor"), "selectionDirection"),
          ])
          let v_first : @bridge.V = @bridge.get(
            @bridge.get(v_plan.val, "matches"),
            @bridge.text(@bridge.value(0)),
          )
          let v_last : @bridge.V = @bridge.call(
            @bridge.get(v_plan.val, "matches"),
            "at",
            [@bridge.value(-@bridge.number(@bridge.value(1)))],
          )
          let v_end : @bridge.V = @bridge.add(
            @bridge.get(v_last, "destinationEnd"),
            @bridge.call(@bridge.get(v_plan.val, "matches"), "reduce", [
              @bridge.value((v_delta : @bridge.V, v_link : @bridge.V) => {
                @bridge.value(
                  @bridge.number(
                    @bridge.add(v_delta, @bridge.get(v_replacement, "length")),
                  ) -
                  @bridge.number(
                    @bridge.get(@bridge.get(v_link, "destination"), "length"),
                  ),
                )
              }),
              @bridge.value(0),
            ]),
          )
          @bridge.invoke(v_invalidate_review.val, [v_panel, v_state]) |> ignore
          match
            @bridge.attempt(() => {
              @bridge.call(@bridge.get(v_parts, "editor"), "setRangeText", [
                @bridge.call(v_output, "slice", [
                  @bridge.get(v_first, "destinationStart"),
                  v_end,
                ]),
                @bridge.get(v_first, "destinationStart"),
                @bridge.get(v_last, "destinationEnd"),
                @bridge.value("select"),
              ])
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_parts, "editor"), "value"),
                      v_output,
                    ),
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "Editor did not retain the reviewed destination replacements.",
                      ),
                    ]),
                  ),
                )
              }
              None
            }) {
            Ok(Some(result)) => return Some(result)
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.put(
                @bridge.get(v_parts, "editor"),
                "value",
                @bridge.get(v_plan.val, "text"),
              )
              |> ignore
              @bridge.call(
                @bridge.get(v_parts, "editor"),
                "setSelectionRange",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_selection]),
                ]),
              )
              |> ignore
              return Some(@bridge.throw_error(v_error))
            }
          }
          let v_count : @bridge.V = @bridge.get(
            @bridge.get(v_plan.val, "matches"),
            "length",
          )
          @bridge.call(@bridge.get(v_parts, "editor"), "dispatchEvent", [
            @bridge.construct(@bridge.global("Event"), [
              @bridge.value("input"),
              @bridge.object([("bubbles", @bridge.value(true))]),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(v_parts, "editor"), "focus", []) |> ignore
          @bridge.put(
            @bridge.invoke(v_find.val, [v_panel, @bridge.value("status")]),
            "textContent",
            @bridge.value(
              "Replaced " +
              @bridge.text(v_count) +
              " destination" +
              @bridge.text(
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_count, @bridge.value(1))),
                  ) {
                  @bridge.value("")
                } else {
                  @bridge.value("s")
                },
              ) +
              " in the unsaved draft. Use ordinary Undo/Redo or Save; inspect links again for another edit.",
            ),
          )
          |> ignore
        }
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(failure) => {
        let v_error : @bridge.V = failure
        @bridge.invoke(v_invalidate_review.val, [v_panel, v_state]) |> ignore
        @bridge.put(
          @bridge.invoke(v_find.val, [v_panel, @bridge.value("status")]),
          "textContent",
          @bridge.get(v_error, "message"),
        )
        |> ignore
      }
    }
    @bridge.missing
  })
  v_states.val = @bridge.construct(@bridge.global("WeakMap"), [])
  v__p_a_g_e__s_i_z_e.val = @bridge.value(25)
  v_generation.val = @bridge.value(0)
  v_find.val = @bridge.value((v_panel : @bridge.V, v_name : @bridge.V) => {
    @bridge.call(v_panel, "querySelector", [
      @bridge.value("[data-markdown-links-" + @bridge.text(v_name) + "]"),
    ])
  })
  v_action.val = @bridge.value((v_panel : @bridge.V, v_name : @bridge.V) => {
    @bridge.call(v_panel, "querySelector", [
      @bridge.value(
        "[data-action=\"source-markdown-links-" + @bridge.text(v_name) + "\"]",
      ),
    ])
  })
  v_identity.val = @bridge.value((v_parts : @bridge.V) => {
    @bridge.call(@bridge.global("JSON"), "stringify", [
      @bridge.list([
        @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
            "workspaceId",
          ),
          () => @bridge.value(""),
        ),
        @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
            "sourcePath",
          ),
          () => @bridge.value(""),
        ),
      ]),
    ])
  })
  v_supported.val = @bridge.value((v_parts : @bridge.V) => {
    @bridge.call(
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("\\.(md|markdown)$"),
        @bridge.value("i"),
      ]),
      "test",
      [
        @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
            "sourcePath",
          ),
          () => @bridge.value(""),
        ),
      ],
    )
  })
  @bridge.object([
    ("syncMarkdownLinks", v_sync_markdown_links.val),
    ("changeMarkdownLinks", v_change_markdown_links.val),
    ("actMarkdownLinks", v_act_markdown_links.val),
  ])
}
