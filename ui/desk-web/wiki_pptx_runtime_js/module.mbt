///|
fn slide_message(key : String, fallback : String) -> String {
  let tr = @bridge.method_if(
    @bridge.get(@bridge.global("window"), "MoonSuiteI18n"),
    "message",
    [@bridge.value("office.pptx_" + key)],
  )
  if @bridge.truth(tr) {
    @bridge.text(tr)
  } else {
    fallback
  }
}

///|
/// ui/rabbita-desk/wiki-pptx-runtime.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_cache : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_resolve_workspace_and_path : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_slide_index_from_host : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fetch_office_pptx : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_save_pptx_ops : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_make_btn : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_enhance_pptx_host : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_wiki_pptx_runtime : Ref[@bridge.V] = Ref(@bridge.missing)
  v_resolve_workspace_and_path.val = @bridge.value((v_host : @bridge.V) => {
    let v_workspace_id : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
      @bridge.get(@bridge.get(@bridge.global("globalThis"), "location"), "href"),
    ])
    v_workspace_id.val = @bridge.alternative(
      @bridge.alternative(
        @bridge.get(@bridge.get(v_host, "dataset"), "workspaceId"),
        () => {
          @bridge.call(@bridge.get(v_url, "searchParams"), "get", [
            @bridge.value("workspace"),
          ])
        },
      ),
      () => @bridge.value(""),
    )
    let v_path : @bridge.V = @bridge.alternative(
      @bridge.alternative(
        @bridge.get(@bridge.get(v_host, "dataset"), "documentPath"),
        () => {
          @bridge.call(@bridge.get(v_url, "searchParams"), "get", [
            @bridge.value("path"),
          ])
        },
      ),
      () => @bridge.value(""),
    )
    return @bridge.object([
      ("workspaceId", v_workspace_id.val),
      ("path", v_path),
    ])
  })
  v_slide_index_from_host.val = @bridge.value((
    v_host : @bridge.V,
    v_summary : @bridge.V,
  ) => {
    let v_section : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_slides : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(@bridge.get(v_host, "dataset"), "pptxSlideIndex"),
              @bridge.missing,
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_host, "dataset"), "pptxSlideIndex"),
                @bridge.value(""),
              ),
            )
          },
        ),
      ) {
      let v_explicit : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
        @bridge.get(@bridge.get(v_host, "dataset"), "pptxSlideIndex"),
      ])
      if @bridge.truth(
          @bridge.and_then(
            @bridge.call(@bridge.global("Number"), "isFinite", [v_explicit]),
            () => {
              @bridge.value(@bridge.compare(v_explicit, @bridge.value(0), ">="))
            },
          ),
        ) {
        return v_explicit
      }
    }
    v_section.val = @bridge.alternative(
      @bridge.get(@bridge.get(v_host, "dataset"), "section"),
      () => @bridge.value(""),
    )
    v_slides.val = @bridge.alternative(@bridge.get(v_summary, "slides"), () => {
      @bridge.list([])
    })
    if @bridge.truth(v_section.val) {
      let v_by_part : @bridge.V = @bridge.call(v_slides.val, "findIndex", [
        @bridge.value((v_s : @bridge.V) => {
          @bridge.alternative(
            @bridge.value(
              @bridge.equal(@bridge.get(v_s, "part"), v_section.val),
            ),
            () => {
              @bridge.call(@bridge.get(v_s, "part"), "endsWith", [
                @bridge.add(@bridge.value("/"), v_section.val),
              ])
            },
          )
        }),
      ])
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_by_part, @bridge.value(0), ">=")),
        ) {
        return v_by_part
      }
    }
    return @bridge.value(0)
  })
  v_fetch_office_pptx.val = @bridge.value((
    v_workspace_id : @bridge.V,
    v_path : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_force : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value(false)
    })
    @bridge.promise(() => {
      let v_key : @bridge.V = @bridge.value(
        "" + @bridge.text(v_workspace_id) + "::" + @bridge.text(v_path) + "",
      )
      if @bridge.truth(
          @bridge.and_then(@bridge.value(!@bridge.truth(v_force)), () => {
            @bridge.checked_call(v_cache.val, "has", [v_key])
          }),
        ) {
        return @bridge.checked_call(v_cache.val, "get", [v_key])
      }
      let v_res : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          @bridge.value(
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
          ),
          @bridge.object([
            ("credentials", @bridge.value("same-origin")),
            ("cache", @bridge.value("no-store")),
          ]),
        ]),
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(@bridge.get(v_res, "ok")))) {
        return @bridge.null_value
      }
      let v_data : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_res, "json", []),
      )
      @bridge.checked_call(v_cache.val, "set", [v_key, v_data]) |> ignore
      return v_data
    })
  })
  v_save_pptx_ops.val = @bridge.value((
    v_workspace_id : @bridge.V,
    v_path : @bridge.V,
    v_baseline : @bridge.V,
    v_ops : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_send : @bridge.V = @bridge.value((_v_base : @bridge.V) => {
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
                    ("operation", @bridge.value("pptx-ops")),
                    ("ops", v_ops),
                  ]),
                ]),
              ),
            ]),
          ])
        })
      })
      let mut v_res : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_send, [v_baseline]),
      )
      let mut v_data : @bridge.V = @bridge.resolve(
        @bridge.checked_call(@bridge.checked_call(v_res, "json", []), "catch", [
          @bridge.value(() => @bridge.object([])),
        ]),
      )
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(@bridge.get(v_res, "status"), @bridge.value(409)),
            ),
            () => @bridge.get(v_data, "current_baseline"),
          ),
        ) {
        ({
          v_res = @bridge.resolve(
            @bridge.checked_invoke(v_send, [
              @bridge.get(v_data, "current_baseline"),
            ]),
          )
          v_res
        })
        |> ignore
        ({
          v_data = @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_res, "json", []),
              "catch",
              [@bridge.value(() => @bridge.object([]))],
            ),
          )
          v_data
        })
        |> ignore
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_res, "ok"))),
            () => @bridge.value(!@bridge.truth(@bridge.get(v_data, "ok"))),
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.alternative(@bridge.get(v_data, "error"), () => {
              @bridge.value(
                "Save failed (" +
                @bridge.text(@bridge.get(v_res, "status")) +
                ")",
              )
            }),
          ]),
        )
      }
      @bridge.checked_call(v_cache.val, "set", [
        @bridge.value(
          "" + @bridge.text(v_workspace_id) + "::" + @bridge.text(v_path) + "",
        ),
        v_data,
      ])
      |> ignore
      return v_data
    })
  })
  v_make_btn.val = @bridge.value((
    v_label : @bridge.V,
    v_title : @bridge.V,
    v_on_click : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_primary : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value(false)
    })
    let v_btn : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("button")],
    )
    let (title, icon) = match @bridge.text(v_label) {
      "◀ Prev" => (slide_message("prev", "Previous slide"), "chevron-left")
      "Next ▶" => (slide_message("next", "Next slide"), "chevron-right")
      "Move ◀" => (slide_message("earlier", "Move earlier"), "")
      "Move ▶" => (slide_message("later", "Move later"), "")
      "+ Duplicate" => (slide_message("clone", "Duplicate slide"), "copy")
      "Delete slide" => (slide_message("delete", "Delete slide"), "trash")
      "Export Notes" => (slide_message("export", "Export notes"), "download")
      "Export PDF" => (slide_message("print", "Print slides"), "")
      "↻" => (slide_message("reload", "Reload slides"), "refresh")
      "✨ Ask AI" => (slide_message("ask", "Ask about this slide"), "chat")
      "Save text" => (slide_message("shape", "Save text"), "")
      "Save notes" => (slide_message("save", "Save notes"), "")
      _ => (@bridge.text(v_title), "")
    }
    @bridge.put(v_btn, "type", @bridge.value("button")) |> ignore
    let style = if @bridge.truth(v_primary) {
      "primary-button"
    } else {
      "secondary-button"
    }
    if icon == "" {
      @bridge.put(v_btn, "className", @bridge.value(style)) |> ignore
      @bridge.put(v_btn, "textContent", @bridge.value(title)) |> ignore
    } else {
      @bridge.put(
        v_btn,
        "className",
        @bridge.value(style + " moon-icon-button"),
      )
      |> ignore
      let item = @bridge.call(@bridge.global("document"), "createElement", [
        @bridge.value("span"),
      ])
      @bridge.put(item, "className", @bridge.value("moon-icon")) |> ignore
      @bridge.put(@bridge.get(item, "dataset"), "icon", @bridge.value(icon))
      |> ignore
      @bridge.call(v_btn, "appendChild", [item]) |> ignore
    }
    @bridge.call(v_btn, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value(title),
    ])
    |> ignore
    @bridge.put(v_btn, "title", @bridge.value(title)) |> ignore
    @bridge.call(v_btn, "addEventListener", [@bridge.value("click"), v_on_click])
    |> ignore
    return v_btn
  })
  v_enhance_pptx_host.val = @bridge.value((v_host : @bridge.V) => {
    @bridge.promise(() => {
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_host)), () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_host, "dataset"), "pptxRendering"),
                @bridge.value("true"),
              ),
            )
          }),
        ) {
        return @bridge.missing
      }
      let group_2686 : @bridge.V = @bridge.checked_invoke(
        v_resolve_workspace_and_path.val,
        [v_host],
      )
      let v_workspace_id : @bridge.V = @bridge.get(group_2686, "workspaceId")
      let v_path : @bridge.V = @bridge.get(group_2686, "path")
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_workspace_id)), () => {
              @bridge.value(!@bridge.truth(v_path))
            }),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(
                    @bridge.checked_call(v_path, "toLowerCase", []),
                    "endsWith",
                    [@bridge.value(".pptx")],
                  ),
                ),
              )
            },
          ),
        ) {
        return @bridge.missing
      }
      let v_slide_idx_hint : @bridge.V = @bridge.alternative(
        @bridge.get(@bridge.get(v_host, "dataset"), "section"),
        () => @bridge.value(""),
      )
      let v_render_key : @bridge.V = @bridge.value(
        "" +
        @bridge.text(v_workspace_id) +
        "::" +
        @bridge.text(v_path) +
        "::" +
        @bridge.text(v_slide_idx_hint) +
        "",
      )
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_host, "dataset"), "pptxRenderedKey"),
                v_render_key,
              ),
            ),
            () => {
              @bridge.checked_call(v_host, "querySelector", [
                @bridge.value(".pptx-svg-stage"),
              ])
            },
          ),
        ) {
        return @bridge.missing
      }
      @bridge.put(
        @bridge.get(v_host, "dataset"),
        "pptxRendering",
        @bridge.value("true"),
      )
      |> ignore
      {
        defer @bridge.put(
            @bridge.get(v_host, "dataset"),
            "pptxRendering",
            @bridge.value("false"),
          )
          |> ignore
        match
          @bridge.attempt_async(() => {
            let v_data : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_fetch_office_pptx.val, [
                v_workspace_id, v_path,
              ]),
            )
            if @bridge.truth(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_data)), () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_host, "isConnected")),
                  )
                }),
              ) {
              return Some(@bridge.missing)
            }
            let v_preview : @bridge.V = @bridge.get(v_data, "pptx_preview")
            let v_summary : @bridge.V = @bridge.get(v_data, "pptx_summary")
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(!@bridge.truth(v_preview)),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_call(
                            @bridge.global("Array"),
                            "isArray",
                            [@bridge.get(v_preview, "slides")],
                          ),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(@bridge.get(v_preview, "slides"), "length"),
                      ),
                    )
                  },
                ),
              ) {
              return Some(@bridge.missing)
            }
            let v_idx : @bridge.V = @bridge.checked_call(
              @bridge.global("Math"),
              "min",
              [
                @bridge.checked_call(@bridge.global("Math"), "max", [
                  @bridge.value(0),
                  @bridge.checked_invoke(v_slide_index_from_host.val, [
                    v_host, v_summary,
                  ]),
                ]),
                @bridge.value(
                  @bridge.number(
                    @bridge.get(@bridge.get(v_preview, "slides"), "length"),
                  ) -
                  @bridge.number(@bridge.value(1)),
                ),
              ],
            )
            let v_slide : @bridge.V = @bridge.get(
              @bridge.get(v_preview, "slides"),
              @bridge.text(v_idx),
            )
            let v_slide_meta : @bridge.V = @bridge.alternative(
              @bridge.get(@bridge.get(v_summary, "slides"), @bridge.text(v_idx)),
              () => {
                @bridge.object([
                  ("shapes", @bridge.list([])),
                  ("notes", @bridge.value("")),
                ])
              },
            )
            let v_slide_box : @bridge.V = @bridge.checked_call(
              v_host,
              "querySelector",
              [@bridge.value(".office-preview-slide")],
            )
            if @bridge.truth(@bridge.value(!@bridge.truth(v_slide_box))) {
              return Some(@bridge.missing)
            }
            let v_geom_box : @bridge.V = @bridge.checked_call(
              v_host,
              "querySelector",
              [@bridge.value(".office-preview-geometry")],
            )
            if @bridge.truth(v_geom_box) {
              @bridge.put(
                @bridge.get(v_geom_box, "style"),
                "display",
                @bridge.value("none"),
              )
              |> ignore
            }
            @bridge.put(v_slide_box, "innerHTML", @bridge.value("")) |> ignore
            @bridge.put(
              @bridge.get(v_slide_box, "style"),
              "cssText",
              @bridge.value(
                "position:relative;width:100%;aspect-ratio:16/9;background:#fff;border:1px solid rgba(15,23,42,0.12);border-radius:8px;overflow:hidden;box-shadow:0 4px 18px rgba(15,23,42,0.07);",
              ),
            )
            |> ignore
            let v_svg_stage : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("div")],
            )
            @bridge.put(
              v_svg_stage,
              "className",
              @bridge.value("pptx-svg-stage"),
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_svg_stage, "style"),
              "cssText",
              @bridge.value("width:100%;height:100%;"),
            )
            |> ignore
            @bridge.put(
              v_svg_stage,
              "innerHTML",
              @bridge.alternative(@bridge.get(v_slide, "svg"), () => {
                @bridge.value("")
              }),
            )
            |> ignore
            let v_svg_el : @bridge.V = @bridge.checked_call(
              v_svg_stage,
              "querySelector",
              [@bridge.value("svg")],
            )
            if @bridge.truth(v_svg_el) {
              @bridge.put(
                @bridge.get(v_svg_el, "style"),
                "cssText",
                @bridge.value("width:100%;height:100%;display:block;"),
              )
              |> ignore
            }
            @bridge.checked_call(v_slide_box, "appendChild", [v_svg_stage])
            |> ignore
            @bridge.checked_method_if(
              @bridge.checked_call(v_host, "querySelector", [
                @bridge.value(".pptx-ops-panel"),
              ]),
              "remove",
              [],
            )
            |> ignore
            let v_panel : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("div")],
            )
            @bridge.put(v_panel, "className", @bridge.value("pptx-ops-panel"))
            |> ignore
            @bridge.put(
              @bridge.get(v_panel, "style"),
              "cssText",
              @bridge.value(
                "margin-top:10px;padding:10px 12px;border:1px solid rgba(15,23,42,0.1);border-radius:8px;background:var(--bg-raised,#fff);display:flex;flex-direction:column;gap:8px;font-size:12px;",
              ),
            )
            |> ignore
            let v_bar : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("div")],
            )
            @bridge.put(
              @bridge.get(v_bar, "style"),
              "cssText",
              @bridge.value(
                "display:flex;flex-wrap:wrap;align-items:center;gap:6px;",
              ),
            )
            |> ignore
            let v_status : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("span")],
            )
            @bridge.put(
              @bridge.get(v_status, "style"),
              "cssText",
              @bridge.value("margin-left:auto;color:#64748b;font-size:11px;"),
            )
            |> ignore
            let multiple = @bridge.number(
                @bridge.get(@bridge.get(v_preview, "slides"), "length"),
              ) >
              1
            @bridge.call(v_status, "setAttribute", [
              @bridge.value("role"),
              @bridge.value("status"),
            ])
            |> ignore
            let v_slide_select : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("select")],
            )
            @bridge.put(
              v_slide_select,
              "id",
              @bridge.value("pptx-slide-select"),
            )
            |> ignore
            @bridge.put(
              v_slide_select,
              "title",
              @bridge.value(slide_message("jump", "Jump to slide")),
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_slide_select, "style"),
              "cssText",
              @bridge.value(
                "height:28px;max-width:220px;padding:0 6px;font-size:12px;border:1px solid rgba(15,23,42,0.16);border-radius:6px;background:var(--bg-raised,#fff);color:inherit;",
              ),
            )
            |> ignore
            {
              let mut v_si : @bridge.V = @bridge.value(0)
              while @bridge.truth(
                      @bridge.value(
                        @bridge.compare(
                          v_si,
                          @bridge.get(
                            @bridge.get(v_preview, "slides"),
                            "length",
                          ),
                          "<",
                        ),
                      ),
                    ) {
                let v_opt : @bridge.V = @bridge.checked_call(
                  @bridge.global("document"),
                  "createElement",
                  [@bridge.value("option")],
                )
                @bridge.put(
                  v_opt,
                  "value",
                  @bridge.checked_invoke(@bridge.global("String"), [v_si]),
                )
                |> ignore
                let v_t : @bridge.V = @bridge.checked_call(
                  @bridge.checked_invoke(@bridge.global("String"), [
                    @bridge.alternative(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_preview, "slides"),
                          @bridge.text(v_si),
                        ),
                        "title",
                      ),
                      () => @bridge.value(""),
                    ),
                  ]),
                  "trim",
                  [],
                )
                @bridge.put(
                  v_opt,
                  "textContent",
                  if @bridge.truth(v_t) {
                    @bridge.value(
                      "" +
                      @bridge.text(@bridge.add(v_si, @bridge.value(1))) +
                      ". " +
                      @bridge.text(
                        @bridge.checked_call(v_t, "slice", [
                          @bridge.value(0),
                          @bridge.value(26),
                        ]),
                      ) +
                      "",
                    )
                  } else {
                    @bridge.value(
                      "Slide " +
                      @bridge.text(@bridge.add(v_si, @bridge.value(1))) +
                      "",
                    )
                  },
                )
                |> ignore
                if @bridge.truth(@bridge.value(@bridge.equal(v_si, v_idx))) {
                  @bridge.put(v_opt, "selected", @bridge.value(true)) |> ignore
                }
                @bridge.checked_call(v_slide_select, "appendChild", [v_opt])
                |> ignore
                ({
                  let prior = v_si
                  ({
                    v_si = @bridge.add(v_si, @bridge.value(1))
                    v_si
                  })
                  |> ignore
                  prior
                })
                |> ignore
              }
            }
            @bridge.checked_call(v_slide_select, "addEventListener", [
              @bridge.value("change"),
              @bridge.value(() => {
                @bridge.put(
                  @bridge.get(v_host, "dataset"),
                  "pptxSlideIndex",
                  @bridge.get(v_slide_select, "value"),
                )
                |> ignore
                @bridge.put(
                  @bridge.get(v_host, "dataset"),
                  "pptxRenderedKey",
                  @bridge.value(""),
                )
                |> ignore
                ({
                  @bridge.invoke(v_enhance_pptx_host.val, [v_host]) |> ignore
                  @bridge.missing
                })
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            let v_move_slide : @bridge.V = @bridge.value((v_delta : @bridge.V) => {
              @bridge.promise(() => {
                let v_target : @bridge.V = @bridge.add(v_idx, v_delta)
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.value(
                        @bridge.compare(v_target, @bridge.value(0), "<"),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            v_target,
                            @bridge.get(
                              @bridge.get(v_preview, "slides"),
                              "length",
                            ),
                            ">=",
                          ),
                        )
                      },
                    ),
                  ) {
                  return @bridge.missing
                }
                @bridge.put(
                  v_status,
                  "textContent",
                  @bridge.value("Reordering…"),
                )
                |> ignore
                let v_order : @bridge.V = @bridge.checked_call(
                  @bridge.get(v_preview, "slides"),
                  "map",
                  [
                    @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                      return v_i
                    }),
                  ],
                )
                let group_6269 : @bridge.V = @bridge.checked_call(
                  v_order,
                  "splice",
                  [v_idx, @bridge.value(1)],
                )
                let v_moved : @bridge.V = @bridge.get(group_6269, "0")
                @bridge.checked_call(v_order, "splice", [
                  v_target,
                  @bridge.value(0),
                  v_moved,
                ])
                |> ignore
                match
                  @bridge.attempt_async(() => {
                    @bridge.resolve(
                      @bridge.checked_invoke(v_save_pptx_ops.val, [
                        v_workspace_id,
                        v_path,
                        @bridge.get(v_data, "baseline"),
                        @bridge.list([
                          @bridge.object([
                            ("op", @bridge.value("reorder_slides")),
                            ("order", v_order),
                          ]),
                        ]),
                      ]),
                    )
                    |> ignore
                    @bridge.put(
                      @bridge.get(v_host, "dataset"),
                      "pptxSlideIndex",
                      @bridge.checked_invoke(@bridge.global("String"), [
                        v_target,
                      ]),
                    )
                    |> ignore
                    @bridge.put(
                      @bridge.get(v_host, "dataset"),
                      "pptxRenderedKey",
                      @bridge.value(""),
                    )
                    |> ignore
                    @bridge.put(
                      v_status,
                      "textContent",
                      @bridge.value(
                        "Moved to " +
                        @bridge.text(@bridge.add(v_target, @bridge.value(1))) +
                        "",
                      ),
                    )
                    |> ignore
                    @bridge.resolve(
                      @bridge.checked_invoke(v_enhance_pptx_host.val, [v_host]),
                    )
                    |> ignore
                    None
                  }) {
                  Ok(Some(result)) => return result
                  Ok(None) => ()
                  Err(failure) => {
                    let v_e : @bridge.V = failure
                    @bridge.put(
                      v_status,
                      "textContent",
                      @bridge.checked_invoke(@bridge.global("String"), [
                        @bridge.alternative(@bridge.get(v_e, "message"), () =>
                          v_e),
                      ]),
                    )
                    |> ignore
                  }
                }
                @bridge.missing
              })
            })
            let v_move_left_btn : @bridge.V = @bridge.checked_invoke(
              v_make_btn.val,
              [
                @bridge.value("Move ◀"),
                @bridge.value("Move slide earlier"),
                @bridge.value(() => {
                  @bridge.invoke(v_move_slide, [
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                  ])
                  |> ignore
                  @bridge.missing
                }),
              ],
            )
            @bridge.put(
              v_move_left_btn,
              "disabled",
              @bridge.value(@bridge.compare(v_idx, @bridge.value(0), "<=")),
            )
            |> ignore
            let v_move_right_btn : @bridge.V = @bridge.checked_invoke(
              v_make_btn.val,
              [
                @bridge.value("Move ▶"),
                @bridge.value("Move slide later"),
                @bridge.value(() => {
                  @bridge.invoke(v_move_slide, [@bridge.value(1)]) |> ignore
                  @bridge.missing
                }),
              ],
            )
            @bridge.put(
              v_move_right_btn,
              "disabled",
              @bridge.value(
                @bridge.compare(
                  v_idx,
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(@bridge.get(v_preview, "slides"), "length"),
                    ) -
                    @bridge.number(@bridge.value(1)),
                  ),
                  ">=",
                ),
              ),
            )
            |> ignore
            let v_duplicate_btn : @bridge.V = @bridge.checked_invoke(
              v_make_btn.val,
              [
                @bridge.value("+ Duplicate"),
                @bridge.value("Clone this slide after current"),
                @bridge.value(() => {
                  @bridge.promise(() => {
                    @bridge.put(
                      v_status,
                      "textContent",
                      @bridge.value("Duplicating…"),
                    )
                    |> ignore
                    match
                      @bridge.attempt_async(() => {
                        @bridge.resolve(
                          @bridge.checked_invoke(v_save_pptx_ops.val, [
                            v_workspace_id,
                            v_path,
                            @bridge.get(v_data, "baseline"),
                            @bridge.list([
                              @bridge.object([
                                ("op", @bridge.value("clone_slide")),
                                ("template_slide", v_idx),
                                (
                                  "insert_at",
                                  @bridge.add(v_idx, @bridge.value(1)),
                                ),
                              ]),
                            ]),
                          ]),
                        )
                        |> ignore
                        @bridge.put(
                          @bridge.get(v_host, "dataset"),
                          "pptxSlideIndex",
                          @bridge.checked_invoke(@bridge.global("String"), [
                            @bridge.add(v_idx, @bridge.value(1)),
                          ]),
                        )
                        |> ignore
                        @bridge.put(
                          @bridge.get(v_host, "dataset"),
                          "pptxRenderedKey",
                          @bridge.value(""),
                        )
                        |> ignore
                        @bridge.put(
                          v_status,
                          "textContent",
                          @bridge.value("Duplicated"),
                        )
                        |> ignore
                        @bridge.resolve(
                          @bridge.checked_invoke(v_enhance_pptx_host.val, [
                            v_host,
                          ]),
                        )
                        |> ignore
                        None
                      }) {
                      Ok(Some(result)) => return result
                      Ok(None) => ()
                      Err(failure) => {
                        let v_e : @bridge.V = failure
                        @bridge.put(
                          v_status,
                          "textContent",
                          @bridge.checked_invoke(@bridge.global("String"), [
                            @bridge.alternative(@bridge.get(v_e, "message"), () =>
                              v_e),
                          ]),
                        )
                        |> ignore
                      }
                    }
                    @bridge.missing
                  })
                }),
              ],
            )
            let v_delete_btn : @bridge.V = @bridge.checked_invoke(
              v_make_btn.val,
              [
                @bridge.value("Delete slide"),
                @bridge.value("Delete current slide from PPTX"),
                @bridge.value(() => {
                  @bridge.promise(() => {
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(
                              @bridge.get(v_preview, "slides"),
                              "length",
                            ),
                            @bridge.value(1),
                            "<=",
                          ),
                        ),
                      ) {
                      return @bridge.missing
                    }
                    @bridge.put(
                      v_status,
                      "textContent",
                      @bridge.value("Deleting…"),
                    )
                    |> ignore
                    match
                      @bridge.attempt_async(() => {
                        @bridge.resolve(
                          @bridge.checked_invoke(v_save_pptx_ops.val, [
                            v_workspace_id,
                            v_path,
                            @bridge.get(v_data, "baseline"),
                            @bridge.list([
                              @bridge.object([
                                ("op", @bridge.value("delete_slide")),
                                ("slide", v_idx),
                              ]),
                            ]),
                          ]),
                        )
                        |> ignore
                        @bridge.put(
                          @bridge.get(v_host, "dataset"),
                          "pptxSlideIndex",
                          @bridge.checked_invoke(@bridge.global("String"), [
                            @bridge.checked_call(
                              @bridge.global("Math"),
                              "max",
                              [
                                @bridge.value(0),
                                @bridge.value(
                                  @bridge.number(v_idx) -
                                  @bridge.number(@bridge.value(1)),
                                ),
                              ],
                            ),
                          ]),
                        )
                        |> ignore
                        @bridge.put(
                          @bridge.get(v_host, "dataset"),
                          "pptxRenderedKey",
                          @bridge.value(""),
                        )
                        |> ignore
                        @bridge.put(
                          v_status,
                          "textContent",
                          @bridge.value("Deleted"),
                        )
                        |> ignore
                        @bridge.resolve(
                          @bridge.checked_invoke(v_enhance_pptx_host.val, [
                            v_host,
                          ]),
                        )
                        |> ignore
                        None
                      }) {
                      Ok(Some(result)) => return result
                      Ok(None) => ()
                      Err(failure) => {
                        let v_e : @bridge.V = failure
                        @bridge.put(
                          v_status,
                          "textContent",
                          @bridge.checked_invoke(@bridge.global("String"), [
                            @bridge.alternative(@bridge.get(v_e, "message"), () =>
                              v_e),
                          ]),
                        )
                        |> ignore
                      }
                    }
                    @bridge.missing
                  })
                }),
              ],
            )
            @bridge.put(
              v_delete_btn,
              "disabled",
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_preview, "slides"), "length"),
                  @bridge.value(1),
                  "<=",
                ),
              ),
            )
            |> ignore
            let v_export_notes_btn : @bridge.V = @bridge.checked_invoke(
              v_make_btn.val,
              [
                @bridge.value("Export Notes"),
                @bridge.value("Download page-by-page speaker script (.md)"),
                @bridge.value(() => {
                  let v_md : @bridge.V = @bridge.call(
                    @bridge.call(
                      @bridge.alternative(@bridge.get(v_summary, "slides"), () => {
                        @bridge.get(v_preview, "slides")
                      }),
                      "map",
                      [
                        @bridge.value((v_sm : @bridge.V, v_si : @bridge.V) => {
                          let v_title : Ref[@bridge.V] = Ref(@bridge.missing)
                          let v_notes : Ref[@bridge.V] = Ref(@bridge.missing)
                          v_title.val = @bridge.call(
                            @bridge.invoke(@bridge.global("String"), [
                              @bridge.alternative(
                                @bridge.get(
                                  @bridge.get(
                                    @bridge.get(v_preview, "slides"),
                                    @bridge.text(v_si),
                                  ),
                                  "title",
                                ),
                                () => {
                                  @bridge.value(
                                    "Slide " +
                                    @bridge.text(
                                      @bridge.add(v_si, @bridge.value(1)),
                                    ) +
                                    "",
                                  )
                                },
                              ),
                            ]),
                            "trim",
                            [],
                          )
                          v_notes.val = @bridge.alternative(
                            @bridge.call(
                              @bridge.invoke(@bridge.global("String"), [
                                @bridge.alternative(
                                  @bridge.get(v_sm, "notes"),
                                  () => @bridge.value(""),
                                ),
                              ]),
                              "trim",
                              [],
                            ),
                            () => @bridge.value("(No speaker notes)"),
                          )
                          return @bridge.value(
                            "## Slide " +
                            @bridge.text(
                              @bridge.call(
                                @bridge.invoke(@bridge.global("String"), [
                                  @bridge.add(v_si, @bridge.value(1)),
                                ]),
                                "padStart",
                                [@bridge.value(2), @bridge.value("0")],
                              ),
                            ) +
                            "｜" +
                            @bridge.text(v_title.val) +
                            "\n\n" +
                            @bridge.text(v_notes.val) +
                            "\n",
                          )
                        }),
                      ],
                    ),
                    "join",
                    [@bridge.value("\n---\n\n")],
                  )
                  let v_blob : @bridge.V = @bridge.construct(
                    @bridge.global("Blob"),
                    [
                      @bridge.list([v_md]),
                      @bridge.object([
                        ("type", @bridge.value("text/markdown;charset=utf-8")),
                      ]),
                    ],
                  )
                  let v_url : @bridge.V = @bridge.call(
                    @bridge.global("URL"),
                    "createObjectURL",
                    [v_blob],
                  )
                  let v_a : @bridge.V = @bridge.call(
                    @bridge.global("document"),
                    "createElement",
                    [@bridge.value("a")],
                  )
                  @bridge.put(v_a, "href", v_url) |> ignore
                  @bridge.put(
                    v_a,
                    "download",
                    @bridge.value(
                      "" +
                      @bridge.text(
                        @bridge.call(
                          @bridge.alternative(
                            @bridge.call(
                              @bridge.call(v_path, "split", [@bridge.value("/")]),
                              "pop",
                              [],
                            ),
                            () => @bridge.value("presentation"),
                          ),
                          "replace",
                          [
                            @bridge.construct(@bridge.global("RegExp"), [
                              @bridge.value("\\.pptx$"),
                              @bridge.value("i"),
                            ]),
                            @bridge.value(""),
                          ],
                        ),
                      ) +
                      "-speaker-notes.md",
                    ),
                  )
                  |> ignore
                  @bridge.call(v_a, "click", []) |> ignore
                  @bridge.call(@bridge.global("globalThis"), "setTimeout", [
                    @bridge.value(() => {
                      @bridge.call(@bridge.global("URL"), "revokeObjectURL", [
                        v_url,
                      ])
                    }),
                    @bridge.value(1000),
                  ])
                  |> ignore
                  @bridge.put(
                    v_status,
                    "textContent",
                    @bridge.value("Notes exported"),
                  )
                  |> ignore
                  @bridge.missing
                }),
              ],
            )
            let v_refresh_btn : @bridge.V = @bridge.checked_invoke(
              v_make_btn.val,
              [
                @bridge.value("↻"),
                @bridge.value("Reload PPTX from disk"),
                @bridge.value(() => {
                  @bridge.promise(() => {
                    @bridge.put(
                      v_status,
                      "textContent",
                      @bridge.value("Reloading…"),
                    )
                    |> ignore
                    @bridge.checked_call(v_cache.val, "delete", [
                      @bridge.value(
                        "" +
                        @bridge.text(v_workspace_id) +
                        "::" +
                        @bridge.text(v_path) +
                        "",
                      ),
                    ])
                    |> ignore
                    @bridge.put(
                      @bridge.get(v_host, "dataset"),
                      "pptxRenderedKey",
                      @bridge.value(""),
                    )
                    |> ignore
                    @bridge.resolve(
                      @bridge.checked_invoke(v_enhance_pptx_host.val, [v_host]),
                    )
                    |> ignore
                    @bridge.missing
                  })
                }),
              ],
            )
            let v_ask_ai_btn : @bridge.V = @bridge.checked_invoke(
              v_make_btn.val,
              [
                @bridge.value("✨ Ask AI"),
                @bridge.value("Send slide context to Wiki Chat"),
                @bridge.value(() => {
                  let v_label : @bridge.V = @bridge.value(
                    "" +
                    @bridge.text(v_path) +
                    " · Slide " +
                    @bridge.text(@bridge.add(v_idx, @bridge.value(1))) +
                    "",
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
                                (
                                  "id",
                                  @bridge.call(
                                    @bridge.value(
                                      "pptx:" +
                                      @bridge.text(v_path) +
                                      ":" +
                                      @bridge.text(v_idx) +
                                      "",
                                    ),
                                    "slice",
                                    [@bridge.value(0), @bridge.value(150)],
                                  ),
                                ),
                                ("kind", @bridge.value("selection")),
                                (
                                  "label",
                                  @bridge.call(v_label, "slice", [
                                    @bridge.value(0),
                                    @bridge.value(150),
                                  ]),
                                ),
                                ("value", v_path),
                                (
                                  "detail",
                                  @bridge.call(
                                    @bridge.global("JSON"),
                                    "stringify",
                                    [
                                      @bridge.object([
                                        ("path", v_path),
                                        ("slide_index", v_idx),
                                        (
                                          "slide_count",
                                          @bridge.get(
                                            @bridge.get(v_preview, "slides"),
                                            "length",
                                          ),
                                        ),
                                        (
                                          "title",
                                          @bridge.alternative(
                                            @bridge.get(v_slide, "title"),
                                            () => @bridge.value(""),
                                          ),
                                        ),
                                        (
                                          "shapes",
                                          @bridge.alternative(
                                            @bridge.get(v_slide_meta, "shapes"),
                                            () => @bridge.list([]),
                                          ),
                                        ),
                                        (
                                          "notes",
                                          @bridge.alternative(
                                            @bridge.get(v_slide_meta, "notes"),
                                            () => @bridge.value(""),
                                          ),
                                        ),
                                      ]),
                                    ],
                                  ),
                                ),
                              ]),
                            ),
                          ]),
                        ),
                      ]),
                    ]),
                  ])
                  |> ignore
                  @bridge.put(
                    v_status,
                    "textContent",
                    @bridge.value("Sent to Wiki Chat"),
                  )
                  |> ignore
                  @bridge.missing
                }),
                @bridge.value(true),
              ],
            )
            let v_prev_btn : @bridge.V = @bridge.checked_invoke(
              v_make_btn.val,
              [
                @bridge.value("◀ Prev"),
                @bridge.value("Previous slide"),
                @bridge.value(() => {
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.compare(v_idx, @bridge.value(0), "<="),
                      ),
                    ) {
                    return @bridge.missing
                  }
                  @bridge.put(
                    @bridge.get(v_host, "dataset"),
                    "pptxSlideIndex",
                    @bridge.invoke(@bridge.global("String"), [
                      @bridge.value(
                        @bridge.number(v_idx) - @bridge.number(@bridge.value(1)),
                      ),
                    ]),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.get(v_host, "dataset"),
                    "pptxRenderedKey",
                    @bridge.value(""),
                  )
                  |> ignore
                  ({
                    @bridge.invoke(v_enhance_pptx_host.val, [v_host]) |> ignore
                    @bridge.missing
                  })
                  |> ignore
                  @bridge.missing
                }),
              ],
            )
            @bridge.put(
              v_prev_btn,
              "disabled",
              @bridge.value(@bridge.compare(v_idx, @bridge.value(0), "<=")),
            )
            |> ignore
            let v_next_btn : @bridge.V = @bridge.checked_invoke(
              v_make_btn.val,
              [
                @bridge.value("Next ▶"),
                @bridge.value("Next slide"),
                @bridge.value(() => {
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.compare(
                          v_idx,
                          @bridge.value(
                            @bridge.number(
                              @bridge.get(
                                @bridge.get(v_preview, "slides"),
                                "length",
                              ),
                            ) -
                            @bridge.number(@bridge.value(1)),
                          ),
                          ">=",
                        ),
                      ),
                    ) {
                    return @bridge.missing
                  }
                  @bridge.put(
                    @bridge.get(v_host, "dataset"),
                    "pptxSlideIndex",
                    @bridge.invoke(@bridge.global("String"), [
                      @bridge.add(v_idx, @bridge.value(1)),
                    ]),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.get(v_host, "dataset"),
                    "pptxRenderedKey",
                    @bridge.value(""),
                  )
                  |> ignore
                  ({
                    @bridge.invoke(v_enhance_pptx_host.val, [v_host]) |> ignore
                    @bridge.missing
                  })
                  |> ignore
                  @bridge.missing
                }),
              ],
            )
            @bridge.put(
              v_next_btn,
              "disabled",
              @bridge.value(
                @bridge.compare(
                  v_idx,
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(@bridge.get(v_preview, "slides"), "length"),
                    ) -
                    @bridge.number(@bridge.value(1)),
                  ),
                  ">=",
                ),
              ),
            )
            |> ignore
            let v_export_pdf_btn : @bridge.V = @bridge.checked_invoke(
              v_make_btn.val,
              [
                @bridge.value("Export PDF"),
                @bridge.value("Export all slides to PDF"),
                @bridge.value(() => {
                  let v_win : @bridge.V = @bridge.call(
                    @bridge.global("globalThis"),
                    "open",
                    [
                      @bridge.value(""),
                      @bridge.value("_blank"),
                      @bridge.value("width=1024,height=640"),
                    ],
                  )
                  if @bridge.truth(@bridge.value(!@bridge.truth(v_win))) {
                    @bridge.put(
                      v_status,
                      "textContent",
                      @bridge.value("Allow popups to export PDF"),
                    )
                    |> ignore
                    return @bridge.missing
                  }
                  let v_slides_html : @bridge.V = @bridge.call(
                    @bridge.call(@bridge.get(v_preview, "slides"), "map", [
                      @bridge.value((v_s : @bridge.V, v_si : @bridge.V) => {
                        let v_p : @bridge.V = @bridge.value(
                          "s" + @bridge.text(v_si) + "_",
                        )
                        let v_scoped : @bridge.V = @bridge.call(
                          @bridge.call(
                            @bridge.call(
                              @bridge.invoke(@bridge.global("String"), [
                                @bridge.alternative(@bridge.get(v_s, "svg"), () => {
                                  @bridge.value("")
                                }),
                              ]),
                              "replaceAll",
                              [
                                @bridge.value("id=\""),
                                @bridge.value("id=\"" + @bridge.text(v_p) + ""),
                              ],
                            ),
                            "replaceAll",
                            [
                              @bridge.value("url(#"),
                              @bridge.value("url(#" + @bridge.text(v_p) + ""),
                            ],
                          ),
                          "replaceAll",
                          [
                            @bridge.value("href=\"#"),
                            @bridge.value("href=\"#" + @bridge.text(v_p) + ""),
                          ],
                        )
                        return @bridge.value(
                          "<section class=\"slide\">" +
                          @bridge.text(v_scoped) +
                          "</section>",
                        )
                      }),
                    ]),
                    "join",
                    [@bridge.value("")],
                  )
                  @bridge.call(@bridge.get(v_win, "document"), "open", [])
                  |> ignore
                  @bridge.call(@bridge.get(v_win, "document"), "write", [
                    @bridge.add(
                      @bridge.add(
                        @bridge.add(
                          @bridge.add(
                            @bridge.add(
                              @bridge.add(
                                @bridge.value(
                                  "<!doctype html><html><head><meta charset=\"utf-8\"><title>" +
                                  @bridge.text(
                                    @bridge.alternative(
                                      @bridge.call(
                                        @bridge.call(v_path, "split", [
                                          @bridge.value("/"),
                                        ]),
                                        "pop",
                                        [],
                                      ),
                                      () => @bridge.value("presentation"),
                                    ),
                                  ) +
                                  ".pdf</title><style>",
                                ),
                                @bridge.value(
                                  "@page { size: 960pt 540pt; margin: 0; }",
                                ),
                              ),
                              @bridge.value(
                                "html, body { margin: 0; padding: 0; background: #fff; }",
                              ),
                            ),
                            @bridge.value(
                              ".slide { width: 960pt; height: 540pt; page-break-after: always; break-after: page; overflow: hidden; }",
                            ),
                          ),
                          @bridge.value(
                            ".slide:last-child { page-break-after: auto; break-after: auto; }",
                          ),
                        ),
                        @bridge.value(
                          ".slide svg { width: 100%; height: 100%; display: block; }",
                        ),
                      ),
                      @bridge.value(
                        "</style></head><body>" +
                        @bridge.text(v_slides_html) +
                        "</body></html>",
                      ),
                    ),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(v_win, "document"), "close", [])
                  |> ignore
                  @bridge.call(v_win, "focus", []) |> ignore
                  @bridge.call(@bridge.global("globalThis"), "setTimeout", [
                    @bridge.value(() => @bridge.call(v_win, "print", [])),
                    @bridge.value(150),
                  ])
                  |> ignore
                  @bridge.missing
                }),
              ],
            )
            if multiple {
              @bridge.checked_call(v_bar, "append", [
                v_prev_btn, v_slide_select, v_next_btn, v_move_left_btn, v_move_right_btn,
                v_delete_btn,
              ])
              |> ignore
            }
            @bridge.checked_call(v_bar, "append", [
              v_duplicate_btn, v_export_notes_btn, v_export_pdf_btn, v_refresh_btn,
              v_ask_ai_btn, v_status,
            ])
            |> ignore
            let v_shape_editor : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("div")],
            )
            @bridge.put(
              @bridge.get(v_shape_editor, "style"),
              "cssText",
              @bridge.value(
                "display:none;flex-direction:column;gap:6px;padding-top:6px;border-top:1px solid rgba(15,23,42,0.08);",
              ),
            )
            |> ignore
            let v_shape_label : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("strong")],
            )
            let v_shape_input : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("textarea")],
            )
            @bridge.put(
              v_shape_input,
              "id",
              @bridge.value("pptx-shape-text-input"),
            )
            |> ignore
            @bridge.put(v_shape_input, "name", @bridge.value("pptx_shape_text"))
            |> ignore
            @bridge.put(v_shape_input, "rows", @bridge.value(3)) |> ignore
            @bridge.put(
              @bridge.get(v_shape_input, "style"),
              "cssText",
              @bridge.value(
                "width:100%;padding:6px 8px;border:1px solid rgba(15,23,42,0.16);border-radius:6px;font-size:12px;font-family:inherit;",
              ),
            )
            |> ignore
            let mut v_active_shape_id : @bridge.V = @bridge.value("")
            let v_save_shape_btn : @bridge.V = @bridge.checked_invoke(
              v_make_btn.val,
              [
                @bridge.value("Save text"),
                @bridge.value("Save shape text to PPTX"),
                @bridge.value(() => {
                  @bridge.promise(() => {
                    if @bridge.truth(
                        @bridge.value(!@bridge.truth(v_active_shape_id)),
                      ) {
                      return @bridge.missing
                    }
                    @bridge.put(
                      v_status,
                      "textContent",
                      @bridge.value("Saving…"),
                    )
                    |> ignore
                    match
                      @bridge.attempt_async(() => {
                        @bridge.resolve(
                          @bridge.checked_invoke(v_save_pptx_ops.val, [
                            v_workspace_id,
                            v_path,
                            @bridge.get(v_data, "baseline"),
                            @bridge.list([
                              @bridge.object([
                                ("op", @bridge.value("replace_shape_text")),
                                ("slide", v_idx),
                                ("shape_id", v_active_shape_id),
                                (
                                  "paragraphs",
                                  @bridge.checked_call(
                                    @bridge.get(v_shape_input, "value"),
                                    "split",
                                    [@bridge.value("\n")],
                                  ),
                                ),
                              ]),
                            ]),
                          ]),
                        )
                        |> ignore
                        @bridge.put(
                          @bridge.get(v_host, "dataset"),
                          "pptxRenderedKey",
                          @bridge.value(""),
                        )
                        |> ignore
                        @bridge.resolve(
                          @bridge.checked_invoke(v_enhance_pptx_host.val, [
                            v_host,
                          ]),
                        )
                        |> ignore
                        None
                      }) {
                      Ok(Some(result)) => return result
                      Ok(None) => ()
                      Err(failure) => {
                        let v_e : @bridge.V = failure
                        @bridge.put(
                          v_status,
                          "textContent",
                          @bridge.checked_invoke(@bridge.global("String"), [
                            @bridge.alternative(@bridge.get(v_e, "message"), () =>
                              v_e),
                          ]),
                        )
                        |> ignore
                      }
                    }
                    @bridge.missing
                  })
                }),
                @bridge.value(true),
              ],
            )
            @bridge.checked_call(v_shape_editor, "append", [
              v_shape_label, v_shape_input, v_save_shape_btn,
            ])
            |> ignore
            for
              item_13514 in @bridge.entries(
                @bridge.checked_call(v_svg_stage, "querySelectorAll", [
                  @bridge.value("g[data-shape-id]"),
                ]),
              ) {
              let v_g : @bridge.V = item_13514
              let v_sid : @bridge.V = @bridge.alternative(
                @bridge.checked_call(v_g, "getAttribute", [
                  @bridge.value("data-shape-id"),
                ]),
                () => @bridge.value(""),
              )
              let v_meta : @bridge.V = @bridge.checked_call(
                @bridge.alternative(@bridge.get(v_slide_meta, "shapes"), () => {
                  @bridge.list([])
                }),
                "find",
                [
                  @bridge.value((v_s : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.invoke(@bridge.global("String"), [
                          @bridge.get(v_s, "id"),
                        ]),
                        v_sid,
                      ),
                    )
                  }),
                ],
              )
              if @bridge.truth(@bridge.value(!@bridge.truth(v_meta))) {
                continue
              }
              @bridge.put(
                @bridge.get(v_g, "style"),
                "cursor",
                @bridge.value("pointer"),
              )
              |> ignore
              @bridge.checked_call(v_g, "addEventListener", [
                @bridge.value("click"),
                @bridge.value(() => {
                  ({
                    v_active_shape_id = v_sid
                    v_active_shape_id
                  })
                  |> ignore
                  @bridge.put(
                    v_shape_label,
                    "textContent",
                    @bridge.value(
                      "Edit " +
                      @bridge.text(
                        @bridge.alternative(@bridge.get(v_meta, "name"), () => {
                          @bridge.value(
                            "Shape #" +
                            @bridge.text(
                              @bridge.add(
                                @bridge.get(v_meta, "index"),
                                @bridge.value(1),
                              ),
                            ) +
                            "",
                          )
                        }),
                      ) +
                      "",
                    ),
                  )
                  |> ignore
                  @bridge.put(
                    v_shape_input,
                    "value",
                    @bridge.alternative(@bridge.get(v_meta, "text"), () => {
                      @bridge.value("")
                    }),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.get(v_shape_editor, "style"),
                    "display",
                    @bridge.value("flex"),
                  )
                  |> ignore
                  @bridge.call(v_shape_input, "focus", []) |> ignore
                  @bridge.missing
                }),
              ])
              |> ignore
            }
            let v_notes_box : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("div")],
            )
            @bridge.put(
              @bridge.get(v_notes_box, "style"),
              "cssText",
              @bridge.value(
                "display:flex;flex-direction:column;gap:6px;padding-top:6px;border-top:1px solid rgba(15,23,42,0.08);",
              ),
            )
            |> ignore
            let v_notes_header : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("div")],
            )
            @bridge.put(
              @bridge.get(v_notes_header, "style"),
              "cssText",
              @bridge.value(
                "display:flex;align-items:center;justify-content:space-between;gap:8px;",
              ),
            )
            |> ignore
            let v_notes_title : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("strong")],
            )
            @bridge.put(
              @bridge.get(v_notes_title, "style"),
              "cssText",
              @bridge.value("font-size:12px;"),
            )
            |> ignore
            let v_notes_meta : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("span")],
            )
            @bridge.put(
              @bridge.get(v_notes_meta, "style"),
              "cssText",
              @bridge.value("font-size:11px;color:#64748b;"),
            )
            |> ignore
            let v_notes_input : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("textarea")],
            )
            @bridge.put(
              v_notes_input,
              "id",
              @bridge.value("pptx-slide-notes-input"),
            )
            |> ignore
            @bridge.put(
              v_notes_input,
              "name",
              @bridge.value("pptx_slide_notes"),
            )
            |> ignore
            @bridge.put(v_notes_input, "rows", @bridge.value(5)) |> ignore
            @bridge.put(
              v_notes_input,
              "value",
              @bridge.alternative(@bridge.get(v_slide_meta, "notes"), () => {
                @bridge.value("")
              }),
            )
            |> ignore
            @bridge.put(
              v_notes_input,
              "placeholder",
              @bridge.value(
                slide_message("notes", "Speaker notes") + " · ⌘/Ctrl+Enter",
              ),
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_notes_input, "style"),
              "cssText",
              @bridge.value(
                "width:100%;min-height:92px;padding:8px 10px;border:1px solid rgba(15,23,42,0.16);border-radius:6px;font-size:12.5px;line-height:1.55;font-family:inherit;resize:vertical;",
              ),
            )
            |> ignore
            let v_sync_notes_meta : @bridge.V = @bridge.value(() => {
              let v_len : @bridge.V = @bridge.get(
                @bridge.call(@bridge.get(v_notes_input, "value"), "trim", []),
                "length",
              )
              let v_sec : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "max",
                [
                  @bridge.value(0),
                  @bridge.call(@bridge.global("Math"), "round", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_len) /
                          @bridge.number(@bridge.value(220)),
                        ),
                      ) *
                      @bridge.number(@bridge.value(60)),
                    ),
                  ]),
                ],
              )
              @bridge.put(
                v_notes_title,
                "textContent",
                @bridge.value(
                  slide_message("notes", "Speaker notes") +
                  " · " +
                  @bridge.text(@bridge.add(v_idx, @bridge.value(1))) +
                  "",
                ),
              )
              |> ignore
              @bridge.put(
                v_notes_meta,
                "textContent",
                if @bridge.truth(
                    @bridge.value(@bridge.compare(v_len, @bridge.value(0), ">")),
                  ) {
                  @bridge.value(
                    "" +
                    @bridge.text(v_len) +
                    " · ~" +
                    @bridge.text(v_sec) +
                    "s",
                  )
                } else {
                  @bridge.value("")
                },
              )
              |> ignore
              @bridge.missing
            })
            @bridge.checked_invoke(v_sync_notes_meta, []) |> ignore
            @bridge.checked_call(v_notes_input, "addEventListener", [
              @bridge.value("input"),
              v_sync_notes_meta,
            ])
            |> ignore
            let v_do_save_notes : @bridge.V = @bridge.value(() => {
              @bridge.promise(() => {
                @bridge.put(
                  v_status,
                  "textContent",
                  @bridge.value("Saving notes…"),
                )
                |> ignore
                match
                  @bridge.attempt_async(() => {
                    @bridge.resolve(
                      @bridge.checked_invoke(v_save_pptx_ops.val, [
                        v_workspace_id,
                        v_path,
                        @bridge.get(v_data, "baseline"),
                        @bridge.list([
                          @bridge.object([
                            ("op", @bridge.value("set_notes")),
                            ("slide", v_idx),
                            ("text", @bridge.get(v_notes_input, "value")),
                          ]),
                        ]),
                      ]),
                    )
                    |> ignore
                    @bridge.put(
                      @bridge.get(v_host, "dataset"),
                      "pptxRenderedKey",
                      @bridge.value(""),
                    )
                    |> ignore
                    @bridge.put(
                      v_status,
                      "textContent",
                      @bridge.value("Notes saved"),
                    )
                    |> ignore
                    @bridge.resolve(
                      @bridge.checked_invoke(v_enhance_pptx_host.val, [v_host]),
                    )
                    |> ignore
                    None
                  }) {
                  Ok(Some(result)) => return result
                  Ok(None) => ()
                  Err(failure) => {
                    let v_e : @bridge.V = failure
                    @bridge.put(
                      v_status,
                      "textContent",
                      @bridge.checked_invoke(@bridge.global("String"), [
                        @bridge.alternative(@bridge.get(v_e, "message"), () =>
                          v_e),
                      ]),
                    )
                    |> ignore
                  }
                }
                @bridge.missing
              })
            })
            @bridge.checked_call(v_notes_input, "addEventListener", [
              @bridge.value("keydown"),
              @bridge.value((v_e : @bridge.V) => {
                if @bridge.truth(
                    @bridge.and_then(
                      @bridge.alternative(@bridge.get(v_e, "metaKey"), () => {
                        @bridge.get(v_e, "ctrlKey")
                      }),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_e, "key"),
                            @bridge.value("Enter"),
                          ),
                        )
                      },
                    ),
                  ) {
                  @bridge.call(v_e, "preventDefault", []) |> ignore
                  ({
                    @bridge.invoke(v_do_save_notes, []) |> ignore
                    @bridge.missing
                  })
                  |> ignore
                }
                @bridge.missing
              }),
            ])
            |> ignore
            let v_save_notes_btn : @bridge.V = @bridge.checked_invoke(
              v_make_btn.val,
              [
                @bridge.value("Save notes"),
                @bridge.value("Save multi-line speaker notes to PPTX"),
                @bridge.value(() => {
                  @bridge.invoke(v_do_save_notes, []) |> ignore
                  @bridge.missing
                }),
                @bridge.value(true),
              ],
            )
            let v_notes_left : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("div")],
            )
            @bridge.put(
              @bridge.get(v_notes_left, "style"),
              "cssText",
              @bridge.value("display:flex;align-items:center;gap:8px;"),
            )
            |> ignore
            @bridge.checked_call(v_notes_left, "append", [
              v_notes_title, v_notes_meta,
            ])
            |> ignore
            @bridge.checked_call(v_notes_header, "append", [
              v_notes_left, v_save_notes_btn,
            ])
            |> ignore
            @bridge.checked_call(v_notes_box, "append", [
              v_notes_header, v_notes_input,
            ])
            |> ignore
            @bridge.checked_call(v_panel, "append", [
              v_bar, v_shape_editor, v_notes_box,
            ])
            |> ignore
            @bridge.checked_call(v_host, "appendChild", [v_panel]) |> ignore
            @bridge.put(
              @bridge.get(v_host, "dataset"),
              "pptxRenderedKey",
              v_render_key,
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => return @bridge.invalid(failure)
        }
      }
      @bridge.missing
    })
  })
  v_install_wiki_pptx_runtime.val = @bridge.value(() => {
    let v_run : @bridge.V = @bridge.value(() => {
      for
        item_16855 in @bridge.entries(
          @bridge.call(@bridge.global("document"), "querySelectorAll", [
            @bridge.value("[data-testid=\"office-pptx-preview\"]"),
          ]),
        ) {
        let v_host : @bridge.V = item_16855
        ({
          @bridge.invoke(v_enhance_pptx_host.val, [v_host]) |> ignore
          @bridge.missing
        })
        |> ignore
      }
      @bridge.missing
    })
    let v_observer : @bridge.V = @bridge.construct(
      @bridge.global("MutationObserver"),
      [v_run],
    )
    @bridge.call(v_observer, "observe", [
      @bridge.alternative(
        @bridge.call(@bridge.global("document"), "getElementById", [
          @bridge.value("app"),
        ]),
        () => @bridge.get(@bridge.global("document"), "body"),
      ),
      @bridge.object([
        ("childList", @bridge.value(true)),
        ("subtree", @bridge.value(true)),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_run, []) |> ignore
    @bridge.missing
  })
  v_cache.val = @bridge.construct(@bridge.global("Map"), [])
  @bridge.object([("installWikiPptxRuntime", v_install_wiki_pptx_runtime.val)])
}
