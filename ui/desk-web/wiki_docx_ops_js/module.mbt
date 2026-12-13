///|
/// ui/rabbita-desk/wiki-docx-ops.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__h_i_g_h_l_i_g_h_t__c_o_l_o_r_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__s_h_a_d_e__c_o_l_o_r_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_parse_docx_source_info : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_extract_docx_ops_from_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_paragraph_utf16_offset : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_resolve_section_heading : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_get_shadow_selection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_toolbar_styles : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_docx_metadata : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_comment_badges : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_docx_ops_toolbar : Ref[@bridge.V] = Ref(@bridge.missing)
  v_parse_docx_source_info.val = @bridge.value((v_host : @bridge.V) => {
    let v_workspace_id : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_source_url : Ref[@bridge.V] = Ref(@bridge.missing)
    v_workspace_id.val = @bridge.alternative(
      @bridge.get(@bridge.get(v_host, "dataset"), "workspaceId"),
      () => @bridge.value(""),
    )
    let mut v_path : @bridge.V = @bridge.alternative(
      @bridge.get(@bridge.get(v_host, "dataset"), "documentPath"),
      () => @bridge.value(""),
    )
    v_source_url.val = @bridge.alternative(
      @bridge.get(@bridge.get(v_host, "dataset"), "sourceUrl"),
      () => @bridge.value(""),
    )
    if @bridge.truth(
        @bridge.and_then(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(v_workspace_id.val)),
            () => @bridge.value(!@bridge.truth(v_path)),
          ),
          () => v_source_url.val,
        ),
      ) {
      match
        @bridge.attempt(() => {
          let v_match : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_parsed : @bridge.V = @bridge.construct(@bridge.global("URL"), [
            v_source_url.val,
            @bridge.alternative(
              @bridge.get(
                @bridge.get(@bridge.global("globalThis"), "location"),
                "origin",
              ),
              () => @bridge.value("http://localhost"),
            ),
          ])
          v_match.val = @bridge.call(
            @bridge.get(v_parsed, "pathname"),
            "match",
            [
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("\\/api\\/workspaces\\/([^/]+)\\/office\\/export"),
                @bridge.value(""),
              ]),
            ],
          )
          if @bridge.truth(
              @bridge.and_then(v_match.val, () => {
                @bridge.value(!@bridge.truth(v_workspace_id.val))
              }),
            ) {
            ({
              v_workspace_id.val = @bridge.invoke(
                @bridge.global("decodeURIComponent"),
                [@bridge.get(v_match.val, @bridge.text(@bridge.value(1)))],
              )
              v_workspace_id.val
            })
            |> ignore
          }
          if @bridge.truth(@bridge.value(!@bridge.truth(v_path))) {
            ({
              v_path = @bridge.alternative(
                @bridge.call(@bridge.get(v_parsed, "searchParams"), "get", [
                  @bridge.value("path"),
                ]),
                () => @bridge.value(""),
              )
              v_path
            })
            |> ignore
          }
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => ()
      }
    }
    return @bridge.object([
      ("workspaceId", v_workspace_id.val),
      ("path", v_path),
    ])
  })
  v_extract_docx_ops_from_text.val = @bridge.value((v_markdown_text : @bridge.V) => {
    let v_text : @bridge.V = @bridge.invoke(@bridge.global("String"), [
      @bridge.alternative(v_markdown_text, () => @bridge.value("")),
    ])
    let v_regex : @bridge.V = @bridge.construct(@bridge.global("RegExp"), [
      @bridge.value("```(?:docx-ops|json)?\\s*\\n([\\s\\S]*?)```"),
      @bridge.value("gi"),
    ])
    let mut v_match : @bridge.V = @bridge.missing
    while @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                {
                  v_match = @bridge.call(v_regex, "exec", [v_text])
                  v_match
                },
                @bridge.null_value,
              ),
            ),
          ) {
      match
        @bridge.attempt(() => {
          let v_parsed : @bridge.V = @bridge.call(
            @bridge.global("JSON"),
            "parse",
            [
              @bridge.call(
                @bridge.get(v_match, @bridge.text(@bridge.value(1))),
                "trim",
                [],
              ),
            ],
          )
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(v_parsed, () => {
                  @bridge.call(@bridge.global("Array"), "isArray", [
                    @bridge.get(v_parsed, "ops"),
                  ])
                }),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_parsed, "ops"), "length"),
                      @bridge.value(0),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return Some(@bridge.get(v_parsed, "ops"))
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.call(@bridge.global("Array"), "isArray", [v_parsed]),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_parsed, "length"),
                        @bridge.value(0),
                        ">",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.get(
                    @bridge.get(v_parsed, @bridge.text(@bridge.value(0))),
                    "op",
                  )
                },
              ),
            ) {
            return Some(v_parsed)
          }
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => ()
      }
    }
    return @bridge.null_value
  })
  v_paragraph_utf16_offset.val = @bridge.value((
    v_paragraph : @bridge.V,
    v_container : @bridge.V,
    v_offset : @bridge.V,
  ) => {
    match
      @bridge.attempt(() => {
        let v_probe : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createRange",
          [],
        )
        @bridge.call(v_probe, "setStart", [v_paragraph, @bridge.value(0)])
        |> ignore
        @bridge.call(v_probe, "setEnd", [v_container, v_offset]) |> ignore
        return Some(
          @bridge.get(@bridge.call(v_probe, "toString", []), "length"),
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.value(0)
    }
    @bridge.missing
  })
  v_resolve_section_heading.val = @bridge.value((
    v_outline : @bridge.V,
    v_paragraph_index : @bridge.V,
  ) => {
    let v_headings : Ref[@bridge.V] = Ref(@bridge.missing)
    v_headings.val = if @bridge.truth(
        @bridge.call(@bridge.global("Array"), "isArray", [
          @bridge.get(v_outline, "headings"),
        ]),
      ) {
      @bridge.get(v_outline, "headings")
    } else {
      @bridge.list([])
    }
    let mut v_active : @bridge.V = @bridge.value("")
    for item_2382 in @bridge.entries(v_headings.val) {
      let v_heading : @bridge.V = item_2382
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.compare(
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(v_heading, "paragraph_index"),
                ]),
                v_paragraph_index,
                "<=",
              ),
            ),
            () => @bridge.get(v_heading, "text"),
          ),
        ) {
        ({
          v_active = @bridge.invoke(@bridge.global("String"), [
            @bridge.get(v_heading, "text"),
          ])
          v_active
        })
        |> ignore
      }
    }
    return v_active
  })
  v_get_shadow_selection.val = @bridge.value((v_root : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.value(@bridge.kind(@bridge.get(v_root, "getSelection"))),
            @bridge.value("function"),
          ),
        ),
      ) {
      let v_sel : @bridge.V = @bridge.call(v_root, "getSelection", [])
      if @bridge.truth(
          @bridge.and_then(v_sel, () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_sel, "rangeCount"),
                @bridge.value(0),
                ">",
              ),
            )
          }),
        ) {
        return v_sel
      }
    }
    let v_doc_sel : @bridge.V = @bridge.method_if(
      @bridge.global("document"),
      "getSelection",
      [],
    )
    if @bridge.truth(
        @bridge.and_then(v_doc_sel, () => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_doc_sel, "rangeCount"),
              @bridge.value(0),
              ">",
            ),
          )
        }),
      ) {
      return v_doc_sel
    }
    return @bridge.null_value
  })
  v_toolbar_styles.val = @bridge.value(() => {
    return @bridge.value(
      "\n    .docx-ops-bar {\n      position: sticky;\n      top: 0;\n      z-index: 12;\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      gap: 4px;\n      padding: 6px 12px;\n      background: color-mix(in srgb, var(--bg-raised, #ffffff) 94%, transparent);\n      backdrop-filter: blur(8px);\n      border-bottom: 1px solid rgba(15, 23, 42, 0.08);\n      font-family: var(--font-ui, system-ui);\n      font-size: 12px;\n      color: #334155;\n    }\n    .docx-ops-group {\n      display: inline-flex;\n      align-items: center;\n      gap: 2px;\n      padding-right: 6px;\n      margin-right: 2px;\n      border-right: 1px solid rgba(15, 23, 42, 0.08);\n    }\n    .docx-ops-group:last-of-type { border-right: none; }\n    .docx-ops-btn {\n      appearance: none;\n      border: 1px solid transparent;\n      background: transparent;\n      color: #1e293b;\n      border-radius: 5px;\n      height: 26px;\n      min-width: 26px;\n      padding: 0 7px;\n      font-size: 12px;\n      font-weight: 500;\n      cursor: pointer;\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n      gap: 4px;\n    }\n    .docx-ops-btn:hover { background: rgba(15, 23, 42, 0.06); }\n    .docx-ops-btn:disabled { opacity: 0.42; cursor: not-allowed; }\n    .docx-ops-btn.primary {\n      background: rgba(37, 99, 235, 0.09);\n      color: #1d4ed8;\n    }\n    .docx-ops-btn.primary:hover { background: rgba(37, 99, 235, 0.16); }\n    .docx-ops-swatch {\n      width: 14px;\n      height: 14px;\n      border-radius: 3px;\n      border: 1px solid rgba(15, 23, 42, 0.22);\n      display: inline-block;\n    }\n    .docx-ops-status {\n      margin-left: auto;\n      font-size: 11px;\n      color: #64748b;\n      white-space: nowrap;\n      overflow: hidden;\n      text-overflow: ellipsis;\n      max-width: 260px;\n    }\n    .docx-ops-comment-pop {\n      width: 100%;\n      display: flex;\n      align-items: center;\n      gap: 6px;\n      padding-top: 4px;\n    }\n    .docx-ops-comment-input {\n      flex: 1;\n      height: 28px;\n      padding: 0 8px;\n      border: 1px solid rgba(15, 23, 42, 0.16);\n      border-radius: 5px;\n      font-size: 12px;\n      outline: none;\n    }\n    .docx-ops-comment-input:focus { border-color: #2563eb; }\n    .docx-comment-badge {\n      display: inline-flex;\n      align-items: center;\n      gap: 3px;\n      margin-left: 6px;\n      padding: 1px 6px;\n      border-radius: 999px;\n      background: rgba(245, 158, 11, 0.16);\n      color: #92400e;\n      font-size: 10px;\n      font-weight: 600;\n      vertical-align: middle;\n      cursor: help;\n      user-select: none;\n    }\n  ",
    )
  })
  v_sync_docx_metadata.val = @bridge.value((
    v_host : @bridge.V,
    v_view : @bridge.V,
  ) => {
    @bridge.promise(() => {
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(!@bridge.truth(@bridge.get(v_view, "baseline"))),
            () => @bridge.get(@bridge.get(v_host, "dataset"), "baseline"),
          ),
        ) {
        @bridge.put(
          v_view,
          "baseline",
          @bridge.get(@bridge.get(v_host, "dataset"), "baseline"),
        )
        |> ignore
      }
      let group_5628 : @bridge.V = @bridge.checked_invoke(
        v_parse_docx_source_info.val,
        [v_host],
      )
      let v_workspace_id : @bridge.V = @bridge.get(group_5628, "workspaceId")
      let v_path : @bridge.V = @bridge.get(group_5628, "path")
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_workspace_id)), () => {
            @bridge.value(!@bridge.truth(v_path))
          }),
        ) {
        return @bridge.missing
      }
      match
        @bridge.attempt_async(() => {
          let v_url : @bridge.V = @bridge.value(
            "/api/workspaces/" +
            @bridge.text(
              @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
                v_workspace_id,
              ]),
            ) +
            "/office?path=" +
            @bridge.text(
              @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
                v_path,
              ]),
            ) +
            "",
          )
          let v_response : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(@bridge.global("fetch"), [
              v_url,
              @bridge.object([
                ("credentials", @bridge.value("same-origin")),
                ("cache", @bridge.value("no-store")),
              ]),
            ]),
          )
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
            ) {
            return Some(@bridge.missing)
          }
          let v_data : @bridge.V = @bridge.resolve(
            @bridge.checked_call(v_response, "json", []),
          )
          if @bridge.truth(@bridge.get(v_data, "baseline")) {
            @bridge.put(v_view, "baseline", @bridge.get(v_data, "baseline"))
            |> ignore
          }
          if @bridge.truth(@bridge.get(v_data, "outline")) {
            @bridge.put(v_view, "outline", @bridge.get(v_data, "outline"))
            |> ignore
          }
          if @bridge.truth(
              @bridge.checked_call(@bridge.global("Array"), "isArray", [
                @bridge.get(v_data, "comments"),
              ]),
            ) {
            @bridge.put(v_view, "comments", @bridge.get(v_data, "comments"))
            |> ignore
          }
          @bridge.checked_invoke(v_render_comment_badges.val, [v_view])
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => ()
      }
      @bridge.missing
    })
  })
  v_render_comment_badges.val = @bridge.value((v_view : @bridge.V) => {
    let v_comments : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_view, "article"))),
      ) {
      return @bridge.missing
    }
    for
      item_6283 in @bridge.entries(
        @bridge.call(@bridge.get(v_view, "article"), "querySelectorAll", [
          @bridge.value(".docx-comment-badge"),
        ]),
      ) {
      let v_old : @bridge.V = item_6283
      @bridge.call(v_old, "remove", []) |> ignore
    }
    v_comments.val = if @bridge.truth(
        @bridge.call(@bridge.global("Array"), "isArray", [
          @bridge.get(v_view, "comments"),
        ]),
      ) {
      @bridge.get(v_view, "comments")
    } else {
      @bridge.list([])
    }
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_comments.val, "length"))),
      ) {
      return @bridge.missing
    }
    let v_by_para : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    for item_6497 in @bridge.entries(v_comments.val) {
      let v_c : @bridge.V = item_6497
      let v_idx : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
        @bridge.get(v_c, "paragraph_index"),
      ])
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Number"), "isFinite", [v_idx]),
              ),
            ),
            () => @bridge.value(@bridge.compare(v_idx, @bridge.value(0), "<")),
          ),
        ) {
        continue
      }
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.call(v_by_para, "has", [v_idx]))),
        ) {
        @bridge.call(v_by_para, "set", [v_idx, @bridge.list([])]) |> ignore
      }
      @bridge.call(@bridge.call(v_by_para, "get", [v_idx]), "push", [v_c])
      |> ignore
    }
    for item_6699 in @bridge.entries(@bridge.call(v_by_para, "entries", [])) {
      let group_6710 : @bridge.V = item_6699
      let v_idx : @bridge.V = @bridge.get(group_6710, "0")
      let v_items : @bridge.V = @bridge.get(group_6710, "1")
      let v_para : @bridge.V = @bridge.alternative(
        @bridge.method_if(@bridge.get(v_view, "nodes"), "get", [v_idx]),
        () => {
          @bridge.call(@bridge.get(v_view, "article"), "querySelector", [
            @bridge.value("[data-paragraph=\"" + @bridge.text(v_idx) + "\"]"),
          ])
        },
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_para))) {
        continue
      }
      let v_badge : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("span")],
      )
      @bridge.put(v_badge, "className", @bridge.value("docx-comment-badge"))
      |> ignore
      @bridge.put(v_badge, "contentEditable", @bridge.value("false")) |> ignore
      @bridge.put(
        v_badge,
        "textContent",
        @bridge.value(
          "💬 " + @bridge.text(@bridge.get(v_items, "length")) + "",
        ),
      )
      |> ignore
      @bridge.put(
        v_badge,
        "title",
        @bridge.call(
          @bridge.call(v_items, "map", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.alternative(@bridge.get(v_item, "author"), () => {
                    @bridge.value("Note")
                  }),
                ) +
                ": " +
                @bridge.text(
                  @bridge.alternative(@bridge.get(v_item, "text"), () => {
                    @bridge.value("")
                  }),
                ) +
                "",
              )
            }),
          ]),
          "join",
          [@bridge.value("\n")],
        ),
      )
      |> ignore
      @bridge.call(v_para, "appendChild", [v_badge]) |> ignore
    }
    @bridge.missing
  })
  v_install_docx_ops_toolbar.val = @bridge.value((
    v_host : @bridge.V,
    v_view : @bridge.V,
    v_reload_view : @bridge.V,
  ) => {
    let v_hl_swatch : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_shade_swatch : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_view, "root"))),
          () => @bridge.get(v_view, "opsBar"),
        ),
      ) {
      return @bridge.missing
    }
    let v_identity : @bridge.V = @bridge.invoke(v_parse_docx_source_info.val, [
      v_host,
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_identity, "workspaceId"))),
          () => @bridge.value(!@bridge.truth(@bridge.get(v_identity, "path"))),
        ),
      ) {
      return @bridge.missing
    }
    let v_style : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("style")],
    )
    @bridge.put(
      v_style,
      "textContent",
      @bridge.invoke(v_toolbar_styles.val, []),
    )
    |> ignore
    @bridge.call(@bridge.get(v_view, "root"), "appendChild", [v_style])
    |> ignore
    let v_bar : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.put(v_bar, "className", @bridge.value("docx-ops-bar")) |> ignore
    @bridge.put(
      @bridge.get(v_bar, "dataset"),
      "testid",
      @bridge.value("docx-ops-toolbar"),
    )
    |> ignore
    let v_status : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("span")],
    )
    @bridge.put(v_status, "className", @bridge.value("docx-ops-status"))
    |> ignore
    @bridge.call(v_status, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("status"),
    ])
    |> ignore
    let v_set_status : @bridge.V = @bridge.value((v_msg : @bridge.V) => {
      @bridge.put(
        v_status,
        "textContent",
        @bridge.invoke(@bridge.get(bindings, "uiText"), [v_msg]),
      )
      |> ignore
      @bridge.missing
    })
    let v_capture_cursor : @bridge.V = @bridge.value(() => {
      let v_cursor : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_sel : @bridge.V = @bridge.invoke(v_get_shadow_selection.val, [
        @bridge.get(v_view, "root"),
      ])
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_sel)), () => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_sel, "rangeCount"), @bridge.value(0)),
            )
          }),
        ) {
        return @bridge.alternative(@bridge.get(v_view, "cursor"), () => {
          @bridge.null_value
        })
      }
      let v_range : @bridge.V = @bridge.call(v_sel, "getRangeAt", [
        @bridge.value(0),
      ])
      let v_start_el : @bridge.V = if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.get(v_range, "startContainer"), "nodeType"),
              @bridge.value(1),
            ),
          ),
        ) {
        @bridge.get(v_range, "startContainer")
      } else {
        @bridge.get(@bridge.get(v_range, "startContainer"), "parentElement")
      }
      let v_para : @bridge.V = @bridge.method_if(v_start_el, "closest", [
        @bridge.value("[data-paragraph]"),
      ])
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_para)), () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.get(v_view, "article"), "contains", [
                  v_para,
                ]),
              ),
            )
          }),
        ) {
        return @bridge.alternative(@bridge.get(v_view, "cursor"), () => {
          @bridge.null_value
        })
      }
      let v_paragraph_index : @bridge.V = @bridge.invoke(
        @bridge.global("Number"),
        [@bridge.get(@bridge.get(v_para, "dataset"), "paragraph")],
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("Number"), "isFinite", [
                v_paragraph_index,
              ]),
            ),
          ),
        ) {
        return @bridge.alternative(@bridge.get(v_view, "cursor"), () => {
          @bridge.null_value
        })
      }
      let v_start : @bridge.V = @bridge.invoke(v_paragraph_utf16_offset.val, [
        v_para,
        @bridge.get(v_range, "startContainer"),
        @bridge.get(v_range, "startOffset"),
      ])
      let v_end_node : @bridge.V = if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.get(v_range, "endContainer"), "nodeType"),
              @bridge.value(1),
            ),
          ),
        ) {
        @bridge.get(v_range, "endContainer")
      } else {
        @bridge.get(@bridge.get(v_range, "endContainer"), "parentElement")
      }
      let v_same_para : @bridge.V = @bridge.value(
        @bridge.equal(
          @bridge.method_if(v_end_node, "closest", [
            @bridge.value("[data-paragraph]"),
          ]),
          v_para,
        ),
      )
      let v_end : @bridge.V = if @bridge.truth(v_same_para) {
        @bridge.invoke(v_paragraph_utf16_offset.val, [
          v_para,
          @bridge.get(v_range, "endContainer"),
          @bridge.get(v_range, "endOffset"),
        ])
      } else {
        v_start
      }
      let v_lo : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
        v_start, v_end,
      ])
      let v_hi : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        v_start, v_end,
      ])
      let v_paragraph_text : @bridge.V = @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.global("String"), [
            @bridge.alternative(@bridge.get(v_para, "textContent"), () => {
              @bridge.value("")
            }),
          ]),
          "replace",
          [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("💬\\s*\\d+$"),
              @bridge.value("g"),
            ]),
            @bridge.value(""),
          ],
        ),
        "trimEnd",
        [],
      )
      let v_selected_text : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.compare(v_hi, v_lo, ">")),
        ) {
        @bridge.call(v_range, "toString", [])
      } else {
        @bridge.value("")
      }
      let v_section : @bridge.V = @bridge.invoke(
        v_resolve_section_heading.val,
        [@bridge.get(v_view, "outline"), v_paragraph_index],
      )
      let group_9026 : @bridge.V = @bridge.invoke(
        v_parse_docx_source_info.val,
        [v_host],
      )
      let v_workspace_id : @bridge.V = @bridge.get(group_9026, "workspaceId")
      let v_path : @bridge.V = @bridge.get(group_9026, "path")
      v_cursor.val = @bridge.object([
        ("workspace_id", v_workspace_id),
        ("path", v_path),
        ("paragraph_index", v_paragraph_index),
        ("start", v_lo),
        ("end", v_hi),
        ("selected_text", v_selected_text),
        ("paragraph_text", v_paragraph_text),
        ("section", v_section),
      ])
      @bridge.put(v_view, "cursor", v_cursor.val) |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "__moondeskDocxCursor",
        v_cursor.val,
      )
      |> ignore
      let v_sec_label : @bridge.V = if @bridge.truth(v_section) {
        @bridge.value(" · " + @bridge.text(v_section) + "")
      } else {
        @bridge.value("")
      }
      @bridge.invoke(v_set_status, [
        if @bridge.truth(v_selected_text) {
          @bridge.value(
            "¶" +
            @bridge.text(@bridge.add(v_paragraph_index, @bridge.value(1))) +
            " (" +
            @bridge.text(@bridge.get(v_selected_text, "length")) +
            ")" +
            @bridge.text(v_sec_label) +
            "",
          )
        } else {
          @bridge.value(
            "¶" +
            @bridge.text(@bridge.add(v_paragraph_index, @bridge.value(1))) +
            "" +
            @bridge.text(v_sec_label) +
            "",
          )
        },
      ])
      |> ignore
      return v_cursor.val
    })
    let v_apply_ops : @bridge.V = @bridge.value((
      v_ops : @bridge.V,
      arg_1 : @bridge.V,
    ) => {
      let v_opts : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.object([]))
      @bridge.promise(() => {
        let group_9666 : @bridge.V = @bridge.checked_invoke(
          v_parse_docx_source_info.val,
          [v_host],
        )
        let v_workspace_id : @bridge.V = @bridge.get(group_9666, "workspaceId")
        let v_path : @bridge.V = @bridge.get(group_9666, "path")
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_workspace_id)), () => {
              @bridge.value(!@bridge.truth(v_path))
            }),
          ) {
          @bridge.checked_invoke(v_set_status, [
            @bridge.value("Document path missing"),
          ])
          |> ignore
          return @bridge.object([
            ("ok", @bridge.value(false)),
            ("error", @bridge.value("Document path missing")),
          ])
        }
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_view, "baseline"))),
          ) {
          @bridge.resolve(
            @bridge.checked_invoke(v_sync_docx_metadata.val, [v_host, v_view]),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_view, "baseline"))),
          ) {
          @bridge.checked_invoke(v_set_status, [
            @bridge.value("Document not ready yet"),
          ])
          |> ignore
          return @bridge.object([
            ("ok", @bridge.value(false)),
            ("error", @bridge.value("Document baseline unavailable")),
          ])
        }
        let v_save_once : @bridge.V = @bridge.value((v_baseline : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.checked_invoke(@bridge.global("fetch"), [
              @bridge.value(
                "/api/workspaces/" +
                @bridge.text(
                  @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
                    v_workspace_id,
                  ]),
                ) +
                "/office/save",
              ),
              @bridge.object([
                ("method", @bridge.value("POST")),
                ("credentials", @bridge.value("same-origin")),
                (
                  "headers",
                  @bridge.object([
                    ("Content-Type", @bridge.value("application/json")),
                  ]),
                ),
                (
                  "body",
                  @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                    @bridge.object([
                      ("path", v_path),
                      ("baseline", v_baseline),
                      ("operation", @bridge.value("docx-ops")),
                      (
                        "author",
                        @bridge.alternative(@bridge.get(v_opts, "author"), () => {
                          @bridge.value("User")
                        }),
                      ),
                      ("ops", v_ops),
                    ]),
                  ]),
                ),
              ]),
            ])
          })
        })
        @bridge.checked_invoke(v_set_status, [@bridge.value("Applying…")])
        |> ignore
        match
          @bridge.attempt_async(() => {
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_save_once, [
                @bridge.get(v_view, "baseline"),
              ]),
            )
            let v_payload : @bridge.V = @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_response, "json", []),
                "catch",
                [@bridge.value(() => @bridge.object([]))],
              ),
            )
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_response, "status"),
                    @bridge.value(409),
                  ),
                ),
              ) {
              let v_message : @bridge.V = @bridge.checked_invoke(
                @bridge.get(bindings, "uiText"),
                [
                  @bridge.value(
                    "Document changed. Reopen it before applying edits.",
                  ),
                ],
              )
              @bridge.checked_invoke(v_set_status, [v_message]) |> ignore
              return Some(
                @bridge.object([
                  ("ok", @bridge.value(false)),
                  ("error", v_message),
                ]),
              )
            }
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                  () => {
                    @bridge.value(!@bridge.truth(@bridge.get(v_payload, "ok")))
                  },
                ),
              ) {
              let v_err_msg : @bridge.V = @bridge.alternative(
                @bridge.get(v_payload, "error"),
                () => {
                  @bridge.value(
                    "Save failed (" +
                    @bridge.text(@bridge.get(v_response, "status")) +
                    ")",
                  )
                },
              )
              @bridge.checked_invoke(v_set_status, [v_err_msg]) |> ignore
              return Some(
                @bridge.object([
                  ("ok", @bridge.value(false)),
                  ("error", v_err_msg),
                ]),
              )
            }
            if @bridge.truth(@bridge.get(v_payload, "baseline")) {
              @bridge.put(
                v_view,
                "baseline",
                @bridge.get(v_payload, "baseline"),
              )
              |> ignore
            }
            if @bridge.truth(@bridge.get(v_payload, "outline")) {
              @bridge.put(v_view, "outline", @bridge.get(v_payload, "outline"))
              |> ignore
            }
            if @bridge.truth(
                @bridge.checked_call(@bridge.global("Array"), "isArray", [
                  @bridge.get(v_payload, "comments"),
                ]),
              ) {
              @bridge.put(
                v_view,
                "comments",
                @bridge.get(v_payload, "comments"),
              )
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(@bridge.kind(v_reload_view)),
                    @bridge.value("function"),
                  ),
                ),
              ) {
              @bridge.resolve(
                @bridge.checked_invoke(v_reload_view, [v_host, v_view]),
              )
              |> ignore
            }
            @bridge.checked_invoke(v_render_comment_badges.val, [v_view])
            |> ignore
            @bridge.checked_invoke(v_set_status, [@bridge.value("Saved")])
            |> ignore
            return Some(
              @bridge.object([
                ("ok", @bridge.value(true)),
                ("payload", v_payload),
              ]),
            )
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            let v_err_msg : @bridge.V = @bridge.checked_invoke(
              @bridge.global("String"),
              [
                @bridge.alternative(
                  @bridge.alternative(@bridge.get(v_error, "message"), () =>
                    v_error),
                  () => @bridge.value("Save failed"),
                ),
              ],
            )
            @bridge.checked_invoke(v_set_status, [v_err_msg]) |> ignore
            return @bridge.object([
              ("ok", @bridge.value(false)),
              ("error", v_err_msg),
            ])
          }
        }
        @bridge.missing
      })
    })
    @bridge.put(
      @bridge.global("globalThis"),
      "__moondeskApplyDocxOps",
      @bridge.value((v_ops : @bridge.V, v_opts : @bridge.V) => {
        @bridge.invoke(v_apply_ops, [v_ops, v_opts])
      }),
    )
    |> ignore
    let v_format_with_style : @bridge.V = @bridge.value((v_style : @bridge.V) => {
      @bridge.promise(() => {
        let v_op : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_cursor : @bridge.V = @bridge.checked_invoke(v_capture_cursor, [])
        if @bridge.truth(@bridge.value(!@bridge.truth(v_cursor))) {
          @bridge.checked_invoke(v_set_status, [
            @bridge.value("Place cursor in a paragraph first"),
          ])
          |> ignore
          return @bridge.missing
        }
        let v_has_range : @bridge.V = @bridge.and_then(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_cursor, "end"),
              @bridge.get(v_cursor, "start"),
              ">",
            ),
          ),
          () => @bridge.get(v_cursor, "selected_text"),
        )
        v_op.val = if @bridge.truth(v_has_range) {
          @bridge.object([
            ("op", @bridge.value("format_range")),
            (
              "target",
              @bridge.object([
                ("paragraph_index", @bridge.get(v_cursor, "paragraph_index")),
              ]),
            ),
            (
              "range",
              @bridge.object([
                ("start", @bridge.get(v_cursor, "start")),
                ("end", @bridge.get(v_cursor, "end")),
              ]),
            ),
            ("selected_text", @bridge.get(v_cursor, "selected_text")),
            ("style", v_style),
          ])
        } else {
          @bridge.object([
            ("op", @bridge.value("format")),
            (
              "target",
              @bridge.object([
                ("paragraph_index", @bridge.get(v_cursor, "paragraph_index")),
              ]),
            ),
            ("style", v_style),
          ])
        }
        @bridge.resolve(
          @bridge.checked_invoke(v_apply_ops, [@bridge.list([v_op.val])]),
        )
        |> ignore
        @bridge.missing
      })
    })
    let v_mk_btn : @bridge.V = @bridge.value((
      v_label : @bridge.V,
      v_title : @bridge.V,
      v_on_click : @bridge.V,
      arg_3 : @bridge.V,
    ) => {
      let v_class_name : @bridge.V = @bridge.defaulted(arg_3, () => {
        @bridge.value("docx-ops-btn")
      })
      let v_btn : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("button")],
      )
      @bridge.put(v_btn, "type", @bridge.value("button")) |> ignore
      @bridge.put(v_btn, "className", v_class_name) |> ignore
      @bridge.put(
        v_btn,
        "textContent",
        @bridge.invoke(@bridge.get(bindings, "uiText"), [v_label]),
      )
      |> ignore
      @bridge.put(
        v_btn,
        "title",
        @bridge.invoke(@bridge.get(bindings, "uiText"), [v_title]),
      )
      |> ignore
      @bridge.call(v_btn, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.invoke(@bridge.get(bindings, "uiText"), [v_title]),
      ])
      |> ignore
      @bridge.call(v_btn, "addEventListener", [
        @bridge.value("mousedown"),
        @bridge.value((v_e : @bridge.V) => {
          @bridge.call(v_e, "preventDefault", [])
        }),
      ])
      |> ignore
      @bridge.call(v_btn, "addEventListener", [
        @bridge.value("click"),
        v_on_click,
      ])
      |> ignore
      return v_btn
    })
    let v_text_group : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("span")],
    )
    @bridge.put(v_text_group, "className", @bridge.value("docx-ops-group"))
    |> ignore
    @bridge.call(v_text_group, "append", [
      @bridge.invoke(v_mk_btn, [
        @bridge.value("B"),
        @bridge.value("Bold"),
        @bridge.value(() => {
          @bridge.invoke(v_format_with_style, [
            @bridge.object([("bold", @bridge.value(true))]),
          ])
          |> ignore
          @bridge.missing
        }),
      ]),
      @bridge.invoke(v_mk_btn, [
        @bridge.value("I"),
        @bridge.value("Italic"),
        @bridge.value(() => {
          @bridge.invoke(v_format_with_style, [
            @bridge.object([("italic", @bridge.value(true))]),
          ])
          |> ignore
          @bridge.missing
        }),
      ]),
      @bridge.invoke(v_mk_btn, [
        @bridge.value("U"),
        @bridge.value("Underline"),
        @bridge.value(() => {
          @bridge.invoke(v_format_with_style, [
            @bridge.object([("underline", @bridge.value(true))]),
          ])
          |> ignore
          @bridge.missing
        }),
      ]),
      @bridge.invoke(v_mk_btn, [
        @bridge.value("S"),
        @bridge.value("Strikethrough"),
        @bridge.value(() => {
          @bridge.invoke(v_format_with_style, [
            @bridge.object([("strike", @bridge.value(true))]),
          ])
          |> ignore
          @bridge.missing
        }),
      ]),
    ])
    |> ignore
    let v_highlight_group : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("span")],
    )
    @bridge.put(v_highlight_group, "className", @bridge.value("docx-ops-group"))
    |> ignore
    let mut v_hl_index : @bridge.V = @bridge.value(0)
    let v_hl_btn : @bridge.V = @bridge.invoke(v_mk_btn, [
      @bridge.value(""),
      @bridge.value("Highlight text"),
      @bridge.value(() => {
        let v_item : @bridge.V = @bridge.get(
          v__h_i_g_h_l_i_g_h_t__c_o_l_o_r_s.val,
          @bridge.text(
            @bridge.value(
              @bridge.number(v_hl_index) %
              @bridge.number(
                @bridge.get(v__h_i_g_h_l_i_g_h_t__c_o_l_o_r_s.val, "length"),
              ),
            ),
          ),
        )
        ({
          v_hl_index = @bridge.add(v_hl_index, @bridge.value(1))
          v_hl_index
        })
        |> ignore
        @bridge.put(
          @bridge.get(v_hl_swatch.val, "style"),
          "background",
          @bridge.get(
            @bridge.get(
              v__h_i_g_h_l_i_g_h_t__c_o_l_o_r_s.val,
              @bridge.text(
                @bridge.value(
                  @bridge.number(v_hl_index) %
                  @bridge.number(
                    @bridge.get(v__h_i_g_h_l_i_g_h_t__c_o_l_o_r_s.val, "length"),
                  ),
                ),
              ),
            ),
            "swatch",
          ),
        )
        |> ignore
        ({
          @bridge.invoke(v_format_with_style, [
            @bridge.object([("highlight", @bridge.get(v_item, "id"))]),
          ])
          |> ignore
          @bridge.missing
        })
        |> ignore
        @bridge.missing
      }),
    ])
    v_hl_swatch.val = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("span")],
    )
    @bridge.put(v_hl_swatch.val, "className", @bridge.value("docx-ops-swatch"))
    |> ignore
    @bridge.put(
      @bridge.get(v_hl_swatch.val, "style"),
      "background",
      @bridge.value("#fef08a"),
    )
    |> ignore
    @bridge.call(v_hl_btn, "append", [v_hl_swatch.val]) |> ignore
    let mut v_shade_index : @bridge.V = @bridge.value(0)
    let v_shade_btn : @bridge.V = @bridge.invoke(v_mk_btn, [
      @bridge.value(""),
      @bridge.value("Background shading"),
      @bridge.value(() => {
        let v_cursor : @bridge.V = @bridge.invoke(v_capture_cursor, [])
        if @bridge.truth(@bridge.value(!@bridge.truth(v_cursor))) {
          @bridge.invoke(v_set_status, [
            @bridge.value("Place cursor in a paragraph first"),
          ])
          |> ignore
          return @bridge.missing
        }
        let v_item : @bridge.V = @bridge.get(
          v__s_h_a_d_e__c_o_l_o_r_s.val,
          @bridge.text(
            @bridge.value(
              @bridge.number(v_shade_index) %
              @bridge.number(
                @bridge.get(v__s_h_a_d_e__c_o_l_o_r_s.val, "length"),
              ),
            ),
          ),
        )
        ({
          v_shade_index = @bridge.add(v_shade_index, @bridge.value(1))
          v_shade_index
        })
        |> ignore
        @bridge.put(
          @bridge.get(v_shade_swatch.val, "style"),
          "background",
          @bridge.get(
            @bridge.get(
              v__s_h_a_d_e__c_o_l_o_r_s.val,
              @bridge.text(
                @bridge.value(
                  @bridge.number(v_shade_index) %
                  @bridge.number(
                    @bridge.get(v__s_h_a_d_e__c_o_l_o_r_s.val, "length"),
                  ),
                ),
              ),
            ),
            "swatch",
          ),
        )
        |> ignore
        let v_has_range : @bridge.V = @bridge.and_then(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_cursor, "end"),
              @bridge.get(v_cursor, "start"),
              ">",
            ),
          ),
          () => @bridge.get(v_cursor, "selected_text"),
        )
        ({
          @bridge.invoke(v_format_with_style, [
            if @bridge.truth(v_has_range) {
              @bridge.object([("shade", @bridge.get(v_item, "id"))])
            } else {
              @bridge.object([("paragraph_shade", @bridge.get(v_item, "id"))])
            },
          ])
          |> ignore
          @bridge.missing
        })
        |> ignore
        @bridge.missing
      }),
    ])
    v_shade_swatch.val = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("span")],
    )
    @bridge.put(
      v_shade_swatch.val,
      "className",
      @bridge.value("docx-ops-swatch"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_shade_swatch.val, "style"),
      "background",
      @bridge.get(
        @bridge.get(
          v__s_h_a_d_e__c_o_l_o_r_s.val,
          @bridge.text(@bridge.value(0)),
        ),
        "swatch",
      ),
    )
    |> ignore
    @bridge.call(v_shade_btn, "append", [v_shade_swatch.val]) |> ignore
    @bridge.call(v_highlight_group, "append", [v_hl_btn, v_shade_btn]) |> ignore
    let v_note_group : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("span")],
    )
    @bridge.put(v_note_group, "className", @bridge.value("docx-ops-group"))
    |> ignore
    let mut v_comment_pop : @bridge.V = @bridge.null_value
    let v_close_comment_pop : @bridge.V = @bridge.value(() => {
      @bridge.method_if(v_comment_pop, "remove", []) |> ignore
      ({
        v_comment_pop = @bridge.null_value
        v_comment_pop
      })
      |> ignore
      @bridge.missing
    })
    @bridge.call(v_note_group, "append", [
      @bridge.invoke(v_mk_btn, [
        @bridge.value("Comment"),
        @bridge.value("Add Word comment/note"),
        @bridge.value(() => {
          let v_cursor : @bridge.V = @bridge.invoke(v_capture_cursor, [])
          if @bridge.truth(@bridge.value(!@bridge.truth(v_cursor))) {
            @bridge.invoke(v_set_status, [
              @bridge.value("Place cursor in a paragraph first"),
            ])
            |> ignore
            return @bridge.missing
          }
          if @bridge.truth(v_comment_pop) {
            @bridge.invoke(v_close_comment_pop, []) |> ignore
            return @bridge.missing
          }
          ({
            v_comment_pop = @bridge.call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("div")],
            )
            v_comment_pop
          })
          |> ignore
          @bridge.put(
            v_comment_pop,
            "className",
            @bridge.value("docx-ops-comment-pop"),
          )
          |> ignore
          let v_input : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("input")],
          )
          @bridge.put(v_input, "type", @bridge.value("text")) |> ignore
          @bridge.put(
            v_input,
            "className",
            @bridge.value("docx-ops-comment-input"),
          )
          |> ignore
          @bridge.put(
            v_input,
            "placeholder",
            @bridge.invoke(@bridge.get(bindings, "uiText"), [
              @bridge.value("Add note"),
            ]),
          )
          |> ignore
          @bridge.call(v_input, "setAttribute", [
            @bridge.value("aria-label"),
            @bridge.get(v_input, "placeholder"),
          ])
          |> ignore
          let v_save_btn : @bridge.V = @bridge.invoke(v_mk_btn, [
            @bridge.value("Add note"),
            @bridge.value("Save Word comment"),
            @bridge.value(() => {
              @bridge.promise(() => {
                let v_op : Ref[@bridge.V] = Ref(@bridge.missing)
                let v_text : @bridge.V = @bridge.checked_call(
                  @bridge.get(v_input, "value"),
                  "trim",
                  [],
                )
                if @bridge.truth(@bridge.value(!@bridge.truth(v_text))) {
                  return @bridge.missing
                }
                v_op.val = @bridge.object([
                  ("op", @bridge.value("comment")),
                  (
                    "target",
                    @bridge.object([
                      (
                        "paragraph_index",
                        @bridge.get(v_cursor, "paragraph_index"),
                      ),
                    ]),
                  ),
                  ("text", v_text),
                ])
                if @bridge.truth(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_cursor, "end"),
                          @bridge.get(v_cursor, "start"),
                          ">",
                        ),
                      ),
                      () => @bridge.get(v_cursor, "selected_text"),
                    ),
                  ) {
                  @bridge.put(
                    v_op.val,
                    "range",
                    @bridge.object([
                      ("start", @bridge.get(v_cursor, "start")),
                      ("end", @bridge.get(v_cursor, "end")),
                    ]),
                  )
                  |> ignore
                }
                @bridge.checked_invoke(v_close_comment_pop, []) |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_apply_ops, [
                    @bridge.list([v_op.val]),
                    @bridge.object([("author", @bridge.value("Reviewer"))]),
                  ]),
                )
                |> ignore
                @bridge.missing
              })
            }),
            @bridge.value("docx-ops-btn primary"),
          ])
          let v_cancel_btn : @bridge.V = @bridge.invoke(v_mk_btn, [
            @bridge.value("Cancel"),
            @bridge.value("Cancel note"),
            v_close_comment_pop,
          ])
          @bridge.call(v_input, "addEventListener", [
            @bridge.value("keydown"),
            @bridge.value((v_e : @bridge.V) => {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_e, "key"),
                      @bridge.value("Enter"),
                    ),
                  ),
                ) {
                @bridge.call(v_save_btn, "click", []) |> ignore
              }
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_e, "key"),
                      @bridge.value("Escape"),
                    ),
                  ),
                ) {
                @bridge.invoke(v_close_comment_pop, []) |> ignore
              }
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.call(v_comment_pop, "append", [
            v_input, v_save_btn, v_cancel_btn,
          ])
          |> ignore
          @bridge.call(v_bar, "appendChild", [v_comment_pop]) |> ignore
          @bridge.call(v_input, "focus", []) |> ignore
          @bridge.missing
        }),
      ]),
    ])
    |> ignore
    let v_ai_group : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("span")],
    )
    @bridge.put(v_ai_group, "className", @bridge.value("docx-ops-group"))
    |> ignore
    @bridge.call(v_ai_group, "append", [
      @bridge.invoke(v_mk_btn, [
        @bridge.value("Ask"),
        @bridge.value("Send cursor/selection context to Wiki Chat"),
        @bridge.value(() => {
          let v_cursor : @bridge.V = @bridge.invoke(v_capture_cursor, [])
          if @bridge.truth(@bridge.value(!@bridge.truth(v_cursor))) {
            @bridge.invoke(v_set_status, [
              @bridge.value("Place cursor in a paragraph first"),
            ])
            |> ignore
            return @bridge.missing
          }
          let v_label : @bridge.V = if @bridge.truth(
              @bridge.get(v_cursor, "selected_text"),
            ) {
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_cursor, "path")) +
              " · ¶" +
              @bridge.text(
                @bridge.add(
                  @bridge.get(v_cursor, "paragraph_index"),
                  @bridge.value(1),
                ),
              ) +
              " (" +
              @bridge.text(
                @bridge.call(@bridge.get(v_cursor, "selected_text"), "slice", [
                  @bridge.value(0),
                  @bridge.value(24),
                ]),
              ) +
              ")",
            )
          } else {
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_cursor, "path")) +
              " · ¶" +
              @bridge.text(
                @bridge.add(
                  @bridge.get(v_cursor, "paragraph_index"),
                  @bridge.value(1),
                ),
              ) +
              "",
            )
          }
          let v_context_id : @bridge.V = @bridge.call(
            @bridge.value(
              "docx:" +
              @bridge.text(@bridge.get(v_cursor, "path")) +
              ":" +
              @bridge.text(@bridge.get(v_cursor, "paragraph_index")) +
              ":" +
              @bridge.text(@bridge.get(v_cursor, "start")) +
              "-" +
              @bridge.text(@bridge.get(v_cursor, "end")) +
              "",
            ),
            "slice",
            [@bridge.value(0), @bridge.value(150)],
          )
          @bridge.call(@bridge.global("globalThis"), "dispatchEvent", [
            @bridge.construct(@bridge.global("CustomEvent"), [
              @bridge.value("moondesk:docx-chat-action"),
              @bridge.object([
                (
                  "detail",
                  @bridge.object([
                    ("type", @bridge.value("add-context")),
                    ("focusChat", @bridge.value(true)),
                    (
                      "item",
                      @bridge.object([
                        ("id", v_context_id),
                        ("kind", @bridge.value("selection")),
                        (
                          "label",
                          @bridge.call(v_label, "slice", [
                            @bridge.value(0),
                            @bridge.value(150),
                          ]),
                        ),
                        ("value", @bridge.get(v_cursor, "path")),
                        (
                          "detail",
                          @bridge.call(@bridge.global("JSON"), "stringify", [
                            @bridge.object([
                              ("path", @bridge.get(v_cursor, "path")),
                              (
                                "paragraph_index",
                                @bridge.get(v_cursor, "paragraph_index"),
                              ),
                              (
                                "range",
                                @bridge.object([
                                  ("start", @bridge.get(v_cursor, "start")),
                                  ("end", @bridge.get(v_cursor, "end")),
                                ]),
                              ),
                              ("section", @bridge.get(v_cursor, "section")),
                              (
                                "selected_text",
                                @bridge.get(v_cursor, "selected_text"),
                              ),
                              (
                                "paragraph_text",
                                @bridge.get(v_cursor, "paragraph_text"),
                              ),
                            ]),
                          ]),
                        ),
                      ]),
                    ),
                  ]),
                ),
              ]),
            ]),
          ])
          |> ignore
          @bridge.invoke(v_set_status, [@bridge.value("Sent to Wiki Chat")])
          |> ignore
          @bridge.missing
        }),
        @bridge.value("docx-ops-btn primary"),
      ]),
    ])
    |> ignore
    @bridge.call(v_bar, "append", [
      v_text_group, v_highlight_group, v_note_group, v_ai_group, v_status,
    ])
    |> ignore
    @bridge.call(@bridge.get(v_view, "root"), "insertBefore", [
      v_bar,
      @bridge.get(v_view, "article"),
    ])
    |> ignore
    @bridge.put(v_view, "opsBar", v_bar) |> ignore
    @bridge.call(@bridge.get(v_view, "article"), "addEventListener", [
      @bridge.value("mouseup"),
      v_capture_cursor,
    ])
    |> ignore
    @bridge.call(@bridge.get(v_view, "article"), "addEventListener", [
      @bridge.value("keyup"),
      v_capture_cursor,
    ])
    |> ignore
    @bridge.call(@bridge.get(v_view, "article"), "addEventListener", [
      @bridge.value("focusin"),
      v_capture_cursor,
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("selectionchange"),
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.and_then(@bridge.get(v_host, "isConnected"), () => {
              @bridge.method_if(@bridge.get(v_view, "root"), "contains", [
                @bridge.get(v_view, "article"),
              ])
            }),
          ) {
          let v_sel : @bridge.V = @bridge.invoke(v_get_shadow_selection.val, [
            @bridge.get(v_view, "root"),
          ])
          if @bridge.truth(
              @bridge.and_then(v_sel, () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_sel, "rangeCount"),
                    @bridge.value(0),
                    ">",
                  ),
                )
              }),
            ) {
            let v_node : @bridge.V = @bridge.get(
              @bridge.call(v_sel, "getRangeAt", [@bridge.value(0)]),
              "startContainer",
            )
            if @bridge.truth(
                @bridge.call(@bridge.get(v_view, "article"), "contains", [
                  v_node,
                ]),
              ) {
              @bridge.invoke(v_capture_cursor, []) |> ignore
            }
          }
        }
        @bridge.missing
      }),
    ])
    |> ignore
    ({
      @bridge.invoke(v_sync_docx_metadata.val, [v_host, v_view]) |> ignore
      @bridge.missing
    })
    |> ignore
    @bridge.missing
  })
  v__h_i_g_h_l_i_g_h_t__c_o_l_o_r_s.val = @bridge.list([
    @bridge.object([
      ("id", @bridge.value("yellow")),
      ("label", @bridge.value("Yellow highlight")),
      ("swatch", @bridge.value("#fef08a")),
    ]),
    @bridge.object([
      ("id", @bridge.value("green")),
      ("label", @bridge.value("Green highlight")),
      ("swatch", @bridge.value("#bbf7d0")),
    ]),
    @bridge.object([
      ("id", @bridge.value("cyan")),
      ("label", @bridge.value("Cyan highlight")),
      ("swatch", @bridge.value("#a5f3fc")),
    ]),
    @bridge.object([
      ("id", @bridge.value("magenta")),
      ("label", @bridge.value("Pink highlight")),
      ("swatch", @bridge.value("#f5d0fe")),
    ]),
    @bridge.object([
      ("id", @bridge.value("none")),
      ("label", @bridge.value("Clear highlight")),
      ("swatch", @bridge.value("transparent")),
    ]),
  ])
  v__s_h_a_d_e__c_o_l_o_r_s.val = @bridge.list([
    @bridge.object([
      ("id", @bridge.value("FEF3C7")),
      ("label", @bridge.value("Warm paper shade")),
      ("swatch", @bridge.value("#fef3c7")),
    ]),
    @bridge.object([
      ("id", @bridge.value("E8F0FE")),
      ("label", @bridge.value("Soft blue shade")),
      ("swatch", @bridge.value("#e8f0fe")),
    ]),
    @bridge.object([
      ("id", @bridge.value("E6F4EA")),
      ("label", @bridge.value("Soft green shade")),
      ("swatch", @bridge.value("#e6f4ea")),
    ]),
    @bridge.object([
      ("id", @bridge.value("none")),
      ("label", @bridge.value("Clear background")),
      ("swatch", @bridge.value("transparent")),
    ]),
  ])
  @bridge.object([
    ("parseDocxSourceInfo", v_parse_docx_source_info.val),
    ("extractDocxOpsFromText", v_extract_docx_ops_from_text.val),
    ("syncDocxMetadata", v_sync_docx_metadata.val),
    ("renderCommentBadges", v_render_comment_badges.val),
    ("installDocxOpsToolbar", v_install_docx_ops_toolbar.val),
  ])
}
