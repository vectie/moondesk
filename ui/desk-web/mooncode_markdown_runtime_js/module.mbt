///|
/// ui/rabbita-desk/mooncode-markdown-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_installed : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rendered_sources : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_preview_timers : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_outlines : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_markdown_style : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_book_reference : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_safe_link : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_local_book_route : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_append_inline : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_copy_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_code_block : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_is_table_divider : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_table_row : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_starts_block : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_blocks : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_heading_i_ds : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_markdown_line_offset : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reveal_editor_heading : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_navigate_heading : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_document_outline : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_active_section : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_link_report_numbers : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_readers : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_resume_reading : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_source : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_pending : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_moon_code_markdown_runtime : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  // The workspace file API remains responsible for realpath confinement.
  v_book_reference.val = @bridge.value((
    v_value : @bridge.V,
    v_context : @bridge.V,
  ) => {
    let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_context, "workspace"))),
          () => @bridge.value(!@bridge.truth(@bridge.get(v_context, "path"))),
        ),
      ) {
      return @bridge.value("")
    }
    let v_href : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(v_value, () => @bridge.value("")),
      ]),
      "trim",
      [],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_href)), () => {
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("^[a-z][a-z0-9+.-]*:"),
                    @bridge.value("i"),
                  ]),
                  "test",
                  [v_href],
                )
              }),
              () => @bridge.call(v_href, "startsWith", [@bridge.value("/")]),
            ),
            () => @bridge.call(v_href, "startsWith", [@bridge.value("#")]),
          ),
          () => @bridge.call(v_href, "includes", [@bridge.value("\\")]),
        ),
      ) {
      return @bridge.value("")
    }
    let group_3032 : @bridge.V = @bridge.call(v_href, "split", [
      @bridge.value("#"),
      @bridge.value(2),
    ])
    let v_filename : @bridge.V = @bridge.get(group_3032, "0")
    let v_fragment : @bridge.V = @bridge.defaulted(
      @bridge.get(group_3032, "1"),
      () => @bridge.value(""),
    )
    let mut v_decoded : @bridge.V = @bridge.missing
    match
      @bridge.attempt(() => {
        ({
          v_decoded = @bridge.invoke(@bridge.global("decodeURIComponent"), [
            v_filename,
          ])
          v_decoded
        })
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.value("")
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.call(v_decoded, "includes", [@bridge.value("?")]),
            () => {
              @bridge.call(v_decoded, "includes", [@bridge.value("\u{0000}")])
            },
          ),
          () => @bridge.call(v_decoded, "includes", [@bridge.value("\\")]),
        ),
      ) {
      return @bridge.value("")
    }
    let v_parts : @bridge.V = @bridge.call(
      @bridge.call(@bridge.get(v_context, "path"), "split", [@bridge.value("/")]),
      "slice",
      [@bridge.value(0), @bridge.value(-@bridge.number(@bridge.value(1)))],
    )
    for
      item_3308 in @bridge.entries(
        @bridge.call(v_decoded, "split", [@bridge.value("/")]),
      ) {
      let v_part : @bridge.V = item_3308
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_part)), () => {
            @bridge.value(@bridge.equal(v_part, @bridge.value(".")))
          }),
        ) {
        continue
      }
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_part, @bridge.value(".."))),
        ) {
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_parts, "length"))),
          ) {
          return @bridge.value("")
        }
        @bridge.call(v_parts, "pop", []) |> ignore
      } else {
        @bridge.call(v_parts, "push", [v_part]) |> ignore
      }
    }
    v_path.val = @bridge.call(v_parts, "join", [@bridge.value("/")])
    let v_query : @bridge.V = @bridge.construct(
      @bridge.global("URLSearchParams"),
      [
        @bridge.object([
          ("workspace", @bridge.get(v_context, "workspace")),
          ("path", v_path.val),
        ]),
      ],
    )
    if @bridge.truth(
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("\\.(?:png|jpe?g|gif|webp|svg)$"),
            @bridge.value("i"),
          ]),
          "test",
          [v_path.val],
        ),
      ) {
      return @bridge.value(
        "/api/workspaces/" +
        @bridge.text(
          @bridge.invoke(@bridge.global("encodeURIComponent"), [
            @bridge.get(v_context, "workspace"),
          ]),
        ) +
        "/raw?path=" +
        @bridge.text(
          @bridge.invoke(@bridge.global("encodeURIComponent"), [v_path.val]),
        ) +
        "",
      )
    }
    @bridge.call(v_query, "set", [
      @bridge.value("activity"),
      if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("\\.(?:pptd|page|json|ya?ml|txt)$"),
              @bridge.value("i"),
            ]),
            "test",
            [v_path.val],
          ),
        ) {
        @bridge.value("code")
      } else {
        @bridge.value("wiki")
      },
    ])
    |> ignore
    return @bridge.value(
      "/?" +
      @bridge.text(v_query) +
      "" +
      @bridge.text(
        if @bridge.truth(v_fragment) {
          @bridge.add(
            @bridge.value("#"),
            @bridge.invoke(@bridge.global("encodeURIComponent"), [v_fragment]),
          )
        } else {
          @bridge.value("")
        },
      ) +
      "",
    )
  })
  v_safe_link.val = @bridge.value((v_value : @bridge.V, v_context : @bridge.V) => {
    let v_href : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(v_value, () => @bridge.value("")),
      ]),
      "trim",
      [],
    )
    let v_reference : @bridge.V = @bridge.invoke(v_book_reference.val, [
      v_href, v_context,
    ])
    if @bridge.truth(v_reference) {
      return v_reference
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(@bridge.get(v_context, "workspace"), () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("^[a-z][a-z0-9+.-]*:"),
                      @bridge.value("i"),
                    ]),
                    "test",
                    [v_href],
                  ),
                ),
              )
            }),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_href, "startsWith", [@bridge.value("/")]),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_href, "startsWith", [@bridge.value("#")]),
              ),
            )
          },
        ),
      ) {
      return @bridge.value("")
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.call(v_href, "startsWith", [@bridge.value("/")]),
              () => @bridge.call(v_href, "startsWith", [@bridge.value("#")]),
            ),
            () => @bridge.call(v_href, "startsWith", [@bridge.value("./")]),
          ),
          () => @bridge.call(v_href, "startsWith", [@bridge.value("../")]),
        ),
      ) {
      return v_href
    }
    match
      @bridge.attempt(() => {
        let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
          v_href,
        ])
        return Some(
          if @bridge.truth(
              @bridge.call(
                @bridge.list([
                  @bridge.value("http:"),
                  @bridge.value("https:"),
                  @bridge.value("mailto:"),
                ]),
                "includes",
                [@bridge.get(v_url, "protocol")],
              ),
            ) {
            v_href
          } else {
            @bridge.value("")
          },
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.value("")
    }
    @bridge.missing
  })
  v_local_book_route.val = @bridge.value((
    v_href : @bridge.V,
    v_context : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_href, "startsWith", [@bridge.value("/?")]),
            ),
          ),
          () => {
            @bridge.value(!@bridge.truth(@bridge.get(v_context, "workspace")))
          },
        ),
      ) {
      return @bridge.value(false)
    }
    let v_query : @bridge.V = @bridge.get(
      @bridge.construct(@bridge.global("URL"), [
        v_href,
        @bridge.value("http://book.local"),
      ]),
      "searchParams",
    )
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.value(
          @bridge.equal(
            @bridge.call(v_query, "get", [@bridge.value("workspace")]),
            @bridge.get(v_context, "workspace"),
          ),
        ),
        () => {
          @bridge.call(
            @bridge.list([@bridge.value("wiki"), @bridge.value("code")]),
            "includes",
            [@bridge.call(v_query, "get", [@bridge.value("activity")])],
          )
        },
      ),
      () => {
        @bridge.value(
          !@bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_query, "get", [@bridge.value("path")]),
              ),
            ),
          ),
        )
      },
    )
  })
  v_append_inline.val = @bridge.value((
    v_parent : @bridge.V,
    v_source : @bridge.V,
    v_context : @bridge.V,
  ) => {
    let mut v_text : @bridge.V = @bridge.invoke(@bridge.global("String"), [
      @bridge.alternative(v_source, () => @bridge.value("")),
    ])
    let v_token : @bridge.V = @bridge.construct(@bridge.global("RegExp"), [
      @bridge.value(
        "(`[^`\\n]+`|\\*\\*[^*\\n]+\\*\\*|\\*[^*\\n]+\\*|~~[^~\\n]+~~|!?\\[[^\\]\\n]*\\]\\([^\\s)]+\\)|https?:\\/\\/[^\\s<]+)",
      ),
      @bridge.value(""),
    ])
    while @bridge.truth(v_text) {
      let v_match : @bridge.V = @bridge.call(v_token, "exec", [v_text])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_match))) {
        @bridge.call(v_parent, "append", [
          @bridge.call(@bridge.global("document"), "createTextNode", [v_text]),
        ])
        |> ignore
        break
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_match, "index"),
              @bridge.value(0),
              ">",
            ),
          ),
        ) {
        @bridge.call(v_parent, "append", [
          @bridge.call(@bridge.global("document"), "createTextNode", [
            @bridge.call(v_text, "slice", [
              @bridge.value(0),
              @bridge.get(v_match, "index"),
            ]),
          ]),
        ])
        |> ignore
      }
      let v_value : @bridge.V = @bridge.get(
        v_match,
        @bridge.text(@bridge.value(0)),
      )
      if @bridge.truth(
          @bridge.call(v_value, "startsWith", [@bridge.value("`")]),
        ) {
        let v_code : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("code")],
        )
        @bridge.put(v_code, "className", @bridge.value("mooncode-inline-code"))
        |> ignore
        @bridge.put(
          v_code,
          "textContent",
          @bridge.call(v_value, "slice", [
            @bridge.value(1),
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ]),
        )
        |> ignore
        @bridge.call(v_parent, "append", [v_code]) |> ignore
      } else if @bridge.truth(
          @bridge.call(v_value, "startsWith", [@bridge.value("**")]),
        ) {
        let v_strong : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("strong")],
        )
        @bridge.invoke(v_append_inline.val, [
          v_strong,
          @bridge.call(v_value, "slice", [
            @bridge.value(2),
            @bridge.value(-@bridge.number(@bridge.value(2))),
          ]),
          v_context,
        ])
        |> ignore
        @bridge.call(v_parent, "append", [v_strong]) |> ignore
      } else if @bridge.truth(
          @bridge.call(v_value, "startsWith", [@bridge.value("*")]),
        ) {
        let v_em : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("em")],
        )
        @bridge.invoke(v_append_inline.val, [
          v_em,
          @bridge.call(v_value, "slice", [
            @bridge.value(1),
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ]),
          v_context,
        ])
        |> ignore
        @bridge.call(v_parent, "append", [v_em]) |> ignore
      } else if @bridge.truth(
          @bridge.call(v_value, "startsWith", [@bridge.value("~~")]),
        ) {
        let v_deleted : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("del")],
        )
        @bridge.invoke(v_append_inline.val, [
          v_deleted,
          @bridge.call(v_value, "slice", [
            @bridge.value(2),
            @bridge.value(-@bridge.number(@bridge.value(2))),
          ]),
          v_context,
        ])
        |> ignore
        @bridge.call(v_parent, "append", [v_deleted]) |> ignore
      } else if @bridge.truth(
          @bridge.call(v_value, "startsWith", [@bridge.value("![")]),
        ) {
        let v_parts : @bridge.V = @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^!\\[([^\\]]*)\\]\\(([^)]+)\\)$"),
            @bridge.value(""),
          ]),
          "exec",
          [v_value],
        )
        let v_href : @bridge.V = @bridge.invoke(v_book_reference.val, [
          @bridge.get(v_parts, @bridge.text(@bridge.value(2))),
          v_context,
        ])
        if @bridge.truth(
            @bridge.call(v_href, "startsWith", [
              @bridge.value("/api/workspaces/"),
            ]),
          ) {
          let v_image : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("img")],
          )
          @bridge.put(v_image, "src", v_href) |> ignore
          @bridge.put(
            v_image,
            "alt",
            @bridge.get(v_parts, @bridge.text(@bridge.value(1))),
          )
          |> ignore
          @bridge.put(v_image, "decoding", @bridge.value("async")) |> ignore
          @bridge.call(v_parent, "append", [v_image]) |> ignore
        } else {
          @bridge.call(v_parent, "append", [
            @bridge.call(@bridge.global("document"), "createTextNode", [
              @bridge.alternative(
                @bridge.get(v_parts, @bridge.text(@bridge.value(1))),
                () => v_value,
              ),
            ]),
          ])
          |> ignore
        }
      } else if @bridge.truth(
          @bridge.call(v_value, "startsWith", [@bridge.value("[")]),
        ) {
        let v_parts : @bridge.V = @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^\\[([^\\]]*)\\]\\(([^)]+)\\)$"),
            @bridge.value(""),
          ]),
          "exec",
          [v_value],
        )
        let v_href : @bridge.V = @bridge.invoke(v_safe_link.val, [
          @bridge.get(v_parts, @bridge.text(@bridge.value(2))),
          v_context,
        ])
        if @bridge.truth(v_href) {
          let v_link : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("a")],
          )
          @bridge.put(v_link, "href", v_href) |> ignore
          @bridge.put(
            v_link,
            "target",
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.call(v_href, "startsWith", [@bridge.value("#")]),
                    () => {
                      @bridge.invoke(v_book_reference.val, [
                        @bridge.get(v_parts, @bridge.text(@bridge.value(2))),
                        v_context,
                      ])
                    },
                  ),
                  () => {
                    @bridge.invoke(v_local_book_route.val, [v_href, v_context])
                  },
                ),
              ) {
              @bridge.value("_self")
            } else {
              @bridge.value("_blank")
            },
          )
          |> ignore
          @bridge.put(v_link, "rel", @bridge.value("noopener noreferrer"))
          |> ignore
          @bridge.invoke(v_append_inline.val, [
            v_link,
            @bridge.get(v_parts, @bridge.text(@bridge.value(1))),
            v_context,
          ])
          |> ignore
          @bridge.call(v_parent, "append", [v_link]) |> ignore
        } else {
          @bridge.call(v_parent, "append", [
            @bridge.call(@bridge.global("document"), "createTextNode", [
              @bridge.alternative(
                @bridge.get(v_parts, @bridge.text(@bridge.value(1))),
                () => v_value,
              ),
            ]),
          ])
          |> ignore
        }
      } else {
        let v_link : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("a")],
        )
        @bridge.put(v_link, "href", v_value) |> ignore
        @bridge.put(v_link, "target", @bridge.value("_blank")) |> ignore
        @bridge.put(v_link, "rel", @bridge.value("noopener noreferrer"))
        |> ignore
        @bridge.put(v_link, "textContent", v_value) |> ignore
        @bridge.call(v_parent, "append", [v_link]) |> ignore
      }
      ({
        v_text = @bridge.call(v_text, "slice", [
          @bridge.add(
            @bridge.get(v_match, "index"),
            @bridge.get(v_value, "length"),
          ),
        ])
        v_text
      })
      |> ignore
    }
    @bridge.missing
  })
  v_copy_text.val = @bridge.value((v_value : @bridge.V, v_button : @bridge.V) => {
    let v_copied : @bridge.V = @bridge.value(() => {
      mooncode_copy_code_label(v_button, true)
      @bridge.invoke(@bridge.global("setTimeout"), [
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(@bridge.get(v_button, "isConnected")),
              ),
            ) {
            return @bridge.missing
          }
          mooncode_copy_code_label(v_button, false)
          @bridge.missing
        }),
        @bridge.value(1600),
      ])
      |> ignore
      @bridge.missing
    })
    if @bridge.truth(
        @bridge.get(
          @bridge.get(@bridge.global("navigator"), "clipboard"),
          "writeText",
        ),
      ) {
      ({
        @bridge.call(
          @bridge.call(
            @bridge.call(
              @bridge.get(@bridge.global("navigator"), "clipboard"),
              "writeText",
              [v_value],
            ),
            "then",
            [v_copied],
          ),
          "catch",
          [@bridge.value(() => @bridge.missing)],
        )
        |> ignore
        @bridge.missing
      })
      |> ignore
      return @bridge.missing
    }
    let v_field : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("textarea")],
    )
    @bridge.put(v_field, "value", v_value) |> ignore
    @bridge.put(
      @bridge.get(v_field, "style"),
      "position",
      @bridge.value("fixed"),
    )
    |> ignore
    @bridge.put(@bridge.get(v_field, "style"), "opacity", @bridge.value("0"))
    |> ignore
    @bridge.call(@bridge.get(@bridge.global("document"), "body"), "append", [
      v_field,
    ])
    |> ignore
    @bridge.call(v_field, "select", []) |> ignore
    if @bridge.truth(
        @bridge.call(@bridge.global("document"), "execCommand", [
          @bridge.value("copy"),
        ]),
      ) {
      @bridge.invoke(v_copied, []) |> ignore
    }
    @bridge.call(v_field, "remove", []) |> ignore
    @bridge.missing
  })
  v_code_block.val = @bridge.value((
    v_language : @bridge.V,
    v_content : @bridge.V,
  ) => {
    let v_wrapper : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.put(v_wrapper, "className", @bridge.value("mooncode-code-block"))
    |> ignore
    @bridge.put(
      @bridge.get(v_wrapper, "dataset"),
      "testid",
      @bridge.value("mooncode-code-block"),
    )
    |> ignore
    let v_toolbar : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.put(v_toolbar, "className", @bridge.value("mooncode-code-toolbar"))
    |> ignore
    let v_label : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("span")],
    )
    @bridge.put(
      v_label,
      "textContent",
      @bridge.alternative(v_language, () => @bridge.value("Code")),
    )
    |> ignore
    let v_copy : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("button")],
    )
    @bridge.put(v_copy, "type", @bridge.value("button")) |> ignore
    @bridge.put(v_copy, "className", @bridge.value("mooncode-copy-button"))
    |> ignore
    @bridge.put(
      @bridge.get(v_copy, "dataset"),
      "testid",
      @bridge.value("mooncode-copy-code"),
    )
    |> ignore
    mooncode_copy_code_label(v_copy, false)
    @bridge.call(v_copy, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => @bridge.invoke(v_copy_text.val, [v_content, v_copy])),
    ])
    |> ignore
    @bridge.call(v_toolbar, "append", [v_label, v_copy]) |> ignore
    let v_pre : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("pre")],
    )
    let v_code : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("code")],
    )
    if @bridge.truth(v_language) {
      @bridge.put(
        v_code,
        "className",
        @bridge.value("language-" + @bridge.text(v_language) + ""),
      )
      |> ignore
    }
    @bridge.put(v_code, "textContent", v_content) |> ignore
    @bridge.call(v_pre, "append", [v_code]) |> ignore
    @bridge.call(v_wrapper, "append", [v_toolbar, v_pre]) |> ignore
    return v_wrapper
  })
  v_is_table_divider.val = @bridge.value((v_line : @bridge.V) => {
    let v_cells : @bridge.V = @bridge.call(
      @bridge.call(@bridge.call(v_line, "trim", []), "replace", [
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("^\\||\\|$"),
          @bridge.value("g"),
        ]),
        @bridge.value(""),
      ]),
      "split",
      [@bridge.value("|")],
    )
    return @bridge.and_then(
      @bridge.value(
        @bridge.compare(@bridge.get(v_cells, "length"), @bridge.value(0), ">"),
      ),
      () => {
        @bridge.call(v_cells, "every", [
          @bridge.value((v_cell : @bridge.V) => {
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^\\s*:?-{3,}:?\\s*$"),
                @bridge.value(""),
              ]),
              "test",
              [v_cell],
            )
          }),
        ])
      },
    )
  })
  v_table_row.val = @bridge.value((
    v_line : @bridge.V,
    v_cell_tag : @bridge.V,
    v_context : @bridge.V,
  ) => {
    let v_row : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("tr")],
    )
    for
      item_8957 in @bridge.entries(
        @bridge.call(
          @bridge.call(@bridge.call(v_line, "trim", []), "replace", [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^\\||\\|$"),
              @bridge.value("g"),
            ]),
            @bridge.value(""),
          ]),
          "split",
          [@bridge.value("|")],
        ),
      ) {
      let v_value : @bridge.V = item_8957
      let v_cell : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [v_cell_tag],
      )
      @bridge.invoke(v_append_inline.val, [
        v_cell,
        @bridge.call(v_value, "trim", []),
        v_context,
      ])
      |> ignore
      @bridge.call(v_row, "append", [v_cell]) |> ignore
    }
    return v_row
  })
  v_starts_block.val = @bridge.value((v_lines : @bridge.V, v_index : @bridge.V) => {
    let v_line : @bridge.V = @bridge.alternative(
      @bridge.get(v_lines, @bridge.text(v_index)),
      () => @bridge.value(""),
    )
    return @bridge.alternative(
      @bridge.alternative(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  @bridge.equal(
                    @bridge.call(v_line, "trim", []),
                    @bridge.value(""),
                  ),
                ),
                () => {
                  @bridge.call(
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("^\\s*(```|~~~)"),
                      @bridge.value(""),
                    ]),
                    "test",
                    [v_line],
                  )
                },
              ),
              () => {
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("^#{1,6}\\s+"),
                    @bridge.value(""),
                  ]),
                  "test",
                  [v_line],
                )
              },
            ),
            () => {
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^\\s*>\\s?"),
                  @bridge.value(""),
                ]),
                "test",
                [v_line],
              )
            },
          ),
          () => {
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^\\s*(?:[-+*]|\\d+[.)])\\s+"),
                @bridge.value(""),
              ]),
              "test",
              [v_line],
            )
          },
        ),
        () => {
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^\\s*(?:---+|___+|\\*\\*\\*+)\\s*$"),
              @bridge.value(""),
            ]),
            "test",
            [v_line],
          )
        },
      ),
      () => {
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.compare(
                @bridge.add(v_index, @bridge.value(1)),
                @bridge.get(v_lines, "length"),
                "<",
              ),
            ),
            () => @bridge.call(v_line, "includes", [@bridge.value("|")]),
          ),
          () => {
            @bridge.invoke(v_is_table_divider.val, [
              @bridge.get(
                v_lines,
                @bridge.text(@bridge.add(v_index, @bridge.value(1))),
              ),
            ])
          },
        )
      },
    )
  })
  v_render_blocks.val = @bridge.value((
    v_source : @bridge.V,
    v_context : @bridge.V,
  ) => {
    let v_fragment : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createDocumentFragment",
      [],
    )
    let v_lines : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.invoke(@bridge.global("String"), [
          @bridge.alternative(v_source, () => @bridge.value("")),
        ]),
        "replace",
        [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("\\r\\n?"),
            @bridge.value("g"),
          ]),
          @bridge.value("\n"),
        ],
      ),
      "split",
      [@bridge.value("\n")],
    )
    let mut v_index : @bridge.V = @bridge.value(0)
    while @bridge.truth(
            @bridge.value(
              @bridge.compare(v_index, @bridge.get(v_lines, "length"), "<"),
            ),
          ) {
      let v_element : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_line : @bridge.V = @bridge.get(v_lines, @bridge.text(v_index))
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.call(v_line, "trim", []), @bridge.value("")),
          ),
        ) {
        ({
          v_index = @bridge.add(v_index, @bridge.value(1))
          v_index
        })
        |> ignore
        continue
      }
      let v_fence : @bridge.V = @bridge.call(
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("^\\s*(```|~~~)\\s*([^\\s]*)\\s*$"),
          @bridge.value(""),
        ]),
        "exec",
        [v_line],
      )
      if @bridge.truth(v_fence) {
        let v_content : @bridge.V = @bridge.list([])
        ({
          v_index = @bridge.add(v_index, @bridge.value(1))
          v_index
        })
        |> ignore
        while @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(
                      v_index,
                      @bridge.get(v_lines, "length"),
                      "<",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(
                          @bridge.construct(@bridge.global("RegExp"), [
                            @bridge.value(
                              "^\\s*" +
                              @bridge.text(
                                @bridge.get(
                                  v_fence,
                                  @bridge.text(@bridge.value(1)),
                                ),
                              ) +
                              "",
                            ),
                          ]),
                          "test",
                          [@bridge.get(v_lines, @bridge.text(v_index))],
                        ),
                      ),
                    )
                  },
                ),
              ) {
          @bridge.call(v_content, "push", [
            @bridge.get(v_lines, @bridge.text(v_index)),
          ])
          |> ignore
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(v_index, @bridge.get(v_lines, "length"), "<"),
            ),
          ) {
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
        }
        @bridge.call(v_fragment, "append", [
          @bridge.invoke(v_code_block.val, [
            @bridge.get(v_fence, @bridge.text(@bridge.value(2))),
            @bridge.call(v_content, "join", [@bridge.value("\n")]),
          ]),
        ])
        |> ignore
        continue
      }
      let v_heading : @bridge.V = @bridge.call(
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("^(#{1,6})\\s+(.+)$"),
          @bridge.value(""),
        ]),
        "exec",
        [v_line],
      )
      if @bridge.truth(v_heading) {
        let v_element : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [
            @bridge.value(
              "h" +
              @bridge.text(
                @bridge.get(
                  @bridge.get(v_heading, @bridge.text(@bridge.value(1))),
                  "length",
                ),
              ) +
              "",
            ),
          ],
        )
        @bridge.put(
          @bridge.get(v_element, "dataset"),
          "sourceLine",
          @bridge.invoke(@bridge.global("String"), [v_index]),
        )
        |> ignore
        @bridge.invoke(v_append_inline.val, [
          v_element,
          @bridge.get(v_heading, @bridge.text(@bridge.value(2))),
          v_context,
        ])
        |> ignore
        @bridge.call(v_fragment, "append", [v_element]) |> ignore
        ({
          v_index = @bridge.add(v_index, @bridge.value(1))
          v_index
        })
        |> ignore
        continue
      }
      if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^\\s*(?:---+|___+|\\*\\*\\*+)\\s*$"),
              @bridge.value(""),
            ]),
            "test",
            [v_line],
          ),
        ) {
        @bridge.call(v_fragment, "append", [
          @bridge.call(@bridge.global("document"), "createElement", [
            @bridge.value("hr"),
          ]),
        ])
        |> ignore
        ({
          v_index = @bridge.add(v_index, @bridge.value(1))
          v_index
        })
        |> ignore
        continue
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(
                  @bridge.add(v_index, @bridge.value(1)),
                  @bridge.get(v_lines, "length"),
                  "<",
                ),
              ),
              () => @bridge.call(v_line, "includes", [@bridge.value("|")]),
            ),
            () => {
              @bridge.invoke(v_is_table_divider.val, [
                @bridge.get(
                  v_lines,
                  @bridge.text(@bridge.add(v_index, @bridge.value(1))),
                ),
              ])
            },
          ),
        ) {
        let v_table : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("table")],
        )
        let v_head : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("thead")],
        )
        let v_body : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("tbody")],
        )
        @bridge.call(v_head, "append", [
          @bridge.invoke(v_table_row.val, [
            v_line,
            @bridge.value("th"),
            v_context,
          ]),
        ])
        |> ignore
        ({
          v_index = @bridge.add(v_index, @bridge.value(2))
          v_index
        })
        |> ignore
        while @bridge.truth(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.compare(
                        v_index,
                        @bridge.get(v_lines, "length"),
                        "<",
                      ),
                    ),
                    () => {
                      @bridge.call(
                        @bridge.get(v_lines, @bridge.text(v_index)),
                        "includes",
                        [@bridge.value("|")],
                      )
                    },
                  ),
                  () => {
                    @bridge.call(
                      @bridge.get(v_lines, @bridge.text(v_index)),
                      "trim",
                      [],
                    )
                  },
                ),
              ) {
          @bridge.call(v_body, "append", [
            @bridge.invoke(v_table_row.val, [
              @bridge.get(v_lines, @bridge.text(v_index)),
              @bridge.value("td"),
              v_context,
            ]),
          ])
          |> ignore
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
        }
        @bridge.call(v_table, "append", [v_head, v_body]) |> ignore
        @bridge.call(v_fragment, "append", [v_table]) |> ignore
        continue
      }
      if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^\\s*>\\s?"),
              @bridge.value(""),
            ]),
            "test",
            [v_line],
          ),
        ) {
        let v_quoted : @bridge.V = @bridge.list([])
        while @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(
                      v_index,
                      @bridge.get(v_lines, "length"),
                      "<",
                    ),
                  ),
                  () => {
                    @bridge.call(
                      @bridge.construct(@bridge.global("RegExp"), [
                        @bridge.value("^\\s*>\\s?"),
                        @bridge.value(""),
                      ]),
                      "test",
                      [@bridge.get(v_lines, @bridge.text(v_index))],
                    )
                  },
                ),
              ) {
          @bridge.call(v_quoted, "push", [
            @bridge.call(
              @bridge.get(v_lines, @bridge.text(v_index)),
              "replace",
              [
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^\\s*>\\s?"),
                  @bridge.value(""),
                ]),
                @bridge.value(""),
              ],
            ),
          ])
          |> ignore
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
        }
        let v_quote : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("blockquote")],
        )
        @bridge.call(v_quote, "append", [
          @bridge.invoke(v_render_blocks.val, [
            @bridge.call(v_quoted, "join", [@bridge.value("\n")]),
            v_context,
          ]),
        ])
        |> ignore
        @bridge.call(v_fragment, "append", [v_quote]) |> ignore
        continue
      }
      let v_list : @bridge.V = @bridge.call(
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("^\\s*((?:[-+*])|(?:\\d+[.)]))\\s+(.+)$"),
          @bridge.value(""),
        ]),
        "exec",
        [v_line],
      )
      if @bridge.truth(v_list) {
        let v_ordered : @bridge.V = @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^\\d"),
            @bridge.value(""),
          ]),
          "test",
          [@bridge.get(v_list, @bridge.text(@bridge.value(1)))],
        )
        let v_element : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [
            if @bridge.truth(v_ordered) {
              @bridge.value("ol")
            } else {
              @bridge.value("ul")
            },
          ],
        )
        while @bridge.truth(
                @bridge.value(
                  @bridge.compare(v_index, @bridge.get(v_lines, "length"), "<"),
                ),
              ) {
          let v_item : @bridge.V = @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^\\s*((?:[-+*])|(?:\\d+[.)]))\\s+(.+)$"),
              @bridge.value(""),
            ]),
            "exec",
            [@bridge.get(v_lines, @bridge.text(v_index))],
          )
          if @bridge.truth(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_item)), () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.call(
                      @bridge.construct(@bridge.global("RegExp"), [
                        @bridge.value("^\\d"),
                        @bridge.value(""),
                      ]),
                      "test",
                      [@bridge.get(v_item, @bridge.text(@bridge.value(1)))],
                    ),
                    v_ordered,
                  ),
                )
              }),
            ) {
            break
          }
          let v_row : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("li")],
          )
          let v_task : @bridge.V = @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^\\[([ xX-])\\]\\s+"),
              @bridge.value(""),
            ]),
            "exec",
            [@bridge.get(v_item, @bridge.text(@bridge.value(2)))],
          )
          if @bridge.truth(v_task) {
            let v_marker : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("span")],
            )
            @bridge.put(
              v_marker,
              "className",
              @bridge.value("mooncode-task-marker"),
            )
            |> ignore
            @bridge.put(
              v_marker,
              "textContent",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.call(
                        @bridge.get(v_task, @bridge.text(@bridge.value(1))),
                        "toLowerCase",
                        [],
                      ),
                      @bridge.value("x"),
                    ),
                  ),
                ) {
                @bridge.value("[x] ")
              } else if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_task, @bridge.text(@bridge.value(1))),
                      @bridge.value("-"),
                    ),
                  ),
                ) {
                @bridge.value("[-] ")
              } else {
                @bridge.value("[ ] ")
              },
            )
            |> ignore
            @bridge.call(v_row, "append", [v_marker]) |> ignore
            @bridge.invoke(v_append_inline.val, [
              v_row,
              @bridge.call(
                @bridge.get(v_item, @bridge.text(@bridge.value(2))),
                "slice",
                [
                  @bridge.get(
                    @bridge.get(v_task, @bridge.text(@bridge.value(0))),
                    "length",
                  ),
                ],
              ),
              v_context,
            ])
            |> ignore
          } else {
            @bridge.invoke(v_append_inline.val, [
              v_row,
              @bridge.get(v_item, @bridge.text(@bridge.value(2))),
              v_context,
            ])
            |> ignore
          }
          @bridge.call(v_element, "append", [v_row]) |> ignore
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
        }
        @bridge.call(v_fragment, "append", [v_element]) |> ignore
        continue
      }
      let v_paragraph : @bridge.V = @bridge.list([
        @bridge.call(v_line, "trim", []),
      ])
      ({
        v_index = @bridge.add(v_index, @bridge.value(1))
        v_index
      })
      |> ignore
      while @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(v_index, @bridge.get(v_lines, "length"), "<"),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_starts_block.val, [v_lines, v_index]),
                    ),
                  )
                },
              ),
            ) {
        @bridge.call(v_paragraph, "push", [
          @bridge.call(@bridge.get(v_lines, @bridge.text(v_index)), "trim", []),
        ])
        |> ignore
        ({
          v_index = @bridge.add(v_index, @bridge.value(1))
          v_index
        })
        |> ignore
      }
      v_element.val = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("p")],
      )
      @bridge.invoke(v_append_inline.val, [
        v_element.val,
        @bridge.call(v_paragraph, "join", [@bridge.value(" ")]),
        v_context,
      ])
      |> ignore
      @bridge.call(v_fragment, "append", [v_element.val]) |> ignore
    }
    return v_fragment
  })
  // or persisted outline. Duplicate titles remain individually navigable.
  v_heading_i_ds.val = @bridge.value((v_headings : @bridge.V) => {
    let v_used : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    for item_13191 in @bridge.entries(v_headings) {
      let v_heading : @bridge.V = item_13191
      let v_stem : @bridge.V = @bridge.alternative(
        @bridge.call(
          @bridge.call(
            @bridge.call(
              @bridge.call(@bridge.get(v_heading, "textContent"), "trim", []),
              "toLowerCase",
              [],
            ),
            "replace",
            [
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("\\s+"),
                @bridge.value("g"),
              ]),
              @bridge.value("-"),
            ],
          ),
          "replace",
          [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("[^\\p{L}\\p{N}_-]"),
              @bridge.value("gu"),
            ]),
            @bridge.value(""),
          ],
        ),
        () => @bridge.value("section"),
      )
      let mut v_id : @bridge.V = v_stem
      let mut v_suffix : @bridge.V = @bridge.value(1)
      while @bridge.truth(@bridge.call(v_used, "has", [v_id])) {
        ({
          v_id = @bridge.value(
            "" +
            @bridge.text(v_stem) +
            "-" +
            @bridge.text(
              {
                v_suffix = @bridge.add(v_suffix, @bridge.value(1))
                v_suffix
              },
            ) +
            "",
          )
          v_id
        })
        |> ignore
      }
      @bridge.call(v_used, "add", [v_id]) |> ignore
      @bridge.put(v_heading, "id", v_id) |> ignore
      @bridge.put(
        v_heading,
        "tabIndex",
        @bridge.value(-@bridge.number(@bridge.value(1))),
      )
      |> ignore
    }
    @bridge.missing
  })
  v_markdown_line_offset.val = @bridge.value((
    v_text : @bridge.V,
    v_line : @bridge.V,
  ) => {
    let mut v_offset : @bridge.V = @bridge.value(0)
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      while @bridge.truth(@bridge.value(@bridge.compare(v_index, v_line, "<"))) {
        let v_next : @bridge.V = @bridge.call(v_text, "indexOf", [
          @bridge.value("\n"),
          v_offset,
        ])
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_next, @bridge.value(0), "<")),
          ) {
          return @bridge.get(v_text, "length")
        }
        ({
          v_offset = @bridge.add(v_next, @bridge.value(1))
          v_offset
        })
        |> ignore
        ({
          let prior = v_index
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
          prior
        })
        |> ignore
      }
    }
    return v_offset
  })
  v_reveal_editor_heading.val = @bridge.value((
    v_editor : @bridge.V,
    v_line : @bridge.V,
  ) => {
    let v_start : @bridge.V = @bridge.invoke(v_markdown_line_offset.val, [
      @bridge.get(v_editor, "value"),
      v_line,
    ])
    let v_end : @bridge.V = @bridge.call(
      @bridge.get(v_editor, "value"),
      "indexOf",
      [@bridge.value("\n"), v_start],
    )
    @bridge.call(v_editor, "focus", [
      @bridge.object([("preventScroll", @bridge.value(true))]),
    ])
    |> ignore
    @bridge.call(v_editor, "setSelectionRange", [
      v_start,
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_end, @bridge.value(0), "<")),
        ) {
        @bridge.get(@bridge.get(v_editor, "value"), "length")
      } else {
        v_end
      },
    ])
    |> ignore
    let v_mirror : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    let v_marker : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("span")],
    )
    let v_computed : @bridge.V = @bridge.call(
      @bridge.get(@bridge.get(v_editor, "ownerDocument"), "defaultView"),
      "getComputedStyle",
      [v_editor],
    )
    for
      item_14312 in @bridge.entries(
        @bridge.list([
          @bridge.value("font"),
          @bridge.value("lineHeight"),
          @bridge.value("letterSpacing"),
          @bridge.value("padding"),
          @bridge.value("boxSizing"),
          @bridge.value("tabSize"),
        ]),
      ) {
      let v_property : @bridge.V = item_14312
      @bridge.put(
        @bridge.get(v_mirror, "style"),
        @bridge.text(v_property),
        @bridge.get(v_computed, @bridge.text(v_property)),
      )
      |> ignore
    }
    @bridge.put(
      @bridge.get(v_mirror, "style"),
      "cssText",
      @bridge.add(
        @bridge.get(@bridge.get(v_mirror, "style"), "cssText"),
        @bridge.value(
          ";position:fixed;visibility:hidden;pointer-events:none;white-space:pre-wrap;overflow-wrap:break-word;width:" +
          @bridge.text(@bridge.get(v_editor, "clientWidth")) +
          "px;",
        ),
      ),
    )
    |> ignore
    @bridge.call(v_mirror, "append", [
      @bridge.call(@bridge.global("document"), "createTextNode", [
        @bridge.call(@bridge.get(v_editor, "value"), "slice", [
          @bridge.value(0),
          v_start,
        ]),
      ]),
      v_marker,
    ])
    |> ignore
    @bridge.put(v_marker, "textContent", @bridge.value("​")) |> ignore
    @bridge.call(@bridge.get(@bridge.global("document"), "body"), "append", [
      v_mirror,
    ])
    |> ignore
    @bridge.put(
      v_editor,
      "scrollTop",
      @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(0),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_marker, "offsetTop")) -
              @bridge.number(@bridge.get(v_mirror, "offsetTop")),
            ),
          ) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_editor, "clientHeight")) /
              @bridge.number(@bridge.value(3)),
            ),
          ),
        ),
      ]),
    )
    |> ignore
    @bridge.call(v_mirror, "remove", []) |> ignore
    @bridge.missing
  })
  v_navigate_heading.val = @bridge.value((
    v_source : @bridge.V,
    v_state : @bridge.V,
    v_heading : @bridge.V,
  ) => {
    @bridge.put(
      @bridge.get(v_state, "select"),
      "value",
      @bridge.get(v_heading, "id"),
    )
    |> ignore
    let v_editor : @bridge.V = @bridge.method_if(
      @bridge.call(v_source, "closest", [
        @bridge.value(".markdown-edit-surface"),
      ]),
      "querySelector",
      [@bridge.value("textarea.markdown-editor")],
    )
    if @bridge.truth(v_editor) {
      @bridge.invoke(v_reveal_editor_heading.val, [
        v_editor,
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.get(@bridge.get(v_heading, "dataset"), "sourceLine"),
        ]),
      ])
      |> ignore
    }
    let v_reduced : @bridge.V = @bridge.get(
      @bridge.method_if(
        @bridge.get(@bridge.get(v_source, "ownerDocument"), "defaultView"),
        "matchMedia",
        [@bridge.value("(prefers-reduced-motion: reduce)")],
      ),
      "matches",
    )
    let v_distance : @bridge.V = @bridge.call(@bridge.global("Math"), "abs", [
      @bridge.get(@bridge.call(v_heading, "getBoundingClientRect", []), "top"),
    ])
    let v_viewport : @bridge.V = @bridge.alternative(
      @bridge.get(
        @bridge.get(@bridge.get(v_source, "ownerDocument"), "defaultView"),
        "innerHeight",
      ),
      () => @bridge.value(800),
    )
    @bridge.method_if(v_heading, "scrollIntoView", [
      @bridge.object([
        ("block", @bridge.value("start")),
        (
          "behavior",
          if @bridge.truth(
              @bridge.alternative(v_reduced, () => {
                @bridge.value(
                  @bridge.compare(
                    v_distance,
                    @bridge.value(
                      @bridge.number(v_viewport) *
                      @bridge.number(@bridge.value(2)),
                    ),
                    ">",
                  ),
                )
              }),
            ) {
            @bridge.value("auto")
          } else {
            @bridge.value("smooth")
          },
        ),
      ]),
    ])
    |> ignore
    if @bridge.truth(@bridge.value(!@bridge.truth(v_editor))) {
      @bridge.call(v_heading, "focus", [
        @bridge.object([("preventScroll", @bridge.value(true))]),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_install_document_outline.val = @bridge.value((
    v_source : @bridge.V,
    v_root : @bridge.V,
  ) => {
    let v_headings : @bridge.V = @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_root, "querySelectorAll", [
              @bridge.value("h1,h2,h3,h4,h5,h6"),
            ]),
          ]),
        ]),
      ),
      "filter",
      [
        @bridge.value((v_heading : @bridge.V) => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_heading, "closest", [@bridge.value("blockquote")]),
            ),
          )
        }),
      ],
    )
    @bridge.invoke(v_heading_i_ds.val, [v_headings]) |> ignore
    let v_previous : @bridge.V = @bridge.call(v_outlines.val, "get", [v_source])
    if @bridge.truth(@bridge.get(v_previous, "onClick")) {
      @bridge.call(v_root, "removeEventListener", [
        @bridge.value("click"),
        @bridge.get(v_previous, "onClick"),
      ])
      |> ignore
    }
    @bridge.call(v_outlines.val, "delete", [v_source]) |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.get(v_source, "classList"), "contains", [
                @bridge.value("book-markdown-source"),
              ]),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_headings, "length"),
                @bridge.value(2),
                "<",
              ),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    let v_nav : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("nav")],
    )
    let v_label : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("label")],
    )
    let v_select : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("select")],
    )
    @bridge.put(v_nav, "className", @bridge.value("document-sections"))
    |> ignore
    @bridge.call(v_nav, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.invoke(@bridge.get(bindings, "uiText"), [
        @bridge.value("Document sections"),
      ]),
    ])
    |> ignore
    @bridge.put(
      v_label,
      "textContent",
      @bridge.invoke(@bridge.get(bindings, "uiText"), [
        @bridge.value("Sections"),
      ]),
    )
    |> ignore
    @bridge.call(v_select, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.invoke(@bridge.get(bindings, "uiText"), [
        @bridge.value("Jump to section"),
      ]),
    ])
    |> ignore
    for item_16530 in @bridge.entries(v_headings) {
      let v_heading : @bridge.V = item_16530
      let v_option : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("option")],
      )
      @bridge.put(v_option, "value", @bridge.get(v_heading, "id")) |> ignore
      @bridge.put(
        v_option,
        "textContent",
        @bridge.add(
          @bridge.call(@bridge.value(" "), "repeat", [
            @bridge.value(
              @bridge.number(
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(
                    @bridge.get(v_heading, "tagName"),
                    @bridge.text(@bridge.value(1)),
                  ),
                ]),
              ) -
              @bridge.number(@bridge.value(1)),
            ),
          ]),
          @bridge.get(v_heading, "textContent"),
        ),
      )
      |> ignore
      @bridge.call(v_select, "append", [v_option]) |> ignore
    }
    @bridge.call(v_label, "append", [v_select]) |> ignore
    @bridge.call(v_nav, "append", [v_label]) |> ignore
    @bridge.put(
      @bridge.get(v_label, "style"),
      "cssText",
      @bridge.value(
        "display:flex;align-items:center;gap:8px;width:100%;min-width:0",
      ),
    )
    |> ignore
    let v_state : @bridge.V = @bridge.object([
      ("headings", v_headings),
      ("nav", v_nav),
      ("select", v_select),
    ])
    if @bridge.truth(
        @bridge.call(v_headings, "some", [
          @bridge.value((v_heading : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_heading, "id"),
                @bridge.get(@bridge.get(v_previous, "select"), "value"),
              ),
            )
          }),
        ]),
      ) {
      @bridge.put(
        v_select,
        "value",
        @bridge.get(@bridge.get(v_previous, "select"), "value"),
      )
      |> ignore
    }
    @bridge.call(v_select, "addEventListener", [
      @bridge.value("change"),
      @bridge.value(() => {
        let v_heading : @bridge.V = @bridge.call(v_headings, "find", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "id"),
                @bridge.get(v_select, "value"),
              ),
            )
          }),
        ])
        if @bridge.truth(v_heading) {
          @bridge.invoke(v_navigate_heading.val, [v_source, v_state, v_heading])
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_root, "prepend", [v_nav]) |> ignore
    @bridge.call(v_outlines.val, "set", [v_source, v_state]) |> ignore
    @bridge.put(
      v_state,
      "onClick",
      @bridge.value((v_event : @bridge.V) => {
        let v_anchor : @bridge.V = @bridge.method_if(
          @bridge.get(v_event, "target"),
          "closest",
          [@bridge.value("a[href^=\"#\"]")],
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_anchor))) {
          return @bridge.missing
        }
        let mut v_id : @bridge.V = @bridge.missing
        match
          @bridge.attempt(() => {
            ({
              v_id = @bridge.invoke(@bridge.global("decodeURIComponent"), [
                @bridge.call(
                  @bridge.call(v_anchor, "getAttribute", [@bridge.value("href")]),
                  "slice",
                  [@bridge.value(1)],
                ),
              ])
              v_id
            })
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => return @bridge.missing
        }
        let v_heading : @bridge.V = @bridge.call(v_headings, "find", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_item, "id"), v_id))
          }),
        ])
        if @bridge.truth(v_heading) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_navigate_heading.val, [v_source, v_state, v_heading])
          |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.call(v_root, "addEventListener", [
      @bridge.value("click"),
      @bridge.get(v_state, "onClick"),
    ])
    |> ignore
    @bridge.missing
  })
  v_sync_active_section.val = @bridge.value((v_source : @bridge.V) => {
    let v_state : @bridge.V = @bridge.call(v_outlines.val, "get", [v_source])
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_state)), () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.call(v_source, "getClientRects", []),
                "length",
              ),
            ),
          )
        }),
      ) {
      return @bridge.missing
    }
    let v_top : @bridge.V = @bridge.add(
      @bridge.get(
        @bridge.call(@bridge.get(v_state, "nav"), "getBoundingClientRect", []),
        "bottom",
      ),
      @bridge.value(12),
    )
    let mut v_low : @bridge.V = @bridge.value(0)
    let mut v_high : @bridge.V = @bridge.get(
      @bridge.get(v_state, "headings"),
      "length",
    )
    while @bridge.truth(@bridge.value(@bridge.compare(v_low, v_high, "<"))) {
      let v_middle : @bridge.V = @bridge.unsigned_shift(
        @bridge.add(v_low, v_high),
        @bridge.value(1),
      )
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.call(
                  @bridge.get(
                    @bridge.get(v_state, "headings"),
                    @bridge.text(v_middle),
                  ),
                  "getBoundingClientRect",
                  [],
                ),
                "top",
              ),
              v_top,
              "<=",
            ),
          ),
        ) {
        ({
          v_low = @bridge.add(v_middle, @bridge.value(1))
          v_low
        })
        |> ignore
      } else {
        ({
          v_high = v_middle
          v_high
        })
        |> ignore
      }
    }
    @bridge.put(
      @bridge.get(v_state, "select"),
      "value",
      @bridge.get(
        @bridge.get(
          @bridge.get(v_state, "headings"),
          @bridge.text(
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0),
              @bridge.value(
                @bridge.number(v_low) - @bridge.number(@bridge.value(1)),
              ),
            ]),
          ),
        ),
        "id",
      ),
    )
    |> ignore
    @bridge.missing
  })
  v_link_report_numbers.val = @bridge.value((
    v_root : @bridge.V,
    v_content : @bridge.V,
  ) => {
    let v_walker : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createTreeWalker",
      [v_root, @bridge.value(4)],
    )
    let v_candidates : @bridge.V = @bridge.list([])
    while @bridge.truth(
            @bridge.and_then(@bridge.call(v_walker, "nextNode", []), () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_candidates, "length"),
                  @bridge.value(128),
                  "<",
                ),
              )
            }),
          ) {
      let v_node : @bridge.V = @bridge.get(v_walker, "currentNode")
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.method_if(
                @bridge.get(v_node, "parentElement"),
                "closest",
                [@bridge.value("p,li,td")],
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.get(v_node, "parentElement"),
                      "closest",
                      [@bridge.value("code,pre,a,button")],
                    ),
                  ),
                )
              },
            ),
            () => {
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("\\d"),
                  @bridge.value(""),
                ]),
                "test",
                [@bridge.get(v_node, "data")],
              )
            },
          ),
        ) {
        @bridge.call(v_candidates, "push", [v_node]) |> ignore
      }
    }
    let mut v_cursor : @bridge.V = @bridge.value(0)
    for item_18712 in @bridge.entries(v_candidates) {
      let v_node : @bridge.V = item_18712
      let v_text : @bridge.V = @bridge.get(v_node, "data")
      let v_start : @bridge.V = @bridge.call(v_content, "indexOf", [
        v_text, v_cursor,
      ])
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_start, @bridge.value(0), ">=")),
        ) {
        ({
          v_cursor = @bridge.add(v_start, @bridge.get(v_text, "length"))
          v_cursor
        })
        |> ignore
      }
      let v_parts : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createDocumentFragment",
        [],
      )
      let mut v_last : @bridge.V = @bridge.value(0)
      for
        item_18941 in @bridge.entries(
          @bridge.call(v_text, "matchAll", [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "(?<![A-Za-z0-9._-])(?:\\d+\\.\\d+|\\d+(?:,\\d{3})+)(?![A-Za-z0-9.])",
              ),
              @bridge.value("g"),
            ]),
          ]),
        ) {
        let v_match : @bridge.V = item_18941
        let v_value : @bridge.V = @bridge.get(
          v_match,
          @bridge.text(@bridge.value(0)),
        )
        @bridge.call(v_parts, "append", [
          @bridge.call(v_text, "slice", [v_last, @bridge.get(v_match, "index")]),
        ])
        |> ignore
        let v_button : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("button")],
        )
        @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
        @bridge.put(v_button, "textContent", v_value) |> ignore
        @bridge.put(
          v_button,
          "title",
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value("Check source"),
          ]),
        )
        |> ignore
        @bridge.put(v_button, "className", @bridge.value("work-number"))
        |> ignore
        @bridge.call(v_button, "addEventListener", [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.call(v_button, "dispatchEvent", [
              @bridge.construct(@bridge.global("CustomEvent"), [
                @bridge.value("moondesk:check-number"),
                @bridge.object([
                  ("bubbles", @bridge.value(true)),
                  ("composed", @bridge.value(true)),
                  (
                    "detail",
                    @bridge.object([
                      ("number", v_value),
                      ("context", v_text),
                      ("offset", @bridge.get(v_match, "index")),
                      (
                        "at",
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.compare(v_start, @bridge.value(0), "<"),
                            ),
                          ) {
                          @bridge.value(-@bridge.number(@bridge.value(1)))
                        } else {
                          @bridge.add(v_start, @bridge.get(v_match, "index"))
                        },
                      ),
                    ]),
                  ),
                ]),
              ]),
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(v_parts, "append", [v_button]) |> ignore
        ({
          v_last = @bridge.add(
            @bridge.get(v_match, "index"),
            @bridge.get(v_value, "length"),
          )
          v_last
        })
        |> ignore
      }
      @bridge.call(v_parts, "append", [@bridge.call(v_text, "slice", [v_last])])
      |> ignore
      @bridge.call(v_node, "replaceWith", [v_parts]) |> ignore
    }
    @bridge.missing
  })
  v_resume_reading.val = @bridge.value((
    v_source : @bridge.V,
    v_root : @bridge.V,
    v_context : @bridge.V,
  ) => {
    let v_view : @bridge.V = @bridge.call(v_source, "closest", [
      @bridge.value(".work-document-preview"),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_view)), () => {
            @bridge.value(!@bridge.truth(@bridge.get(v_context, "workspace")))
          }),
          () => @bridge.value(!@bridge.truth(@bridge.get(v_context, "path"))),
        ),
      ) {
      return @bridge.missing
    }
    let v_win : @bridge.V = @bridge.get(
      @bridge.get(v_source, "ownerDocument"),
      "defaultView",
    )
    let v_overlay : @bridge.V = @bridge.call(
      @bridge.get(v_source, "ownerDocument"),
      "querySelector",
      [@bridge.value("[data-testid=\"workspace-feature-overlays\"]")],
    )
    let mut v_library : @bridge.V = @bridge.missing
    match
      @bridge.attempt(() => {
        ({
          v_library = @bridge.get(
            @bridge.call(@bridge.global("JSON"), "parse", [
              @bridge.alternative(
                @bridge.get(@bridge.get(v_overlay, "dataset"), "state"),
                () => @bridge.value("{}"),
              ),
            ]),
            "library_scope",
          )
          v_library
        })
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    let v_key : @bridge.V = @bridge.add(
      @bridge.value("moondesk.reading:"),
      @bridge.call(@bridge.global("JSON"), "stringify", [
        @bridge.list([
          v_library,
          @bridge.get(v_context, "workspace"),
          @bridge.get(v_context, "path"),
        ]),
      ]),
    )
    let v_previous : @bridge.V = @bridge.call(v_readers.val, "get", [v_view])
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(@bridge.get(v_previous, "key"), v_key)),
          () => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_previous, "source"), v_source),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    @bridge.method_if(v_previous, "detach", []) |> ignore
    let mut v_saved : @bridge.V = @bridge.missing
    match
      @bridge.attempt(() => {
        ({
          v_saved = @bridge.call(@bridge.global("JSON"), "parse", [
            @bridge.call(@bridge.get(v_win, "localStorage"), "getItem", [v_key]),
          ])
          v_saved
        })
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    let v_frame : @bridge.V = @bridge.alternative(
      @bridge.method_if(@bridge.get(v_win, "requestAnimationFrame"), "bind", [
        v_win,
      ]),
      () => {
        @bridge.value((v_callback : @bridge.V) => {
          @bridge.call(v_win, "setTimeout", [v_callback, @bridge.value(0)])
        })
      },
    )
    let v_offset : @bridge.V = @bridge.value((v_node : @bridge.V) => {
      @bridge.value(
        @bridge.number(
          @bridge.get(@bridge.call(v_node, "getBoundingClientRect", []), "top"),
        ) -
        @bridge.number(
          @bridge.get(@bridge.call(v_view, "getBoundingClientRect", []), "top"),
        ),
      )
    })
    let mut v_scheduled : @bridge.V = @bridge.value(false)
    let v_persist : @bridge.V = @bridge.value(() => {
      if @bridge.truth(v_scheduled) {
        return @bridge.missing
      }
      ({
        v_scheduled = @bridge.value(true)
        v_scheduled
      })
      |> ignore
      @bridge.invoke(v_frame, [
        @bridge.value(() => {
          ({
            v_scheduled = @bridge.value(false)
            v_scheduled
          })
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_view, "isConnected")),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.call(v_readers.val, "get", [v_view]),
                          "key",
                        ),
                        v_key,
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_view, "clientHeight")),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          let v_heading : @bridge.V = @bridge.call(v_root, "getElementById", [
            @bridge.alternative(
              @bridge.get(
                @bridge.get(
                  @bridge.call(v_outlines.val, "get", [v_source]),
                  "select",
                ),
                "value",
              ),
              () => @bridge.value(""),
            ),
          ])
          let v_position : @bridge.V = @bridge.object([
            ("top", @bridge.get(v_view, "scrollTop")),
          ])
          if @bridge.truth(
              @bridge.and_then(v_heading, () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_position, "top"),
                    @bridge.value(0),
                    ">",
                  ),
                )
              }),
            ) {
            @bridge.put(v_position, "section", @bridge.get(v_heading, "id"))
            |> ignore
            @bridge.put(
              v_position,
              "offset",
              @bridge.invoke(v_offset, [v_heading]),
            )
            |> ignore
          }
          match
            @bridge.attempt(() => {
              @bridge.call(@bridge.get(v_win, "localStorage"), "setItem", [
                v_key,
                @bridge.call(@bridge.global("JSON"), "stringify", [v_position]),
              ])
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => ()
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.missing
    })
    @bridge.call(v_readers.val, "set", [
      v_view,
      @bridge.object([
        ("key", v_key),
        ("source", v_source),
        (
          "detach",
          @bridge.value(() => {
            @bridge.call(v_view, "removeEventListener", [
              @bridge.value("scroll"),
              v_persist,
            ])
          }),
        ),
      ]),
    ])
    |> ignore
    @bridge.call(v_view, "addEventListener", [
      @bridge.value("scroll"),
      v_persist,
      @bridge.object([("passive", @bridge.value(true))]),
    ])
    |> ignore
    @bridge.invoke(v_frame, [
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(@bridge.get(v_source, "isConnected")),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      @bridge.call(v_readers.val, "get", [v_view]),
                      "key",
                    ),
                    v_key,
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        let v_heading : @bridge.V = @bridge.and_then(
          @bridge.get(v_saved, "section"),
          () => {
            @bridge.call(v_root, "getElementById", [
              @bridge.get(v_saved, "section"),
            ])
          },
        )
        @bridge.put(
          v_view,
          "scrollTop",
          if @bridge.truth(
              @bridge.and_then(v_heading, () => {
                @bridge.call(@bridge.global("Number"), "isFinite", [
                  @bridge.get(v_saved, "offset"),
                ])
              }),
            ) {
            @bridge.value(
              @bridge.number(
                @bridge.add(
                  @bridge.get(v_view, "scrollTop"),
                  @bridge.invoke(v_offset, [v_heading]),
                ),
              ) -
              @bridge.number(@bridge.get(v_saved, "offset")),
            )
          } else {
            @bridge.alternative(
              @bridge.invoke(@bridge.global("Number"), [
                @bridge.get(v_saved, "top"),
              ]),
              () => @bridge.value(0),
            )
          },
        )
        |> ignore
        @bridge.invoke(v_sync_active_section.val, [v_source]) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.missing
  })
  v_render_source.val = @bridge.value((v_source : @bridge.V, arg_1 : @bridge.V) => {
    let v_immediate : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(false)
    })
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLElement"), "prototype"),
              "isPrototypeOf",
              [v_source],
            ),
          ),
        ),
      ) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.and_then(@bridge.value(!@bridge.truth(v_immediate)), () => {
          @bridge.call(v_source, "closest", [
            @bridge.value(".markdown-live-preview"),
          ])
        }),
      ) {
      @bridge.invoke(@bridge.global("clearTimeout"), [
        @bridge.call(v_preview_timers.val, "get", [v_source]),
      ])
      |> ignore
      @bridge.call(v_preview_timers.val, "set", [
        v_source,
        @bridge.invoke(@bridge.global("setTimeout"), [
          @bridge.value(() => {
            @bridge.call(v_preview_timers.val, "delete", [v_source]) |> ignore
            if @bridge.truth(@bridge.get(v_source, "isConnected")) {
              @bridge.invoke(v_render_source.val, [
                v_source,
                @bridge.value(true),
              ])
              |> ignore
            }
            @bridge.missing
          }),
          @bridge.value(150),
        ]),
      ])
      |> ignore
      return @bridge.missing
    }
    let v_content : @bridge.V = @bridge.alternative(
      @bridge.get(v_source, "textContent"),
      () => @bridge.value(""),
    )
    let v_context : @bridge.V = @bridge.object([
      (
        "workspace",
        @bridge.get(@bridge.get(v_source, "dataset"), "bookWorkspace"),
      ),
      ("path", @bridge.get(@bridge.get(v_source, "dataset"), "bookPath")),
    ])
    let v_identity : @bridge.V = @bridge.call(
      @bridge.global("JSON"),
      "stringify",
      [@bridge.list([v_content, v_context])],
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.call(v_rendered_sources.val, "get", [v_source]),
            v_identity,
          ),
        ),
      ) {
      return @bridge.missing
    }
    let v_root : @bridge.V = @bridge.alternative(
      @bridge.get(v_source, "shadowRoot"),
      () => {
        @bridge.call(v_source, "attachShadow", [
          @bridge.object([("mode", @bridge.value("open"))]),
        ])
      },
    )
    let v_style : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("style")],
    )
    @bridge.put(v_style, "textContent", v_markdown_style.val) |> ignore
    @bridge.call(v_root, "replaceChildren", [
      v_style,
      @bridge.invoke(v_render_blocks.val, [v_content, v_context]),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.call(v_source, "closest", [
              @bridge.value(".work-document-preview"),
            ]),
            () => {
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^(wiki|inbox)\\/.*\\.(md|markdown)$"),
                  @bridge.value("i"),
                ]),
                "test",
                [@bridge.get(v_context, "path")],
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_content, "length"),
                @bridge.value(524288),
                "<=",
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_link_report_numbers.val, [v_root, v_content]) |> ignore
    }
    @bridge.invoke(v_install_document_outline.val, [v_source, v_root]) |> ignore
    @bridge.invoke(v_resume_reading.val, [v_source, v_root, v_context])
    |> ignore
    @bridge.call(v_rendered_sources.val, "set", [v_source, v_identity])
    |> ignore
    @bridge.missing
  })
  v_render_pending.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_root : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.global("document")
    })
    if @bridge.truth(
        @bridge.and_then(
          @bridge.call(
            @bridge.get(@bridge.global("Element"), "prototype"),
            "isPrototypeOf",
            [v_root],
          ),
          () => {
            @bridge.call(v_root, "matches", [
              @bridge.value("[data-testid=\"mooncode-markdown-source\"]"),
            ])
          },
        ),
      ) {
      @bridge.invoke(v_render_source.val, [v_root]) |> ignore
    }
    for
      item_23327 in @bridge.entries(
        @bridge.alternative(
          @bridge.method_if(v_root, "querySelectorAll", [
            @bridge.value("[data-testid=\"mooncode-markdown-source\"]"),
          ]),
          () => @bridge.list([]),
        ),
      ) {
      let v_source : @bridge.V = item_23327
      @bridge.invoke(v_render_source.val, [v_source]) |> ignore
    }
    @bridge.missing
  })
  v_install_moon_code_markdown_runtime.val = @bridge.value(() => {
    if @bridge.truth(v_installed.val) {
      return @bridge.missing
    }
    ({
      v_installed.val = @bridge.value(true)
      v_installed.val
    })
    |> ignore
    @bridge.invoke(v_render_pending.val, []) |> ignore
    let mut v_scroll_frame : @bridge.V = @bridge.value(false)
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("scroll"),
      @bridge.value((v_event : @bridge.V) => {
        // Book section tracking does not follow the MoonCode scrollport.
        if @observers.in_transcript(@bridge.get(v_event, "target")) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.method_if(@bridge.get(v_event, "target"), "matches", [
                @bridge.value("textarea"),
              ]),
              () => v_scroll_frame,
            ),
          ) {
          return @bridge.missing
        }
        ({
          v_scroll_frame = @bridge.value(true)
          v_scroll_frame
        })
        |> ignore
        let v_schedule : @bridge.V = @bridge.alternative(
          @bridge.get(@bridge.global("globalThis"), "requestAnimationFrame"),
          () => {
            @bridge.value((v_callback : @bridge.V) => {
              @bridge.invoke(@bridge.global("setTimeout"), [
                v_callback,
                @bridge.value(16),
              ])
            })
          },
        )
        @bridge.invoke(v_schedule, [
          @bridge.value(() => {
            ({
              v_scroll_frame = @bridge.value(false)
              v_scroll_frame
            })
            |> ignore
            for
              item_23873 in @bridge.entries(
                @bridge.call(@bridge.global("document"), "querySelectorAll", [
                  @bridge.value(".book-markdown-source"),
                ]),
              ) {
              let v_source : @bridge.V = item_23873
              @bridge.invoke(v_sync_active_section.val, [v_source]) |> ignore
            }
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.missing
      }),
      @bridge.object([
        ("capture", @bridge.value(true)),
        ("passive", @bridge.value(true)),
      ]),
    ])
    |> ignore
    @bridge.call(
      @bridge.construct(@bridge.global("MutationObserver"), [
        @bridge.value((v_records : @bridge.V) => {
          for item_24058 in @bridge.entries(v_records) {
            let v_record : @bridge.V = item_24058
            let v_target : Ref[@bridge.V] = Ref(@bridge.missing)
            v_target.val = if @bridge.truth(
                @bridge.call(
                  @bridge.get(@bridge.global("Element"), "prototype"),
                  "isPrototypeOf",
                  [@bridge.get(v_record, "target")],
                ),
              ) {
              @bridge.get(v_record, "target")
            } else {
              @bridge.get(@bridge.get(v_record, "target"), "parentElement")
            }
            let v_source : @bridge.V = @bridge.method_if(
              v_target.val,
              "closest",
              [@bridge.value("[data-testid=\"mooncode-markdown-source\"]")],
            )
            if @bridge.truth(v_source) {
              @bridge.invoke(v_render_source.val, [v_source]) |> ignore
            }
            for
              item_24318 in @bridge.entries(@bridge.get(v_record, "addedNodes")) {
              let v_node : @bridge.V = item_24318
              if @bridge.truth(
                  @bridge.call(
                    @bridge.get(@bridge.global("Element"), "prototype"),
                    "isPrototypeOf",
                    [v_node],
                  ),
                ) {
                @bridge.invoke(v_render_pending.val, [v_node]) |> ignore
              }
            }
          }
          @bridge.missing
        }),
      ]),
      "observe",
      [
        @bridge.alternative(
          @bridge.call(@bridge.global("document"), "getElementById", [
            @bridge.value("app"),
          ]),
          () => @bridge.get(@bridge.global("document"), "body"),
        ),
        @bridge.object([
          ("childList", @bridge.value(true)),
          ("characterData", @bridge.value(true)),
          ("attributes", @bridge.value(true)),
          (
            "attributeFilter",
            @bridge.list([
              @bridge.value("data-book-workspace"),
              @bridge.value("data-book-path"),
            ]),
          ),
          ("subtree", @bridge.value(true)),
        ]),
      ],
    )
    |> ignore
    @bridge.missing
  })
  v_installed.val = @bridge.value(false)
  v_rendered_sources.val = @bridge.construct(@bridge.global("WeakMap"), [])
  v_preview_timers.val = @bridge.construct(@bridge.global("WeakMap"), [])
  v_outlines.val = @bridge.construct(@bridge.global("WeakMap"), [])
  v_markdown_style.val = @bridge.value(
    "\n:host { display: block; white-space: normal; word-break: break-word; }\n:host > :first-child { margin-top: 0; }\n:host > :last-child { margin-bottom: 0; }\np, ul, ol, blockquote, table { margin: 0 0 12px; }\nh1, h2, h3, h4, h5, h6 { margin: 16px 0 8px; line-height: 1.3; }\nh1, h2, h3, h4, h5, h6 { scroll-margin-block-start: 64px; }\n.document-sections { position: sticky; top: 0; z-index: 1; display: flex; align-items: center; gap: 8px; padding: 8px 0; margin-bottom: 12px; background: var(--bg-raised, #fff); color: var(--ink, #1f2937); font: var(--text-control, 13px)/1.4 var(--font-ui, system-ui); }\n.document-sections select { min-width: 0; flex: 1; max-width: 100%; height: var(--control-height, 32px); border: 1px solid var(--line, #a7b1c2); border-radius: var(--radius-control, 6px); background: inherit; color: inherit; font: inherit; padding-inline: 8px; }\n.document-sections select:focus-visible { outline: 2px solid var(--accent, #2563eb); outline-offset: 2px; }\n@media (prefers-reduced-motion: reduce) { :host { scroll-behavior: auto; } }\nh1 { font-size: 1.4em; } h2 { font-size: 1.25em; }\nul, ol { padding-left: 24px; } li + li { margin-top: 4px; }\nblockquote { padding-left: 12px; border-left: 3px solid #a7b1c2; }\na { color: #2563eb; overflow-wrap: anywhere; }\na:focus-visible, button:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }\nimg { max-width: 100%; height: auto; }\n.work-number { color: inherit; cursor: pointer; font: inherit; padding: 0; border: 0; background: transparent; text-decoration: underline dotted var(--accent, #5777ad); text-underline-offset: 3px; }\n.work-number:hover { color: var(--accent, #2563eb); }\n.mooncode-inline-code { font-family: ui-monospace, SFMono-Regular, monospace; font-size: .9em; }\n.mooncode-code-block { max-width: 100%; overflow: auto; border-radius: 8px; background: #101827; color: #f8fafc; }\n.mooncode-code-toolbar { display: flex; justify-content: space-between; padding: 6px 10px; }\n.mooncode-copy-button { border: 0; border-radius: 4px; cursor: pointer; }\n.mooncode-code-block pre { overflow: auto; margin: 0; padding: 10px; white-space: pre; }\ntable { border-collapse: collapse; display: block; overflow-x: auto; }\nth, td { border: 1px solid #a7b1c2; padding: 4px 8px; }\n",
  )
  v_readers.val = @bridge.construct(@bridge.global("WeakMap"), [])
  @bridge.object([
    ("bookReference", v_book_reference.val),
    ("markdownLineOffset", v_markdown_line_offset.val),
    ("resumeReading", v_resume_reading.val),
    ("installMoonCodeMarkdownRuntime", v_install_moon_code_markdown_runtime.val),
  ])
}

