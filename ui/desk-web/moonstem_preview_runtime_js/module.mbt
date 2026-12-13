///|
/// ui/rabbita-desk/moonstem-preview-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_current : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_label : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_element : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_control : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_status : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dispose : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_is_current : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_init_preview : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_latex_error_locations : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_show_failure : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_page : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_show_page : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_turn_page : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_restore_moon_stem_preview : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_moon_stem_preview : Ref[@bridge.V] = Ref(@bridge.missing)
  v_label.val = @bridge.value((v_name : @bridge.V, v_params : @bridge.V) => {
    return @bridge.call(
      @bridge.get(@bridge.global("window"), "MoonSuiteI18n"),
      "message",
      [@bridge.value("code.latex_" + @bridge.text(v_name) + ""), v_params],
    )
  })
  v_element.val = @bridge.value((
    v_tag : @bridge.V,
    v_class_name : @bridge.V,
    v_text : @bridge.V,
  ) => {
    let v_result : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [v_tag],
    )
    if @bridge.truth(v_class_name) {
      @bridge.put(v_result, "className", v_class_name) |> ignore
    }
    if @bridge.truth(v_text) {
      @bridge.put(v_result, "textContent", v_text) |> ignore
    }
    return v_result
  })
  v_control.val = @bridge.value((
    v_icon : @bridge.V,
    v_text : @bridge.V,
    v_action : @bridge.V,
  ) => {
    let v_button : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "setIconButton"),
      [@bridge.invoke(v_element.val, [@bridge.value("button")]), v_icon, v_text],
    )
    @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
    @bridge.call(v_button, "addEventListener", [
      @bridge.value("click"),
      v_action,
    ])
    |> ignore
    return v_button
  })
  v_set_status.val = @bridge.value((
    v_view : @bridge.V,
    v_message : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_error : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value(false)
    })
    if @bridge.truth(@bridge.get(v_view, "failedUrl")) {
      @bridge.call(@bridge.global("URL"), "revokeObjectURL", [
        @bridge.get(v_view, "failedUrl"),
      ])
      |> ignore
      @bridge.put(v_view, "failedUrl", @bridge.null_value) |> ignore
    }
    @bridge.put(@bridge.get(v_view, "status"), "textContent", v_message)
    |> ignore
    @bridge.call(@bridge.get(v_view, "status"), "toggleAttribute", [
      @bridge.value("data-error"),
      v_error,
    ])
    |> ignore
    @bridge.missing
  })
  v_dispose.val = @bridge.value((v_view : @bridge.V) => {
    @bridge.call(@bridge.get(v_view, "observer"), "disconnect", []) |> ignore
    @bridge.method_if(@bridge.get(v_view, "request"), "abort", []) |> ignore
    @bridge.method_if(@bridge.get(v_view, "render"), "cancel", []) |> ignore
    ({
      @bridge.method_if(
        @bridge.method_if(@bridge.get(v_view, "loading"), "destroy", []),
        "catch",
        [@bridge.value(() => @bridge.missing)],
      )
      |> ignore
      @bridge.missing
    })
    |> ignore
    ({
      @bridge.method_if(
        @bridge.method_if(
          @bridge.get(@bridge.get(v_view, "pdf"), "task"),
          "destroy",
          [],
        ),
        "catch",
        [@bridge.value(() => @bridge.missing)],
      )
      |> ignore
      @bridge.missing
    })
    |> ignore
    if @bridge.truth(@bridge.get(v_view, "pdf")) {
      @bridge.call(@bridge.global("URL"), "revokeObjectURL", [
        @bridge.get(@bridge.get(v_view, "pdf"), "url"),
      ])
      |> ignore
    }
    if @bridge.truth(@bridge.get(v_view, "failedUrl")) {
      @bridge.call(@bridge.global("URL"), "revokeObjectURL", [
        @bridge.get(v_view, "failedUrl"),
      ])
      |> ignore
    }
    @bridge.call(@bridge.get(v_view, "panel"), "replaceChildren", []) |> ignore
    @bridge.put(@bridge.get(v_view, "panel"), "hidden", @bridge.value(true))
    |> ignore
    if @bridge.truth(@bridge.value(@bridge.equal(v_current.val, v_view))) {
      ({
        v_current.val = @bridge.missing
        v_current.val
      })
      |> ignore
    }
    @bridge.missing
  })
  v_is_current.val = @bridge.value((v_view : @bridge.V) => {
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(@bridge.value(@bridge.equal(v_current.val, v_view)), () => {
          @bridge.get(@bridge.get(v_view, "panel"), "isConnected")
        }),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(@bridge.get(v_view, "surface"), "dataset"),
                "workspaceId",
              ),
              @bridge.get(v_view, "workspace"),
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.get(@bridge.get(v_view, "surface"), "dataset"),
              "sourcePath",
            ),
            @bridge.get(v_view, "path"),
          ),
        )
      },
    )
  })
  v_init_preview.val = @bridge.value((
    v_surface : @bridge.V,
    v_panel : @bridge.V,
    v_workspace : @bridge.V,
    v_path : @bridge.V,
  ) => {
    let v_zoom : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_status : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("p"),
      @bridge.value("moonstem-status"),
    ])
    @bridge.call(v_status, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("status"),
    ])
    |> ignore
    let v_diagnostics : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("details"),
      @bridge.value("moonstem-diagnostics"),
    ])
    @bridge.put(v_diagnostics, "hidden", @bridge.value(true)) |> ignore
    let v_toolbar : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("moonstem-preview-toolbar"),
    ])
    @bridge.put(v_toolbar, "hidden", @bridge.value(true)) |> ignore
    @bridge.call(v_toolbar, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("group"),
    ])
    |> ignore
    @bridge.call(v_toolbar, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.invoke(v_label.val, [@bridge.value("preview")]),
    ])
    |> ignore
    let v_page_label : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("span"),
    ])
    @bridge.call(v_page_label, "setAttribute", [
      @bridge.value("aria-live"),
      @bridge.value("polite"),
    ])
    |> ignore
    let v_download : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "setIconButton"),
      [
        @bridge.invoke(v_element.val, [@bridge.value("a")]),
        @bridge.value("download"),
        @bridge.invoke(v_label.val, [@bridge.value("download")]),
      ],
    )
    let v_page : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("moonstem-preview-page"),
    ])
    @bridge.put(v_page, "hidden", @bridge.value(true)) |> ignore
    let v_view : @bridge.V = @bridge.object([
      ("surface", v_surface),
      ("panel", v_panel),
      ("workspace", v_workspace),
      ("path", v_path),
      ("status", v_status),
      ("toolbar", v_toolbar),
      ("diagnostics", v_diagnostics),
      ("page", v_page),
      ("pageLabel", v_page_label),
      ("download", v_download),
    ])
    @bridge.put(
      v_view,
      "previous",
      @bridge.invoke(v_control.val, [
        @bridge.value("chevron-left"),
        @bridge.invoke(v_label.val, [@bridge.value("previous_page")]),
        @bridge.value(() => {
          ({
            @bridge.invoke(v_turn_page.val, [
              v_view,
              @bridge.value(-@bridge.number(@bridge.value(1))),
            ])
            |> ignore
            @bridge.missing
          })
          |> ignore
          @bridge.missing
        }),
      ]),
    )
    |> ignore
    @bridge.put(
      v_view,
      "next",
      @bridge.invoke(v_control.val, [
        @bridge.value("chevron-right"),
        @bridge.invoke(v_label.val, [@bridge.value("next_page")]),
        @bridge.value(() => {
          ({
            @bridge.invoke(v_turn_page.val, [v_view, @bridge.value(1)])
            |> ignore
            @bridge.missing
          })
          |> ignore
          @bridge.missing
        }),
      ]),
    )
    |> ignore
    v_zoom.val = @bridge.invoke(v_control.val, [
      @bridge.value("expand"),
      @bridge.invoke(v_label.val, [@bridge.value("actual_size")]),
      @bridge.value(() => {
        let v_actual : @bridge.V = @bridge.call(v_page, "toggleAttribute", [
          @bridge.value("data-actual-size"),
        ])
        @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
          v_zoom.val,
          if @bridge.truth(v_actual) {
            @bridge.value("collapse")
          } else {
            @bridge.value("expand")
          },
          @bridge.invoke(v_label.val, [
            if @bridge.truth(v_actual) {
              @bridge.value("fit_width")
            } else {
              @bridge.value("actual_size")
            },
          ]),
        ])
        |> ignore
        if @bridge.truth(@bridge.value(!@bridge.truth(v_actual))) {
          @bridge.put(v_page, "scrollLeft", @bridge.value(0)) |> ignore
        }
        @bridge.missing
      }),
    ])
    @bridge.call(v_toolbar, "append", [
      @bridge.get(v_view, "previous"),
      v_page_label,
      @bridge.get(v_view, "next"),
      v_zoom.val,
      v_download,
    ])
    |> ignore
    @bridge.call(v_panel, "replaceChildren", [
      v_status, v_diagnostics, v_toolbar, v_page,
    ])
    |> ignore
    @bridge.put(v_panel, "hidden", @bridge.value(false)) |> ignore
    @bridge.put(
      v_view,
      "observer",
      @bridge.construct(@bridge.global("MutationObserver"), [
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(@bridge.invoke(v_is_current.val, [v_view])),
              ),
            ) {
            @bridge.invoke(v_dispose.val, [v_view]) |> ignore
          }
          @bridge.missing
        }),
      ]),
    )
    |> ignore
    @bridge.call(@bridge.get(v_view, "observer"), "observe", [
      @bridge.alternative(
        @bridge.call(v_surface, "closest", [@bridge.value("#app")]),
        () => @bridge.get(@bridge.global("document"), "body"),
      ),
      @bridge.object([
        ("childList", @bridge.value(true)),
        ("subtree", @bridge.value(true)),
        ("attributes", @bridge.value(true)),
        (
          "attributeFilter",
          @bridge.list([
            @bridge.value("data-workspace-id"),
            @bridge.value("data-source-path"),
          ]),
        ),
      ]),
    ])
    |> ignore
    return v_view
  })
  v_latex_error_locations.val = @bridge.value((
    v_log : @bridge.V,
    v_source : @bridge.V,
  ) => {
    let v_folder : @bridge.V = @bridge.call(v_source, "slice", [
      @bridge.value(0),
      @bridge.add(
        @bridge.call(v_source, "lastIndexOf", [@bridge.value("/")]),
        @bridge.value(1),
      ),
    ])
    return @bridge.call(
      @bridge.call(
        @bridge.call(v_log, "split", [@bridge.value("\n")]),
        "flatMap",
        [
          @bridge.value((v_line : @bridge.V) => {
            let v_match : @bridge.V = @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^error: (.+?):([1-9]\\d*):\\s*(.+)$"),
                @bridge.value(""),
              ]),
              "exec",
              [@bridge.call(v_line, "trim", [])],
            )
            if @bridge.truth(@bridge.value(!@bridge.truth(v_match))) {
              return @bridge.list([])
            }
            let v_relative : @bridge.V = @bridge.call(
              @bridge.get(v_match, @bridge.text(@bridge.value(1))),
              "replace",
              [
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^\\.\\/"),
                  @bridge.value(""),
                ]),
                @bridge.value(""),
              ],
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(
                          @bridge.construct(@bridge.global("RegExp"), [
                            @bridge.value("\\.(tex|sty|cls|bib)$"),
                            @bridge.value("i"),
                          ]),
                          "test",
                          [v_relative],
                        ),
                      ),
                    ),
                    () => {
                      @bridge.call(
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("[\\\\:\\x00-\\x1f]"),
                          @bridge.value(""),
                        ]),
                        "test",
                        [v_relative],
                      )
                    },
                  ),
                  () => {
                    @bridge.call(
                      @bridge.call(v_relative, "split", [@bridge.value("/")]),
                      "some",
                      [
                        @bridge.value((v_part : @bridge.V) => {
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.value(!@bridge.truth(v_part)),
                              () => {
                                @bridge.value(
                                  @bridge.equal(v_part, @bridge.value("..")),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(
                                @bridge.equal(v_part, @bridge.value(".")),
                              )
                            },
                          )
                        }),
                      ],
                    )
                  },
                ),
              ) {
              return @bridge.list([])
            }
            return @bridge.list([
              @bridge.object([
                ("path", @bridge.add(v_folder, v_relative)),
                ("line", @bridge.get(v_match, @bridge.text(@bridge.value(2)))),
                ("detail", @bridge.get(v_match, @bridge.text(@bridge.value(3)))),
              ]),
            ])
          }),
        ],
      ),
      "slice",
      [@bridge.value(0), @bridge.value(8)],
    )
  })
  v_show_failure.val = @bridge.value((v_view : @bridge.V, v_problem : @bridge.V) => {
    let v_log : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_known : @bridge.V = @bridge.list([
      @bridge.value("invalid_source"),
      @bridge.value("compile_failed"),
      @bridge.value("moonstem_unavailable"),
      @bridge.value("compiler_unavailable"),
      @bridge.value("sandbox_unavailable"),
      @bridge.value("bundle_unavailable"),
      @bridge.value("timeout"),
      @bridge.value("busy"),
      @bridge.value("no_pdf"),
      @bridge.value("pdf_size"),
    ])
    let v_error : @bridge.V = @bridge.invoke(v_label.val, [
      if @bridge.truth(
          @bridge.call(v_known, "includes", [@bridge.get(v_problem, "kind")]),
        ) {
        @bridge.get(v_problem, "kind")
      } else {
        @bridge.value("build_unavailable")
      },
    ])
    @bridge.invoke(v_set_status.val, [
      v_view,
      if @bridge.truth(@bridge.get(v_view, "pdf")) {
        @bridge.value(
          "" +
          @bridge.text(v_error) +
          " " +
          @bridge.text(
            @bridge.invoke(v_label.val, [@bridge.value("previous_pdf")]),
          ) +
          "",
        )
      } else {
        v_error
      },
      @bridge.value(true),
    ])
    |> ignore
    v_log.val = if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.value(@bridge.kind(@bridge.get(v_problem, "log"))),
            @bridge.value("string"),
          ),
        ),
      ) {
      @bridge.get(v_problem, "log")
    } else {
      @bridge.value("")
    }
    @bridge.put(
      @bridge.get(v_view, "diagnostics"),
      "hidden",
      @bridge.value(!@bridge.truth(v_log.val)),
    )
    |> ignore
    if @bridge.truth(v_log.val) {
      let v_summary : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("summary"),
        @bridge.value(""),
        @bridge.invoke(v_label.val, [@bridge.value("compiler_log")]),
      ])
      let v_details : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("pre"),
        @bridge.value(""),
        v_log.val,
      ])
      @bridge.call(@bridge.get(v_view, "diagnostics"), "replaceChildren", [
        v_summary,
      ])
      |> ignore
      for
        item_4312 in @bridge.entries(
          @bridge.invoke(v_latex_error_locations.val, [
            v_log.val,
            @bridge.get(v_view, "path"),
          ]),
        ) {
        let v_location : @bridge.V = item_4312
        let v_button : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("button"),
          @bridge.value("secondary-button"),
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_location, "path")) +
            ":" +
            @bridge.text(@bridge.get(v_location, "line")) +
            " · " +
            @bridge.text(@bridge.get(v_location, "detail")) +
            "",
          ),
        ])
        @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
        @bridge.put(
          @bridge.get(v_button, "dataset"),
          "semanticPath",
          @bridge.get(v_location, "path"),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_button, "dataset"),
          "semanticLine",
          @bridge.get(v_location, "line"),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_button, "dataset"),
          "i18nScope",
          @bridge.value("technical"),
        )
        |> ignore
        @bridge.call(@bridge.get(v_view, "diagnostics"), "append", [v_button])
        |> ignore
      }
      @bridge.call(@bridge.get(v_view, "diagnostics"), "append", [v_details])
      |> ignore
      @bridge.put(
        @bridge.get(v_view, "diagnostics"),
        "open",
        @bridge.value(true),
      )
      |> ignore
    }
    @bridge.missing
  })
  v_render_page.val = @bridge.value((
    v_view : @bridge.V,
    v_document : @bridge.V,
    v_number : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_page : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_document, "getPage", [v_number]),
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.checked_invoke(v_is_current.val, [v_view])),
          ),
        ) {
        return @bridge.missing
      }
      let v_original : @bridge.V = @bridge.checked_call(v_page, "getViewport", [
        @bridge.object([("scale", @bridge.value(1))]),
      ])
      let v_viewport : @bridge.V = @bridge.checked_call(v_page, "getViewport", [
        @bridge.object([
          (
            "scale",
            @bridge.checked_call(@bridge.global("Math"), "min", [
              @bridge.value(
                @bridge.number(@bridge.value(1400)) /
                @bridge.number(@bridge.get(v_original, "width")),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(2200)) /
                @bridge.number(@bridge.get(v_original, "height")),
              ),
            ]),
          ),
        ]),
      ])
      let v_canvas : @bridge.V = @bridge.checked_invoke(v_element.val, [
        @bridge.value("canvas"),
      ])
      @bridge.put(
        v_canvas,
        "width",
        @bridge.checked_call(@bridge.global("Math"), "ceil", [
          @bridge.get(v_viewport, "width"),
        ]),
      )
      |> ignore
      @bridge.put(
        v_canvas,
        "height",
        @bridge.checked_call(@bridge.global("Math"), "ceil", [
          @bridge.get(v_viewport, "height"),
        ]),
      )
      |> ignore
      @bridge.checked_call(@bridge.get(v_canvas, "style"), "setProperty", [
        @bridge.value("--moonstem-pdf-page-width"),
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.checked_call(@bridge.global("Math"), "round", [
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_original, "width")) *
                    @bridge.number(@bridge.value(4)),
                  ),
                ) /
                @bridge.number(@bridge.value(3)),
              ),
            ]),
          ) +
          "px",
        ),
      ])
      |> ignore
      @bridge.checked_call(v_canvas, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("img"),
      ])
      |> ignore
      @bridge.checked_call(v_canvas, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.checked_invoke(v_label.val, [
          @bridge.value("page_number"),
          @bridge.object([
            ("count", v_number),
            ("total", @bridge.get(v_document, "numPages")),
          ]),
        ]),
      ])
      |> ignore
      v_render.val = @bridge.checked_call(v_page, "render", [
        @bridge.object([
          ("canvas", v_canvas),
          ("viewport", v_viewport),
          ("annotationMode", @bridge.value(0)),
        ]),
      ])
      if @bridge.truth(@bridge.get(v_page, "systemFonts")) {
        @bridge.put(
          @bridge.get(v_canvas, "dataset"),
          "systemFonts",
          @bridge.value("true"),
        )
        |> ignore
      }
      @bridge.put(v_view, "render", v_render.val) |> ignore
      {
        defer (if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_view, "render"), v_render.val),
            ),
          ) {
          @bridge.put(v_view, "render", @bridge.null_value) |> ignore
        })
        match
          @bridge.attempt_async(() => {
            @bridge.resolve(@bridge.get(v_render.val, "promise")) |> ignore
            return Some(v_canvas)
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => return @bridge.invalid(failure)
        }
      }
      @bridge.missing
    })
  })
  v_show_page.val = @bridge.value((
    v_view : @bridge.V,
    v_canvas : @bridge.V,
    v_number : @bridge.V,
  ) => {
    @bridge.put(@bridge.get(v_view, "pdf"), "number", v_number) |> ignore
    @bridge.call(@bridge.get(v_view, "page"), "replaceChildren", [v_canvas])
    |> ignore
    @bridge.put(@bridge.get(v_view, "page"), "scrollTop", @bridge.value(0))
    |> ignore
    @bridge.put(
      @bridge.get(v_view, "pageLabel"),
      "textContent",
      @bridge.invoke(v_label.val, [
        @bridge.value("page_number"),
        @bridge.object([
          ("count", v_number),
          (
            "total",
            @bridge.get(
              @bridge.get(@bridge.get(v_view, "pdf"), "document"),
              "numPages",
            ),
          ),
        ]),
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_view, "previous"),
      "disabled",
      @bridge.value(@bridge.equal(v_number, @bridge.value(1))),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_view, "next"),
      "disabled",
      @bridge.value(
        @bridge.equal(
          v_number,
          @bridge.get(
            @bridge.get(@bridge.get(v_view, "pdf"), "document"),
            "numPages",
          ),
        ),
      ),
    )
    |> ignore
    let v_note : @bridge.V = if @bridge.truth(
        @bridge.get(@bridge.get(v_canvas, "dataset"), "systemFonts"),
      ) {
      @bridge.invoke(v_label.val, [@bridge.value("system_fonts")])
    } else {
      @bridge.value("")
    }
    @bridge.invoke(v_set_status.val, [
      v_view,
      @bridge.call(
        @bridge.call(
          @bridge.list([
            @bridge.get(@bridge.get(v_view, "pdf"), "status"),
            v_note,
          ]),
          "filter",
          [@bridge.global("Boolean")],
        ),
        "join",
        [@bridge.value(" ")],
      ),
    ])
    |> ignore
    @bridge.missing
  })
  v_turn_page.val = @bridge.value((v_view : @bridge.V, v_direction : @bridge.V) => {
    @bridge.promise(() => {
      let v_pdf : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_number : Ref[@bridge.V] = Ref(@bridge.missing)
      v_pdf.val = @bridge.get(v_view, "pdf")
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_pdf.val)), () => {
              @bridge.get(v_view, "request")
            }),
            () => @bridge.get(v_view, "turning"),
          ),
        ) {
        return @bridge.missing
      }
      v_number.val = @bridge.add(@bridge.get(v_pdf.val, "number"), v_direction)
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(@bridge.compare(v_number.val, @bridge.value(1), "<")),
            () => {
              @bridge.value(
                @bridge.compare(
                  v_number.val,
                  @bridge.get(@bridge.get(v_pdf.val, "document"), "numPages"),
                  ">",
                ),
              )
            },
          ),
        ) {
        return @bridge.missing
      }
      @bridge.put(v_view, "turning", @bridge.value(true)) |> ignore
      {
        defer @bridge.put(v_view, "turning", @bridge.value(false)) |> ignore
        match
          @bridge.attempt_async(() => {
            let v_canvas : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_render_page.val, [
                v_view,
                @bridge.get(v_pdf.val, "document"),
                v_number.val,
              ]),
            )
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.checked_invoke(v_is_current.val, [v_view]),
                  () => v_canvas,
                ),
              ) {
              @bridge.checked_invoke(v_show_page.val, [
                v_view,
                v_canvas,
                v_number.val,
              ])
              |> ignore
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) =>
            if @bridge.truth(@bridge.checked_invoke(v_is_current.val, [v_view])) {
              @bridge.checked_invoke(v_set_status.val, [
                v_view,
                @bridge.checked_invoke(v_label.val, [
                  @bridge.value("preview_failed"),
                ]),
                @bridge.value(true),
              ])
              |> ignore
            }
        }
      }
      @bridge.missing
    })
  })
  v_restore_moon_stem_preview.val = @bridge.value((v_surface : @bridge.V) => {
    @bridge.promise(() => {
      let v_panel : @bridge.V = @bridge.checked_call(
        v_surface,
        "querySelector",
        [@bridge.value("[data-testid=\"moonstem-preview\"]")],
      )
      let group_6831 : @bridge.V = @bridge.get(v_surface, "dataset")
      let v_workspace : @bridge.V = @bridge.get(group_6831, "workspaceId")
      let v_path : @bridge.V = @bridge.get(group_6831, "sourcePath")
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(!@bridge.truth(@bridge.get(v_panel, "hidden"))),
              () => @bridge.value(!@bridge.truth(v_workspace)),
            ),
            () => @bridge.value(!@bridge.truth(v_path)),
          ),
        ) {
        return @bridge.missing
      }
      match
        @bridge.attempt_async(() => {
          let v_response : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(@bridge.global("fetch"), [
              @bridge.value(
                "/api/workspaces/" +
                @bridge.text(
                  @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
                    v_workspace,
                  ]),
                ) +
                "/latex/preview?path=" +
                @bridge.text(
                  @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
                    v_path,
                  ]),
                ) +
                "",
              ),
            ]),
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_response, "status"),
                            @bridge.value(200),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.checked_method_if(
                                @bridge.checked_call(
                                  @bridge.get(v_response, "headers"),
                                  "get",
                                  [@bridge.value("content-type")],
                                ),
                                "startsWith",
                                [@bridge.value("application/pdf")],
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_panel, "isConnected")),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_panel, "hidden")),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.get(v_surface, "dataset"),
                          "workspaceId",
                        ),
                        v_workspace,
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.get(v_surface, "dataset"),
                        "sourcePath",
                      ),
                      v_path,
                    ),
                  )
                },
              ),
            ) {
            return Some(@bridge.missing)
          }
          @bridge.resolve(
            @bridge.checked_invoke(v_build_moon_stem_preview.val, [
              v_surface, v_response,
            ]),
          )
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
  v_build_moon_stem_preview.val = @bridge.value((
    v_surface : @bridge.V,
    v_restored : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_request : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_panel : @bridge.V = @bridge.checked_call(
        v_surface,
        "querySelector",
        [@bridge.value("[data-testid=\"moonstem-preview\"]")],
      )
      let group_7597 : @bridge.V = @bridge.get(v_surface, "dataset")
      let v_workspace : @bridge.V = @bridge.get(group_7597, "workspaceId")
      let v_path : @bridge.V = @bridge.get(group_7597, "sourcePath")
      let v_source_dirty : @bridge.V = @bridge.get(group_7597, "sourceDirty")
      let v_source_runtime_dirty : @bridge.V = @bridge.get(
        group_7597, "sourceRuntimeDirty",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_panel)), () => {
                  @bridge.value(!@bridge.truth(v_workspace))
                }),
                () => @bridge.value(!@bridge.truth(v_path)),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(v_source_dirty, @bridge.value("true")),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(v_source_runtime_dirty, @bridge.value("true")),
              )
            },
          ),
        ) {
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.and_then(v_current.val, () => {
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_invoke(v_is_current.val, [v_current.val]),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(@bridge.get(v_current.val, "panel"), v_panel),
                )
              },
            )
          }),
        ) {
        @bridge.checked_invoke(v_dispose.val, [v_current.val]) |> ignore
      }
      let v_view : @bridge.V = {
        v_current.val = @bridge.or_else(v_current.val, () => {
          @bridge.checked_invoke(v_init_preview.val, [
            v_surface, v_panel, v_workspace, v_path,
          ])
        })
        v_current.val
      }
      if @bridge.truth(@bridge.get(v_view, "turning")) {
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.and_then(@bridge.get(v_view, "request"), () => {
            @bridge.value(!@bridge.truth(@bridge.get(v_view, "restoring")))
          }),
        ) {
        return @bridge.missing
      }
      if @bridge.truth(@bridge.get(v_view, "restoring")) {
        @bridge.checked_invoke(v_dispose.val, [v_view]) |> ignore
        return @bridge.checked_invoke(v_build_moon_stem_preview.val, [v_surface])
      }
      @bridge.put(
        v_view,
        "restoring",
        @bridge.checked_invoke(@bridge.global("Boolean"), [v_restored]),
      )
      |> ignore
      v_request.val = @bridge.checked_construct(
        @bridge.global("AbortController"),
        [],
      )
      @bridge.put(v_view, "request", v_request.val) |> ignore
      @bridge.checked_call(@bridge.get(v_view, "page"), "setAttribute", [
        @bridge.value("aria-busy"),
        @bridge.value("true"),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_view, "diagnostics"),
        "hidden",
        @bridge.value(true),
      )
      |> ignore
      @bridge.checked_invoke(v_set_status.val, [
        v_view,
        @bridge.checked_invoke(v_label.val, [
          if @bridge.truth(v_restored) {
            @bridge.value("retained")
          } else {
            @bridge.value("building")
          },
        ]),
      ])
      |> ignore
      let mut v_loading_task : @bridge.V = @bridge.missing
      let mut v_blob : @bridge.V = @bridge.missing
      let v_filename : @bridge.V = @bridge.checked_call(
        @bridge.checked_call(
          @bridge.checked_call(v_path, "split", [@bridge.value("/")]),
          "at",
          [@bridge.value(-@bridge.number(@bridge.value(1)))],
        ),
        "replace",
        [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("\\.tex$"),
            @bridge.value("i"),
          ]),
          @bridge.value(".pdf"),
        ],
      )
      {
        defer {
          ({
            @bridge.checked_method_if(
              @bridge.checked_method_if(v_loading_task, "destroy", []),
              "catch",
              [@bridge.value(() => @bridge.missing)],
            )
            |> ignore
            @bridge.missing
          })
          |> ignore
          @bridge.put(v_view, "loading", @bridge.null_value) |> ignore
          if @bridge.truth(@bridge.checked_invoke(v_is_current.val, [v_view])) {
            @bridge.put(v_view, "request", @bridge.null_value) |> ignore
            @bridge.put(v_view, "restoring", @bridge.value(false)) |> ignore
            @bridge.checked_call(
              @bridge.get(v_view, "page"),
              "removeAttribute",
              [@bridge.value("aria-busy")],
            )
            |> ignore
          }
        }
        match
          @bridge.attempt_async(() => {
            let v_number : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_url : @bridge.V = @bridge.value(
              "/api/workspaces/" +
              @bridge.text(
                @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
                  v_workspace,
                ]),
              ) +
              "/latex/build?path=" +
              @bridge.text(
                @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
                  v_path,
                ]),
              ) +
              "",
            )
            let v_response : @bridge.V = {
              let check_0 = v_restored
              if @bridge.truth(check_0) {
                check_0
              } else {
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.global("fetch"), [
                    v_url,
                    @bridge.object([
                      ("method", @bridge.value("POST")),
                      ("signal", @bridge.get(v_request.val, "signal")),
                    ]),
                  ]),
                )
              }
            }
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_invoke(v_is_current.val, [v_view]),
                  ),
                ),
              ) {
              return Some(@bridge.missing)
            }
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_method_if(
                          @bridge.checked_call(
                            @bridge.get(v_response, "headers"),
                            "get",
                            [@bridge.value("content-type")],
                          ),
                          "startsWith",
                          [@bridge.value("application/pdf")],
                        ),
                      ),
                    )
                  },
                ),
              ) {
              @bridge.checked_invoke(v_show_failure.val, [
                v_view,
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_response, "json", []),
                    "catch",
                    [@bridge.value(() => @bridge.null_value)],
                  ),
                ),
              ])
              |> ignore
              return Some(@bridge.missing)
            }
            ({
              v_blob = @bridge.resolve(
                @bridge.checked_call(v_response, "blob", []),
              )
              v_blob
            })
            |> ignore
            let group_8917 : @bridge.V = @bridge.resolve(
              @bridge.invoke(@bridge.get(bindings, "load:./moonstem-pdf.js"), []),
            )
            let v_load_pdf : @bridge.V = @bridge.get(group_8917, "loadPdf")
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_invoke(v_is_current.val, [v_view]),
                  ),
                ),
              ) {
              return Some(@bridge.missing)
            }
            ({
              v_loading_task = @bridge.checked_invoke(v_load_pdf, [
                @bridge.checked_construct(@bridge.global("Uint8Array"), [
                  @bridge.resolve(
                    @bridge.checked_call(v_blob, "arrayBuffer", []),
                  ),
                ]),
              ])
              v_loading_task
            })
            |> ignore
            @bridge.put(v_view, "loading", v_loading_task) |> ignore
            let v_pdf : @bridge.V = @bridge.resolve(
              @bridge.get(v_loading_task, "promise"),
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_invoke(v_is_current.val, [v_view]),
                  ),
                ),
              ) {
              return Some(@bridge.missing)
            }
            v_number.val = @bridge.checked_call(@bridge.global("Math"), "min", [
              @bridge.or_else(
                @bridge.get(@bridge.get(v_view, "pdf"), "number"),
                () => @bridge.value(1),
              ),
              @bridge.get(v_pdf, "numPages"),
            ])
            let v_canvas : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_render_page.val, [
                v_view,
                v_pdf,
                v_number.val,
              ]),
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_invoke(v_is_current.val, [v_view]),
                    ),
                  ),
                  () => @bridge.value(!@bridge.truth(v_canvas)),
                ),
              ) {
              return Some(@bridge.missing)
            }
            let v_previous : @bridge.V = @bridge.get(v_view, "pdf")
            let v_status : @bridge.V = if @bridge.truth(v_restored) {
              @bridge.checked_invoke(v_label.val, [@bridge.value("retained")])
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.checked_call(
                      @bridge.get(v_response, "headers"),
                      "get",
                      [@bridge.value("x-moondesk-retained")],
                    ),
                    @bridge.value("false"),
                  ),
                ),
              ) {
              @bridge.checked_invoke(v_label.val, [@bridge.value("transient")])
            } else {
              @bridge.value("")
            }
            @bridge.put(
              v_view,
              "pdf",
              @bridge.object([
                ("task", v_loading_task),
                ("document", v_pdf),
                (
                  "url",
                  @bridge.checked_call(
                    @bridge.global("URL"),
                    "createObjectURL",
                    [v_blob],
                  ),
                ),
                ("status", v_status),
              ]),
            )
            |> ignore
            ({
              v_loading_task = @bridge.null_value
              v_loading_task
            })
            |> ignore
            if @bridge.truth(v_previous) {
              ({
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.get(v_previous, "task"),
                    "destroy",
                    [],
                  ),
                  "catch",
                  [@bridge.value(() => @bridge.missing)],
                )
                |> ignore
                @bridge.missing
              })
              |> ignore
              @bridge.checked_call(@bridge.global("URL"), "revokeObjectURL", [
                @bridge.get(v_previous, "url"),
              ])
              |> ignore
            }
            @bridge.put(
              @bridge.get(v_view, "download"),
              "href",
              @bridge.get(@bridge.get(v_view, "pdf"), "url"),
            )
            |> ignore
            @bridge.put(@bridge.get(v_view, "download"), "download", v_filename)
            |> ignore
            @bridge.checked_invoke(v_show_page.val, [
              v_view,
              v_canvas,
              v_number.val,
            ])
            |> ignore
            @bridge.put(
              @bridge.get(v_view, "toolbar"),
              "hidden",
              @bridge.value(false),
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_view, "page"),
              "hidden",
              @bridge.value(false),
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => {
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_invoke(v_is_current.val, [v_view]),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            if @bridge.truth(@bridge.value(!@bridge.truth(v_blob))) {
              @bridge.checked_invoke(v_set_status.val, [
                v_view,
                @bridge.checked_invoke(v_label.val, [
                  @bridge.value("build_unavailable"),
                ]),
                @bridge.value(true),
              ])
              |> ignore
              return @bridge.missing
            }
            @bridge.checked_invoke(v_set_status.val, [
              v_view,
              @bridge.checked_call(
                @bridge.checked_call(
                  @bridge.list([
                    @bridge.checked_invoke(v_label.val, [
                      @bridge.value("preview_failed"),
                    ]),
                    @bridge.and_then(@bridge.get(v_view, "pdf"), () => {
                      @bridge.checked_invoke(v_label.val, [
                        @bridge.value("previous_pdf"),
                      ])
                    }),
                  ]),
                  "filter",
                  [@bridge.global("Boolean")],
                ),
                "join",
                [@bridge.value(" ")],
              ),
              @bridge.value(true),
            ])
            |> ignore
            let v_download : @bridge.V = @bridge.checked_invoke(v_element.val, [
              @bridge.value("a"),
              @bridge.value(""),
              @bridge.checked_invoke(v_label.val, [@bridge.value("download")]),
            ])
            @bridge.put(
              v_view,
              "failedUrl",
              @bridge.checked_call(@bridge.global("URL"), "createObjectURL", [
                v_blob,
              ]),
            )
            |> ignore
            @bridge.put(v_download, "href", @bridge.get(v_view, "failedUrl"))
            |> ignore
            @bridge.put(v_download, "download", v_filename) |> ignore
            @bridge.checked_call(@bridge.get(v_view, "status"), "append", [
              @bridge.value(" "),
              v_download,
            ])
            |> ignore
          }
        }
      }
      @bridge.missing
    })
  })
  v_current.val = @bridge.missing
  @bridge.object([
    ("latexErrorLocations", v_latex_error_locations.val),
    ("restoreMoonStemPreview", v_restore_moon_stem_preview.val),
    ("buildMoonStemPreview", v_build_moon_stem_preview.val),
  ])
}