///|
fn mooncode_copy_code_label(button : @bridge.V, copied : Bool) -> Unit {
  let keys = if copied {
    ("code.copied_answer", "code.copied_code_aria")
  } else {
    ("code.copy_answer", "code.copy_code_aria")
  }
  // Markdown is user content and intentionally outside the automatic
  // translator. Resolve only the controls we create inside its toolbar.
  fn label(key : String, fallback : String) -> @bridge.V {
    let i18n = @bridge.get(@bridge.global("window"), "MoonSuiteI18n")
    let text = @bridge.method_if(i18n, "message", [@bridge.value(key)])
    if @bridge.truth(text) && !@bridge.equal(text, @bridge.value(key)) {
      text
    } else {
      @bridge.value(fallback)
    }
  }
  let dataset = @bridge.get(button, "dataset")
  @bridge.put(dataset, "i18n", @bridge.value(keys.0)) |> ignore
  @bridge.put(dataset, "i18nAriaLabel", @bridge.value(keys.1)) |> ignore
  @bridge.call(button, "setAttribute", [
    @bridge.value("aria-label"),
    label(keys.1, if copied { "Copied code" } else { "Copy code" }),
  ])
  |> ignore
  @bridge.put(
    button,
    "textContent",
    label(keys.0, if copied { "Copied" } else { "Copy" }),
  )
  |> ignore
}
