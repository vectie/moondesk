///|
/// ui/rabbita-desk/wiki-docx-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_mounted : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_installed : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_style : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_docx_paragraph_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_word_namespace : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_normalized_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_docx_prose_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_docx_render_node : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_match_docx_paragraphs : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_docx_heading_titles : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_docx_display_x_m_l : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dispose_view : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_send_document_input : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_save_document : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_word_view : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_draw_runs : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_enhance : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_wiki_docx_runtime : Ref[@bridge.V] = Ref(@bridge.missing)
  v_docx_paragraph_text.val = @bridge.value((v_paragraph : @bridge.V) => {
    return @bridge.call(
      @bridge.call(@bridge.get(v_paragraph, "runs"), "map", [
        @bridge.value((v_run : @bridge.V) => @bridge.get(v_run, "text")),
      ]),
      "join",
      [@bridge.value("")],
    )
  })
  v_docx_prose_text.val = @bridge.value((v_element : @bridge.V) => {
    let mut v_text : @bridge.V = @bridge.value("")
    for item_2373 in @bridge.entries(@bridge.get(v_element, "childNodes")) {
      let v_node : @bridge.V = item_2373
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_node, "nodeType"), @bridge.value(3)),
          ),
        ) {
        ({
          v_text = @bridge.add(v_text, @bridge.get(v_node, "textContent"))
          v_text
        })
        |> ignore
        continue
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_node, "nodeType"), @bridge.value(1)),
            ),
            () => {
              @bridge.call(v_node, "hasAttribute", [
                @bridge.value("data-word-field"),
              ])
            },
          ),
        ) {
        continue
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_node, "localName"), @bridge.value("br")),
          ),
        ) {
        ({
          v_text = @bridge.add(v_text, @bridge.value("\n"))
          v_text
        })
        |> ignore
        continue
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_node, "localName"),
                  @bridge.value("div"),
                ),
              ),
              () => v_text,
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_text, "endsWith", [@bridge.value("\n")]),
                ),
              )
            },
          ),
        ) {
        ({
          v_text = @bridge.add(v_text, @bridge.value("\n"))
          v_text
        })
        |> ignore
      }
      ({
        v_text = @bridge.add(
          v_text,
          @bridge.invoke(v_docx_prose_text.val, [v_node]),
        )
        v_text
      })
      |> ignore
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_node, "localName"),
                  @bridge.value("div"),
                ),
              ),
              () => @bridge.get(v_node, "nextSibling"),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_text, "endsWith", [@bridge.value("\n")]),
                ),
              )
            },
          ),
        ) {
        ({
          v_text = @bridge.add(v_text, @bridge.value("\n"))
          v_text
        })
        |> ignore
      }
    }
    return v_text
  })
  // Keep references visible, but never write display counters into Word prose.
  v_docx_render_node.val = @bridge.value((
    v_input : @bridge.V,
    v_render : @bridge.V,
  ) => {
    let v_node : @bridge.V = @bridge.invoke(v_render, [v_input])
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_input, "tagName"),
                  @bridge.value("sup"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(@bridge.get(v_input, "children"), "length"),
                    @bridge.value(1),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.value(
                    @bridge.kind(
                      @bridge.get(
                        @bridge.get(v_input, "children"),
                        @bridge.text(@bridge.value(0)),
                      ),
                    ),
                  ),
                  @bridge.value("string"),
                ),
              )
            },
          ),
          () => {
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^\\d+$"),
                @bridge.value(""),
              ]),
              "test",
              [
                @bridge.get(
                  @bridge.get(v_input, "children"),
                  @bridge.text(@bridge.value(0)),
                ),
              ],
            )
          },
        ),
      ) {
      @bridge.put(
        @bridge.get(v_node, "dataset"),
        "wordField",
        @bridge.value("true"),
      )
      |> ignore
      @bridge.call(v_node, "setAttribute", [
        @bridge.value("contenteditable"),
        @bridge.value("false"),
      ])
      |> ignore
      @bridge.put(
        v_node,
        "title",
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("Word reference (read-only)"),
        ]),
      )
      |> ignore
    }
    return v_node
  })
  // paragraph's target merely because their numerical positions look similar.
  v_match_docx_paragraphs.val = @bridge.value((
    v_elements : @bridge.V,
    v_paragraphs : @bridge.V,
  ) => {
    let v_by_text : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    for item_3739 in @bridge.entries(v_paragraphs) {
      let v_paragraph : @bridge.V = item_3739
      let v_key : @bridge.V = @bridge.invoke(v_normalized_text.val, [
        @bridge.invoke(v_docx_paragraph_text.val, [v_paragraph]),
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_key))) {
        continue
      }
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.call(v_by_text, "has", [v_key]))),
        ) {
        @bridge.call(v_by_text, "set", [v_key, @bridge.list([])]) |> ignore
      }
      @bridge.call(@bridge.call(v_by_text, "get", [v_key]), "push", [
        @bridge.get(v_paragraph, "index"),
      ])
      |> ignore
    }
    let v_result : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let mut v_last : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(1)),
    )
    for item_3991 in @bridge.entries(v_elements) {
      let v_element : @bridge.V = item_3991
      let v_index : Ref[@bridge.V] = Ref(@bridge.missing)
      if @bridge.truth(
          @bridge.call(v_element, "hasAttribute", [
            @bridge.value("data-word-index"),
          ]),
        ) {
        let v_index : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
          @bridge.get(@bridge.get(v_element, "dataset"), "wordIndex"),
        ])
        let v_key : @bridge.V = @bridge.invoke(v_normalized_text.val, [
          @bridge.invoke(v_docx_prose_text.val, [v_element]),
        ])
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(@bridge.compare(v_index, v_last, ">")),
                () => v_key,
              ),
              () => {
                @bridge.method_if(
                  @bridge.call(v_by_text, "get", [v_key]),
                  "includes",
                  [v_index],
                )
              },
            ),
          ) {
          @bridge.call(v_result, "set", [v_index, v_element]) |> ignore
          ({
            v_last = v_index
            v_last
          })
          |> ignore
        }
        continue
      }
      let v_matches : @bridge.V = @bridge.alternative(
        @bridge.call(v_by_text, "get", [
          @bridge.invoke(v_normalized_text.val, [
            @bridge.invoke(v_docx_prose_text.val, [v_element]),
          ]),
        ]),
        () => @bridge.list([]),
      )
      while @bridge.truth(
              @bridge.and_then(@bridge.get(v_matches, "length"), () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_matches, @bridge.text(@bridge.value(0))),
                    v_last,
                    "<=",
                  ),
                )
              }),
            ) {
        @bridge.call(v_matches, "shift", []) |> ignore
      }
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_matches, "length"))),
        ) {
        continue
      }
      v_index.val = @bridge.call(v_matches, "shift", [])
      @bridge.call(v_result, "set", [v_index.val, v_element]) |> ignore
      ({
        v_last = v_index.val
        v_last
      })
      |> ignore
    }
    return v_result
  })
  v_docx_heading_titles.val = @bridge.value((
    v_xml : @bridge.V,
    v_styles_x_m_l : @bridge.V,
  ) => {
    let v_parse : @bridge.V = @bridge.value((v_text : @bridge.V) => {
      @bridge.call(
        @bridge.construct(@bridge.global("DOMParser"), []),
        "parseFromString",
        [v_text, @bridge.value("application/xml")],
      )
    })
    let v_attrs : @bridge.V = @bridge.value((
      v_element : @bridge.V,
      v_name : @bridge.V,
    ) => {
      @bridge.method_if(v_element, "getAttributeNS", [
        v_word_namespace.val,
        v_name,
      ])
    })
    let v_children : @bridge.V = @bridge.value((
      v_element : @bridge.V,
      v_name : @bridge.V,
    ) => {
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.alternative(
              @bridge.method_if(v_element, "getElementsByTagNameNS", [
                v_word_namespace.val,
                v_name,
              ]),
              () => @bridge.list([]),
            ),
          ]),
        ]),
      )
    })
    let v_styles : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    for
      item_5087 in @bridge.entries(
        @bridge.invoke(v_children, [
          @bridge.invoke(v_parse, [v_styles_x_m_l]),
          @bridge.value("style"),
        ]),
      ) {
      let v_style : @bridge.V = item_5087
      let v_outline : @bridge.V = @bridge.get(
        @bridge.invoke(v_children, [v_style, @bridge.value("outlineLvl")]),
        @bridge.text(@bridge.value(0)),
      )
      if @bridge.truth(v_outline) {
        @bridge.call(v_styles, "set", [
          @bridge.invoke(v_attrs, [v_style, @bridge.value("styleId")]),
          @bridge.add(
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.invoke(v_attrs, [v_outline, @bridge.value("val")]),
            ]),
            @bridge.value(1),
          ),
        ])
        |> ignore
      }
    }
    let v_headings : @bridge.V = @bridge.list([])
    for
      item_5305 in @bridge.entries(
        @bridge.invoke(v_children, [
          @bridge.invoke(v_parse, [v_xml]),
          @bridge.value("p"),
        ]),
      ) {
      let v_paragraph : @bridge.V = item_5305
      let v_properties : @bridge.V = @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.get(v_paragraph, "children"),
            ]),
          ]),
        ),
        "find",
        [
          @bridge.value((v_child : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_child, "localName"),
                @bridge.value("pPr"),
              ),
            )
          }),
        ],
      )
      let v_direct : @bridge.V = @bridge.get(
        @bridge.invoke(v_children, [v_properties, @bridge.value("outlineLvl")]),
        @bridge.text(@bridge.value(0)),
      )
      let v_style : @bridge.V = @bridge.get(
        @bridge.invoke(v_children, [v_properties, @bridge.value("pStyle")]),
        @bridge.text(@bridge.value(0)),
      )
      let v_level : @bridge.V = if @bridge.truth(v_direct) {
        @bridge.add(
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.invoke(v_attrs, [v_direct, @bridge.value("val")]),
          ]),
          @bridge.value(1),
        )
      } else {
        @bridge.call(v_styles, "get", [
          @bridge.invoke(v_attrs, [v_style, @bridge.value("val")]),
        ])
      }
      let v_text : @bridge.V = @bridge.call(
        @bridge.call(
          @bridge.invoke(v_children, [v_paragraph, @bridge.value("t")]),
          "map",
          [
            @bridge.value((v_node : @bridge.V) => {
              @bridge.get(v_node, "textContent")
            }),
          ],
        ),
        "join",
        [@bridge.value("")],
      )
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(@bridge.compare(v_level, @bridge.value(0), ">")),
              () => {
                @bridge.value(@bridge.compare(v_level, @bridge.value(10), "<"))
              },
            ),
            () => @bridge.call(v_text, "trim", []),
          ),
        ) {
        @bridge.call(v_headings, "push", [
          @bridge.object([("text", v_text), ("level", v_level)]),
        ])
        |> ignore
      }
    }
    return v_headings
  })
  v_docx_display_x_m_l.val = @bridge.value((v_xml : @bridge.V) => {
    let v_document : @bridge.V = @bridge.call(
      @bridge.construct(@bridge.global("DOMParser"), []),
      "parseFromString",
      [v_xml, @bridge.value("application/xml")],
    )
    for
      item_6221 in @bridge.entries(
        @bridge.list([@bridge.value("fldChar"), @bridge.value("instrText")]),
      ) {
      let v_name : @bridge.V = item_6221
      for
        item_6271 in @bridge.entries(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_document, "getElementsByTagNameNS", [
                  v_word_namespace.val,
                  v_name,
                ]),
              ]),
            ]),
          ),
        ) {
        let v_node : @bridge.V = item_6271
        @bridge.call(v_node, "remove", []) |> ignore
      }
    }
    for
      item_6368 in @bridge.entries(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_document, "getElementsByTagNameNS", [
                v_word_namespace.val,
                @bridge.value("fldSimple"),
              ]),
            ]),
          ]),
        ),
      ) {
      let v_node : @bridge.V = item_6368
      @bridge.call(
        v_node,
        "replaceWith",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.get(v_node, "childNodes"),
          ]),
        ]),
      )
      |> ignore
    }
    return @bridge.call(
      @bridge.construct(@bridge.global("XMLSerializer"), []),
      "serializeToString",
      [v_document],
    )
  })
  v_dispose_view.val = @bridge.value((v_view : @bridge.V) => {
    @bridge.method_if(@bridge.get(v_view, "request"), "abort", []) |> ignore
    @bridge.call(@bridge.get(v_view, "root"), "removeEventListener", [
      @bridge.value("keydown"),
      @bridge.get(v_view, "onKey"),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_view, "root"), "removeEventListener", [
      @bridge.value("click"),
      @bridge.get(v_view, "onClick"),
    ])
    |> ignore
    for
      item_6712 in @bridge.entries(
        @bridge.alternative(@bridge.get(v_view, "urls"), () => @bridge.list([])),
      ) {
      let v_url : @bridge.V = item_6712
      @bridge.call(@bridge.global("URL"), "revokeObjectURL", [v_url]) |> ignore
    }
    @bridge.call(@bridge.get(v_view, "root"), "replaceChildren", []) |> ignore
    @bridge.missing
  })
  v_send_document_input.val = @bridge.value((
    v_host : @bridge.V,
    v_payload : @bridge.V,
  ) => {
    let v_input : @bridge.V = @bridge.call(v_host, "querySelector", [
      @bridge.value("[data-docx-input]"),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_input))) {
      return @bridge.missing
    }
    @bridge.put(
      v_input,
      "value",
      @bridge.call(@bridge.global("JSON"), "stringify", [v_payload]),
    )
    |> ignore
    @bridge.call(v_input, "dispatchEvent", [
      @bridge.construct(@bridge.global("Event"), [
        @bridge.value("input"),
        @bridge.object([("bubbles", @bridge.value(true))]),
      ]),
    ])
    |> ignore
    @bridge.missing
  })
  v_save_document.val = @bridge.value((v_host : @bridge.V, v_view : @bridge.V) => {
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_view)), () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.get(v_host, "dataset"), "saving"),
              @bridge.value("true"),
            ),
          )
        }),
      ) {
      return @bridge.missing
    }
    @bridge.invoke(v_send_document_input.val, [
      v_host,
      @bridge.object([
        ("action", @bridge.value("save")),
        (
          "paragraphs",
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.get(v_view, "drafts"),
                ]),
              ]),
            ),
            "map",
            [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_7181 : @bridge.V = arg_0
                let v_paragraph : @bridge.V = @bridge.get(group_7181, "0")
                let v_text : @bridge.V = @bridge.get(group_7181, "1")
                @bridge.object([("paragraph", v_paragraph), ("text", v_text)])
              }),
            ],
          ),
        ),
      ]),
    ])
    |> ignore
    @bridge.missing
  })
  v_load_word_view.val = @bridge.value((v_host : @bridge.V, v_view : @bridge.V) => {
    @bridge.promise(() => {
      let v_request : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_loading : Ref[@bridge.V] = Ref(@bridge.missing)
      @bridge.checked_method_if(@bridge.get(v_view, "request"), "abort", [])
      |> ignore
      v_request.val = @bridge.put(
        v_view,
        "request",
        @bridge.checked_construct(@bridge.global("AbortController"), []),
      )
      @bridge.put(v_view, "loading", @bridge.value(true)) |> ignore
      @bridge.checked_call(@bridge.get(v_view, "article"), "setAttribute", [
        @bridge.value("aria-busy"),
        @bridge.value("true"),
      ])
      |> ignore
      v_loading.val = @bridge.checked_call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("p")],
      )
      @bridge.put(
        v_loading.val,
        "textContent",
        @bridge.checked_invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("Opening document…"),
        ]),
      )
      |> ignore
      @bridge.checked_call(@bridge.get(v_view, "article"), "append", [
        v_loading.val,
      ])
      |> ignore
      {
        defer (if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(@bridge.get(v_view, "request"), v_request.val),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.checked_call(v_mounted.val, "get", [v_host]),
                      v_view,
                    ),
                  )
                },
              ),
              () => @bridge.get(v_host, "isConnected"),
            ),
          ) {
          @bridge.put(v_view, "request", @bridge.null_value) |> ignore
          @bridge.put(v_view, "loading", @bridge.value(false)) |> ignore
          @bridge.put(v_view, "model", @bridge.null_value) |> ignore
          @bridge.checked_call(
            @bridge.get(v_view, "article"),
            "removeAttribute",
            [@bridge.value("aria-busy")],
          )
          |> ignore
          @bridge.checked_invoke(v_enhance.val, [v_host]) |> ignore
          @bridge.checked_invoke(@bridge.get(bindings, "renderCommentBadges"), [
            v_view,
          ])
          |> ignore
        })
        match
          @bridge.attempt_async(() => {
            let group_7555 : @bridge.V = @bridge.resolve(
              @bridge.checked_call(@bridge.global("Promise"), "all", [
                @bridge.list([
                  @bridge.invoke(
                    @bridge.get(bindings, "load:./moonleaf-word.js"),
                    [],
                  ),
                  @bridge.checked_invoke(@bridge.global("fetch"), [
                    @bridge.get(@bridge.get(v_host, "dataset"), "sourceUrl"),
                    @bridge.object([
                      ("credentials", @bridge.value("same-origin")),
                      ("cache", @bridge.value("no-store")),
                      ("signal", @bridge.get(v_request.val, "signal")),
                    ]),
                  ]),
                ]),
              ]),
            )
            let group_7556 : @bridge.V = @bridge.get(group_7555, "0")
            let v_read_word : @bridge.V = @bridge.get(group_7556, "readWord")
            let v_render_word : @bridge.V = @bridge.get(
              group_7556, "renderWord",
            )
            let v_response : @bridge.V = @bridge.get(group_7555, "1")
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.checked_invoke(@bridge.get(bindings, "uiText"), [
                      @bridge.value("Document could not be opened"),
                    ]),
                  ]),
                ),
              )
            }
            let v_bytes : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_response, "arrayBuffer", []),
            )
            let v_body : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("div")],
            )
            @bridge.put(v_body, "className", @bridge.value("word-layout"))
            |> ignore
            let v_scene : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_read_word, [
                v_bytes,
                @bridge.get(v_request.val, "signal"),
              ]),
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.get(@bridge.get(v_request.val, "signal"), "aborted"),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_host, "isConnected")),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.checked_call(v_mounted.val, "get", [v_host]),
                        v_view,
                      ),
                    )
                  },
                ),
              ) {
              return Some(@bridge.missing)
            }
            let v_headings : @bridge.V = @bridge.checked_invoke(v_render_word, [
              v_scene, v_body,
            ])
            let v_paragraphs : @bridge.V = @bridge.checked_call(
              @bridge.global("JSON"),
              "parse",
              [
                @bridge.get(
                  @bridge.checked_call(v_host, "querySelector", [
                    @bridge.value("[data-docx-model]"),
                  ]),
                  "textContent",
                ),
              ],
            )
            @bridge.put(
              v_view,
              "nodes",
              @bridge.checked_invoke(v_match_docx_paragraphs.val, [
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.checked_call(v_body, "querySelectorAll", [
                        @bridge.value("article p"),
                      ]),
                    ]),
                  ]),
                ),
                v_paragraphs,
              ]),
            )
            |> ignore
            @bridge.put(
              v_view,
              "headings",
              @bridge.checked_call(v_headings, "map", [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_8334 : @bridge.V = arg_0
                  let v_element : @bridge.V = @bridge.get(group_8334, "element")
                  let v_level : @bridge.V = @bridge.get(group_8334, "level")
                  @bridge.object([
                    (
                      "index",
                      @bridge.invoke(@bridge.global("Number"), [
                        @bridge.get(
                          @bridge.get(v_element, "dataset"),
                          "wordIndex",
                        ),
                      ]),
                    ),
                    ("level", v_level),
                    ("text", @bridge.invoke(v_docx_prose_text.val, [v_element])),
                  ])
                }),
              ]),
            )
            |> ignore
            for item_8435 in @bridge.entries(@bridge.get(v_view, "nodes")) {
              let group_8446 : @bridge.V = item_8435
              let v_index : @bridge.V = @bridge.get(group_8446, "0")
              let v_element : @bridge.V = @bridge.get(group_8446, "1")
              @bridge.put(
                @bridge.get(v_element, "dataset"),
                "paragraph",
                @bridge.checked_invoke(@bridge.global("String"), [v_index]),
              )
              |> ignore
            }
            for item_8521 in @bridge.entries(@bridge.get(v_view, "nodes")) {
              let group_8532 : @bridge.V = item_8521
              let v_index : @bridge.V = @bridge.get(group_8532, "0")
              let v_element : @bridge.V = @bridge.get(group_8532, "1")
              @bridge.checked_call(
                @bridge.get(v_view, "originalTexts"),
                "set",
                [
                  v_index,
                  @bridge.checked_invoke(v_docx_prose_text.val, [v_element]),
                ],
              )
              |> ignore
            }
            for item_8620 in @bridge.entries(v_paragraphs) {
              let v_paragraph : @bridge.V = item_8620
              @bridge.checked_call(@bridge.get(v_view, "signatures"), "set", [
                @bridge.get(v_paragraph, "index"),
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  @bridge.get(v_paragraph, "runs"),
                ]),
              ])
              |> ignore
            }
            for
              item_8728 in @bridge.entries(
                @bridge.checked_call(v_body, "querySelectorAll", [
                  @bridge.value("a[href]"),
                ]),
              ) {
              let v_link : @bridge.V = item_8728
              let v_href : @bridge.V = @bridge.checked_call(
                v_link,
                "getAttribute",
                [@bridge.value("href")],
              )
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_call(v_href, "startsWith", [
                          @bridge.value("#"),
                        ]),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_call(
                            @bridge.construct(@bridge.global("RegExp"), [
                              @bridge.value("^(https?:|mailto:)"),
                              @bridge.value("i"),
                            ]),
                            "test",
                            [v_href],
                          ),
                        ),
                      )
                    },
                  ),
                ) {
                @bridge.checked_call(v_link, "removeAttribute", [
                  @bridge.value("href"),
                ])
                |> ignore
              } else if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_call(v_href, "startsWith", [
                        @bridge.value("#"),
                      ]),
                    ),
                  ),
                ) {
                @bridge.put(v_link, "target", @bridge.value("_blank")) |> ignore
                @bridge.put(v_link, "rel", @bridge.value("noopener noreferrer"))
                |> ignore
              }
            }
            @bridge.put(
              @bridge.get(@bridge.get(v_view, "article"), "style"),
              "padding",
              @bridge.value("0"),
            )
            |> ignore
            @bridge.checked_call(
              @bridge.get(v_view, "article"),
              "replaceChildren",
              [v_body],
            )
            |> ignore
            @bridge.put(v_view, "rich", @bridge.value(true)) |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let _v_error : @bridge.V = failure
            if @bridge.truth(
                @bridge.get(@bridge.get(v_request.val, "signal"), "aborted"),
              ) {
              return @bridge.missing
            }
            @bridge.put(
              v_loading.val,
              "textContent",
              @bridge.checked_invoke(@bridge.get(bindings, "uiText"), [
                @bridge.value(
                  "Word layout could not be loaded. Showing document text.",
                ),
              ]),
            )
            |> ignore
            @bridge.put(v_view, "rich", @bridge.value(false)) |> ignore
          }
        }
      }
      @bridge.missing
    })
  })
  v_draw_runs.val = @bridge.value((v_element : @bridge.V, v_runs : @bridge.V) => {
    @bridge.call(
      v_element,
      "replaceChildren",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_runs, "map", [
            @bridge.value((v_run : @bridge.V) => {
              let v_span : @bridge.V = @bridge.call(
                @bridge.global("document"),
                "createElement",
                [@bridge.value("span")],
              )
              @bridge.put(v_span, "textContent", @bridge.get(v_run, "text"))
              |> ignore
              @bridge.put(
                v_span,
                "className",
                @bridge.call(
                  @bridge.call(
                    @bridge.list([
                      @bridge.and_then(@bridge.get(v_run, "bold"), () => {
                        @bridge.value("bold")
                      }),
                      @bridge.and_then(@bridge.get(v_run, "italic"), () => {
                        @bridge.value("italic")
                      }),
                      @bridge.and_then(@bridge.get(v_run, "underline"), () => {
                        @bridge.value("underline")
                      }),
                    ]),
                    "filter",
                    [@bridge.global("Boolean")],
                  ),
                  "join",
                  [@bridge.value(" ")],
                ),
              )
              |> ignore
              return v_span
            }),
          ]),
        ]),
      ]),
    )
    |> ignore
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_element, "textContent"))),
      ) {
      @bridge.call(v_element, "append", [
        @bridge.call(@bridge.global("document"), "createElement", [
          @bridge.value("br"),
        ]),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_enhance.val = @bridge.value((v_host : @bridge.V) => {
    let v_editing : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_saving : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_model : @bridge.V = @bridge.alternative(
      @bridge.get(
        @bridge.call(v_host, "querySelector", [
          @bridge.value("[data-docx-model]"),
        ]),
        "textContent",
      ),
      () => @bridge.value("[]"),
    )
    v_editing.val = @bridge.value(
      @bridge.equal(
        @bridge.get(@bridge.get(v_host, "dataset"), "editing"),
        @bridge.value("true"),
      ),
    )
    v_saving.val = @bridge.value(
      @bridge.equal(
        @bridge.get(@bridge.get(v_host, "dataset"), "saving"),
        @bridge.value("true"),
      ),
    )
    let mut v_view : @bridge.V = @bridge.call(v_mounted.val, "get", [v_host])
    let mut v_restore_scroll : @bridge.V = @bridge.missing
    if @bridge.truth(
        @bridge.and_then(v_view, () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_view, "identity"),
              @bridge.get(@bridge.get(v_host, "dataset"), "identity"),
            ),
          )
        }),
      ) {
      let v_prefix : @bridge.V = @bridge.value((v_value : @bridge.V) => {
        @bridge.method_if(v_value, "slice", [
          @bridge.value(0),
          @bridge.call(v_value, "lastIndexOf", [@bridge.value(":")]),
        ])
      })
      let v_pending_reload : @bridge.V = @bridge.and_then(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.invoke(v_prefix, [@bridge.get(v_view, "identity")]),
              @bridge.invoke(v_prefix, [
                @bridge.get(@bridge.get(v_host, "dataset"), "identity"),
              ]),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_host, "dataset"), "dirty"),
                @bridge.value("true"),
              ),
            )
          },
        ),
        () => v_editing.val,
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_pending_reload))) {
        @bridge.invoke(v_dispose_view.val, [v_view]) |> ignore
        ({
          v_view = @bridge.null_value
          v_view
        })
        |> ignore
      }
    }
    if @bridge.truth(@bridge.get(v_view, "loading")) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(@bridge.get(v_view, "rich"), () => {
            @bridge.get(v_view, "editing")
          }),
          () => @bridge.value(!@bridge.truth(v_editing.val)),
        ),
      ) {
      ({
        v_restore_scroll = @bridge.alternative(
          @bridge.get(
            @bridge.call(v_host, "closest", [
              @bridge.value(".wiki-docx-surface"),
            ]),
            "scrollTop",
          ),
          () => @bridge.value(0),
        )
        v_restore_scroll
      })
      |> ignore
      @bridge.invoke(v_dispose_view.val, [v_view]) |> ignore
      ({
        v_view = @bridge.null_value
        v_view
      })
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(@bridge.equal(@bridge.get(v_view, "model"), v_model)),
            () => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_view, "editing"), v_editing.val),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_view, "saving"), v_saving.val),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    let v_paragraphs : @bridge.V = @bridge.call(
      @bridge.global("JSON"),
      "parse",
      [v_model],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_view))) {
      let v_root : @bridge.V = @bridge.alternative(
        @bridge.get(v_host, "shadowRoot"),
        () => {
          @bridge.call(v_host, "attachShadow", [
            @bridge.object([("mode", @bridge.value("open"))]),
          ])
        },
      )
      let v_css : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("style")],
      )
      @bridge.put(v_css, "textContent", v_style.val) |> ignore
      let v_article : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("article")],
      )
      @bridge.call(v_article, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("Document text"),
        ]),
      ])
      |> ignore
      @bridge.call(v_root, "append", [v_css, v_article]) |> ignore
      ({
        v_view = @bridge.object([
          ("root", v_root),
          ("article", v_article),
          ("nodes", @bridge.construct(@bridge.global("Map"), [])),
          ("signatures", @bridge.construct(@bridge.global("Map"), [])),
          ("identity", @bridge.get(@bridge.get(v_host, "dataset"), "identity")),
          ("restoreScroll", v_restore_scroll),
          ("drafts", @bridge.construct(@bridge.global("Map"), [])),
          ("originalTexts", @bridge.construct(@bridge.global("Map"), [])),
          ("dirty", @bridge.value(false)),
        ])
        v_view
      })
      |> ignore
      @bridge.call(v_mounted.val, "set", [v_host, v_view]) |> ignore
      @bridge.invoke(@bridge.get(bindings, "installDocxOpsToolbar"), [
        v_host,
        v_view,
        v_load_word_view.val,
      ])
      |> ignore
      @bridge.call(v_article, "addEventListener", [
        @bridge.value("input"),
        @bridge.value((v_event : @bridge.V) => {
          let v_paragraph : @bridge.V = @bridge.call(
            @bridge.get(v_event, "target"),
            "closest",
            [@bridge.value("[data-paragraph]")],
          )
          if @bridge.truth(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_paragraph)), () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(@bridge.get(v_host, "dataset"), "saving"),
                    @bridge.value("true"),
                  ),
                )
              }),
            ) {
            return @bridge.missing
          }
          let v_index : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
            @bridge.get(@bridge.get(v_paragraph, "dataset"), "paragraph"),
          ])
          let v_text : @bridge.V = @bridge.call(
            @bridge.invoke(v_docx_prose_text.val, [v_paragraph]),
            "replace",
            [
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("\\r\\n?"),
                @bridge.value("g"),
              ]),
              @bridge.value("\n"),
            ],
          )
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  v_text,
                  @bridge.call(@bridge.get(v_view, "originalTexts"), "get", [
                    v_index,
                  ]),
                ),
              ),
            ) {
            @bridge.call(@bridge.get(v_view, "drafts"), "delete", [v_index])
            |> ignore
          } else {
            @bridge.call(@bridge.get(v_view, "drafts"), "set", [v_index, v_text])
            |> ignore
          }
          let v_dirty : @bridge.V = @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_view, "drafts"), "size"),
              @bridge.value(0),
              ">",
            ),
          )
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(v_dirty, @bridge.get(v_view, "dirty")),
              ),
            ) {
            @bridge.put(v_view, "dirty", v_dirty) |> ignore
            @bridge.invoke(v_send_document_input.val, [
              v_host,
              @bridge.object([
                ("action", @bridge.value("dirty")),
                ("dirty", v_dirty),
              ]),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_article, "addEventListener", [
        @bridge.value("paste"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_event, "target"), "closest", [
                    @bridge.value("[contenteditable]"),
                  ]),
                ),
              ),
            ) {
            return @bridge.missing
          }
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.call(@bridge.global("document"), "execCommand", [
            @bridge.value("insertText"),
            @bridge.value(false),
            @bridge.call(@bridge.get(v_event, "clipboardData"), "getData", [
              @bridge.value("text/plain"),
            ]),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.put(
        v_view,
        "onKey",
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.and_then(
                @bridge.alternative(@bridge.get(v_event, "metaKey"), () => {
                  @bridge.get(v_event, "ctrlKey")
                }),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.call(@bridge.get(v_event, "key"), "toLowerCase", []),
                      @bridge.value("s"),
                    ),
                  )
                },
              ),
            ) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.invoke(v_save_document.val, [v_host, v_view]) |> ignore
          }
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.call(v_root, "addEventListener", [
        @bridge.value("keydown"),
        @bridge.get(v_view, "onKey"),
      ])
      |> ignore
      @bridge.put(
        v_view,
        "onClick",
        @bridge.value((v_event : @bridge.V) => {
          let v_target : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_link : @bridge.V = @bridge.method_if(
            @bridge.get(v_event, "target"),
            "closest",
            [@bridge.value("a[href^=\"#\"]")],
          )
          if @bridge.truth(@bridge.value(!@bridge.truth(v_link))) {
            return @bridge.missing
          }
          v_target.val = @bridge.call(v_root, "getElementById", [
            @bridge.call(
              @bridge.call(v_link, "getAttribute", [@bridge.value("href")]),
              "slice",
              [@bridge.value(1)],
            ),
          ])
          if @bridge.truth(v_target.val) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.call(v_target.val, "scrollIntoView", [
              @bridge.object([("block", @bridge.value("start"))]),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.call(v_root, "addEventListener", [
        @bridge.value("click"),
        @bridge.get(v_view, "onClick"),
      ])
      |> ignore
      if @bridge.truth(@bridge.get(@bridge.get(v_host, "dataset"), "sourceUrl")) {
        ({
          @bridge.invoke(v_load_word_view.val, [v_host, v_view]) |> ignore
          @bridge.missing
        })
        |> ignore
        return @bridge.missing
      }
    }
    let v_entering : @bridge.V = @bridge.and_then(v_editing.val, () => {
      @bridge.value(!@bridge.truth(@bridge.get(v_view, "editing")))
    })
    let v_leaving : @bridge.V = @bridge.and_then(
      @bridge.value(!@bridge.truth(v_editing.val)),
      () => @bridge.get(v_view, "editing"),
    )
    for item_13105 in @bridge.entries(v_paragraphs) {
      let v_paragraph : @bridge.V = item_13105
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.get(v_view, "originalTexts"), "has", [
                @bridge.get(v_paragraph, "index"),
              ]),
            ),
          ),
        ) {
        @bridge.call(@bridge.get(v_view, "originalTexts"), "set", [
          @bridge.get(v_paragraph, "index"),
          @bridge.invoke(v_docx_paragraph_text.val, [v_paragraph]),
        ])
        |> ignore
      }
      let mut v_element : @bridge.V = @bridge.call(
        @bridge.get(v_view, "nodes"),
        "get",
        [@bridge.get(v_paragraph, "index")],
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_element))) {
        if @bridge.truth(@bridge.get(v_view, "rich")) {
          continue
        }
        ({
          v_element = @bridge.call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("p")],
          )
          v_element
        })
        |> ignore
        @bridge.put(
          @bridge.get(v_element, "dataset"),
          "paragraph",
          @bridge.invoke(@bridge.global("String"), [
            @bridge.get(v_paragraph, "index"),
          ]),
        )
        |> ignore
        @bridge.call(@bridge.get(v_view, "nodes"), "set", [
          @bridge.get(v_paragraph, "index"),
          v_element,
        ])
        |> ignore
        @bridge.call(@bridge.get(v_view, "article"), "append", [v_element])
        |> ignore
      }
      let v_text : @bridge.V = @bridge.invoke(v_docx_paragraph_text.val, [
        v_paragraph,
      ])
      let v_signature : @bridge.V = @bridge.call(
        @bridge.global("JSON"),
        "stringify",
        [@bridge.get(v_paragraph, "runs")],
      )
      if @bridge.truth(
          @bridge.alternative(v_leaving, () => {
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.get(v_view, "drafts"), "has", [
                      @bridge.get(v_paragraph, "index"),
                    ]),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.call(@bridge.get(v_view, "signatures"), "get", [
                        @bridge.get(v_paragraph, "index"),
                      ]),
                      v_signature,
                    ),
                  )
                },
              ),
              () => {
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(!@bridge.truth(v_editing.val)),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(
                            @bridge.get(v_view, "root"),
                            "activeElement",
                          ),
                          v_element,
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.invoke(v_docx_prose_text.val, [v_element]),
                        v_text,
                      ),
                    )
                  },
                )
              },
            )
          }),
        ) {
        @bridge.invoke(v_draw_runs.val, [
          v_element,
          @bridge.get(v_paragraph, "runs"),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(v_view, "signatures"), "set", [
        @bridge.get(v_paragraph, "index"),
        v_signature,
      ])
      |> ignore
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(v_editing.val, () => {
              @bridge.value(!@bridge.truth(v_saving.val))
            }),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_element, "querySelector", [
                    @bridge.value("img,svg,math"),
                  ]),
                ),
              )
            },
          ),
        ) {
        @bridge.call(v_element, "removeAttribute", [@bridge.value("aria-level")])
        |> ignore
        @bridge.call(v_element, "setAttribute", [
          @bridge.value("contenteditable"),
          @bridge.value("plaintext-only"),
        ])
        |> ignore
        @bridge.call(v_element, "setAttribute", [
          @bridge.value("role"),
          @bridge.value("textbox"),
        ])
        |> ignore
        @bridge.call(v_element, "setAttribute", [
          @bridge.value("aria-multiline"),
          @bridge.value("true"),
        ])
        |> ignore
        @bridge.call(v_element, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value("Document text"),
          ]),
        ])
        |> ignore
      } else {
        @bridge.call(v_element, "removeAttribute", [
          @bridge.value("contenteditable"),
        ])
        |> ignore
        @bridge.call(v_element, "removeAttribute", [@bridge.value("role")])
        |> ignore
        @bridge.call(v_element, "removeAttribute", [
          @bridge.value("aria-multiline"),
        ])
        |> ignore
        @bridge.call(v_element, "removeAttribute", [@bridge.value("aria-label")])
        |> ignore
        if @bridge.truth(
            @bridge.get(@bridge.get(v_element, "dataset"), "headingLevel"),
          ) {
          @bridge.call(v_element, "setAttribute", [
            @bridge.value("role"),
            @bridge.value("heading"),
          ])
          |> ignore
          @bridge.call(v_element, "setAttribute", [
            @bridge.value("aria-level"),
            @bridge.get(@bridge.get(v_element, "dataset"), "headingLevel"),
          ])
          |> ignore
        }
      }
    }
    if @bridge.truth(v_leaving) {
      @bridge.method_if(@bridge.get(v_view, "nav"), "remove", []) |> ignore
      @bridge.put(v_view, "nav", @bridge.null_value) |> ignore
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(@bridge.get(v_view, "nav")))) {
      let v_by_index : @bridge.V = @bridge.construct(@bridge.global("Map"), [
        @bridge.call(v_paragraphs, "map", [
          @bridge.value((v_p : @bridge.V) => {
            @bridge.list([@bridge.get(v_p, "index"), v_p])
          }),
        ]),
      ])
      let v_titles : @bridge.V = @bridge.call(
        @bridge.call(
          @bridge.alternative(@bridge.get(v_view, "headings"), () => {
            @bridge.list([])
          }),
          "map",
          [
            @bridge.value((v_heading : @bridge.V) => {
              @bridge.object([
                ("heading", v_heading),
                (
                  "paragraph",
                  @bridge.call(v_by_index, "get", [
                    @bridge.get(v_heading, "index"),
                  ]),
                ),
              ])
            }),
          ],
        ),
        "filter",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.and_then(@bridge.get(v_item, "paragraph"), () => {
              @bridge.call(@bridge.get(v_view, "nodes"), "has", [
                @bridge.get(@bridge.get(v_item, "paragraph"), "index"),
              ])
            })
          }),
        ],
      )
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_titles, "length"),
              @bridge.value(1),
              ">",
            ),
          ),
        ) {
        let v_nav : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("label")],
        )
        @bridge.put(v_nav, "className", @bridge.value("sections")) |> ignore
        @bridge.call(v_nav, "append", [
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value("Sections"),
          ]),
        ])
        |> ignore
        let v_select : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("select")],
        )
        @bridge.call(v_select, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value("Jump to section"),
          ]),
        ])
        |> ignore
        for item_15504 in @bridge.entries(v_titles) {
          let group_15515 : @bridge.V = item_15504
          let v_heading : @bridge.V = @bridge.get(group_15515, "heading")
          let v_paragraph : @bridge.V = @bridge.get(group_15515, "paragraph")
          let v_node : @bridge.V = @bridge.call(
            @bridge.get(v_view, "nodes"),
            "get",
            [@bridge.get(v_paragraph, "index")],
          )
          @bridge.put(
            @bridge.get(v_node, "dataset"),
            "headingLevel",
            @bridge.invoke(@bridge.global("String"), [
              @bridge.get(v_heading, "level"),
            ]),
          )
          |> ignore
          if @bridge.truth(@bridge.value(!@bridge.truth(v_editing.val))) {
            @bridge.call(v_node, "setAttribute", [
              @bridge.value("role"),
              @bridge.value("heading"),
            ])
            |> ignore
            @bridge.call(v_node, "setAttribute", [
              @bridge.value("aria-level"),
              @bridge.invoke(@bridge.global("String"), [
                @bridge.get(v_heading, "level"),
              ]),
            ])
            |> ignore
          }
          let v_option : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("option")],
          )
          @bridge.put(
            v_option,
            "value",
            @bridge.invoke(@bridge.global("String"), [
              @bridge.get(v_paragraph, "index"),
            ]),
          )
          |> ignore
          @bridge.put(
            v_option,
            "textContent",
            @bridge.add(
              @bridge.call(@bridge.value(" "), "repeat", [
                @bridge.call(@bridge.global("Math"), "min", [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_heading, "level")) -
                    @bridge.number(@bridge.value(1)),
                  ),
                  @bridge.value(4),
                ]),
              ]),
              @bridge.get(v_heading, "text"),
            ),
          )
          |> ignore
          @bridge.call(v_select, "append", [v_option]) |> ignore
        }
        @bridge.call(v_select, "addEventListener", [
          @bridge.value("change"),
          @bridge.value(() => {
            let v_paragraph : @bridge.V = @bridge.call(
              @bridge.get(v_view, "nodes"),
              "get",
              [
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(v_select, "value"),
                ]),
              ],
            )
            @bridge.method_if(v_paragraph, "scrollIntoView", [
              @bridge.object([
                ("block", @bridge.value("start")),
                ("behavior", @bridge.value("auto")),
              ]),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(@bridge.get(v_host, "dataset"), "editing"),
                    @bridge.value("true"),
                  ),
                ),
              ) {
              @bridge.method_if(v_paragraph, "focus", [
                @bridge.object([("preventScroll", @bridge.value(true))]),
              ])
              |> ignore
            }
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(v_nav, "append", [v_select]) |> ignore
        @bridge.call(@bridge.get(v_view, "root"), "insertBefore", [
          v_nav,
          @bridge.get(v_view, "article"),
        ])
        |> ignore
        @bridge.put(v_view, "nav", v_nav) |> ignore
      }
    }
    @bridge.put(v_view, "model", v_model) |> ignore
    @bridge.put(v_view, "editing", v_editing.val) |> ignore
    @bridge.put(v_view, "saving", v_saving.val) |> ignore
    if @bridge.truth(v_entering) {
      let v_top : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_scroller : @bridge.V = @bridge.call(v_host, "closest", [
        @bridge.value(".wiki-docx-surface"),
      ])
      v_top.val = @bridge.add(
        @bridge.alternative(
          @bridge.get(
            @bridge.method_if(v_scroller, "getBoundingClientRect", []),
            "top",
          ),
          () => @bridge.value(0),
        ),
        @bridge.value(64),
      )
      let v_editable : @bridge.V = @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(@bridge.get(v_view, "nodes"), "values", []),
            ]),
          ]),
        ),
        "filter",
        [
          @bridge.value((v_node : @bridge.V) => {
            @bridge.call(v_node, "hasAttribute", [
              @bridge.value("contenteditable"),
            ])
          }),
        ],
      )
      let v_visible : @bridge.V = @bridge.call(v_editable, "find", [
        @bridge.value((v_node : @bridge.V) => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.call(v_node, "getBoundingClientRect", []),
                "bottom",
              ),
              v_top.val,
              ">",
            ),
          )
        }),
      ])
      @bridge.method_if(
        @bridge.alternative(v_visible, () => {
          @bridge.get(v_editable, @bridge.text(@bridge.value(0)))
        }),
        "focus",
        [@bridge.object([("preventScroll", @bridge.value(true))])],
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_view, "restoreScroll"), @bridge.missing),
        ),
      ) {
      let v_scroller : @bridge.V = @bridge.call(v_host, "closest", [
        @bridge.value(".wiki-docx-surface"),
      ])
      if @bridge.truth(v_scroller) {
        @bridge.put(
          v_scroller,
          "scrollTop",
          @bridge.get(v_view, "restoreScroll"),
        )
        |> ignore
      }
      @bridge.put(v_view, "restoreScroll", @bridge.missing) |> ignore
    }
    @bridge.missing
  })
  v_install_wiki_docx_runtime.val = @bridge.value(() => {
    if @bridge.truth(v_installed.val) {
      return @bridge.missing
    }
    ({
      v_installed.val = @bridge.value(true)
      v_installed.val
    })
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("click"),
      @bridge.value((v_event : @bridge.V) => {
        let v_button : @bridge.V = @bridge.method_if(
          @bridge.get(v_event, "target"),
          "closest",
          [@bridge.value("[data-testid=\"wiki-docx-save\"]")],
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_button))) {
          return @bridge.missing
        }
        let v_host : @bridge.V = @bridge.method_if(
          @bridge.call(v_button, "closest", [
            @bridge.value(".wiki-document-viewer"),
          ]),
          "querySelector",
          [@bridge.value("[data-testid=\"wiki-docx-document\"]")],
        )
        if @bridge.truth(v_host) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.call(v_event, "stopImmediatePropagation", []) |> ignore
          @bridge.invoke(v_save_document.val, [
            v_host,
            @bridge.call(v_mounted.val, "get", [v_host]),
          ])
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.value(true),
    ])
    |> ignore
    let v_refresh : @bridge.V = @bridge.value(() => {
      for
        item_17433 in @bridge.entries(
          @bridge.call(@bridge.global("document"), "querySelectorAll", [
            @bridge.value("[data-testid=\"wiki-docx-document\"]"),
          ]),
        ) {
        let v_host : @bridge.V = item_17433
        @bridge.invoke(v_enhance.val, [v_host]) |> ignore
      }
      @bridge.missing
    })
    @bridge.call(
      @bridge.construct(@bridge.global("MutationObserver"), [v_refresh]),
      "observe",
      [
        @bridge.alternative(
          @bridge.call(@bridge.global("document"), "getElementById", [
            @bridge.value("app"),
          ]),
          () => @bridge.get(@bridge.global("document"), "body"),
        ),
        @bridge.object([
          ("subtree", @bridge.value(true)),
          ("childList", @bridge.value(true)),
          ("characterData", @bridge.value(true)),
          ("attributes", @bridge.value(true)),
          (
            "attributeFilter",
            @bridge.list([
              @bridge.value("data-editing"),
              @bridge.value("data-saving"),
              @bridge.value("data-identity"),
              @bridge.value("data-dirty"),
            ]),
          ),
        ]),
      ],
    )
    |> ignore
    @bridge.call(@bridge.global("window"), "addEventListener", [
      @bridge.value("beforeunload"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.call(
                      @bridge.global("document"),
                      "querySelectorAll",
                      [@bridge.value("[data-testid=\"wiki-docx-document\"]")],
                    ),
                  ]),
                ]),
              ),
              "some",
              [
                @bridge.value((v_host : @bridge.V) => {
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(
                          @bridge.get(
                            @bridge.call(v_mounted.val, "get", [v_host]),
                            "drafts",
                          ),
                          "size",
                        ),
                        @bridge.value(0),
                        ">",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(@bridge.get(v_host, "dataset"), "dirty"),
                          @bridge.value("true"),
                        ),
                      )
                    },
                  )
                }),
              ],
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.put(v_event, "returnValue", @bridge.value("")) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.invoke(v_refresh, []) |> ignore
    @bridge.missing
  })
  v_mounted.val = @bridge.construct(@bridge.global("WeakMap"), [])
  v_installed.val = @bridge.value(false)
  v_style.val = @bridge.value(
    "\n:host { display:block; color:var(--ink,#1f2937); font-family:var(--font-ui,system-ui); }\n.sections { position:sticky; top:0; z-index:1; display:flex; gap:8px; align-items:center; padding:8px 16px; background:var(--bg-raised,#fff); border-bottom:1px solid var(--line,#e5e7eb); font-size:13px; }\nselect { min-width:0; flex:1; height:32px; background:inherit; color:inherit; border:1px solid var(--line,#e5e7eb); border-radius:6px; font:inherit; }\narticle { max-width:760px; margin:0 auto; padding:24px 32px 64px; font-size:16px; line-height:1.75; overflow-wrap:anywhere; }\np { margin:0 0 14px; white-space:pre-wrap; min-height:1.75em; scroll-margin-top:64px; }\n.word-layout section.docx { box-sizing:border-box; width:auto!important; max-width:760px; min-height:0!important; padding:24px 32px!important; margin:0 auto!important; box-shadow:none!important; }\n.word-layout article { max-width:none; padding:0; font:inherit; }\n.word-layout table { border-collapse:collapse; width:100%; margin:1em 0; }\n.word-layout td { padding:4px 8px; border:1px solid var(--line,#d1d5db); }\n.word-layout td p { margin-bottom:0; }\n.word-layout p[data-marker]::before { content:attr(data-marker); margin-inline-end:.6em; }\n.word-layout ol { border-top:1px solid var(--line,#d1d5db); padding-top:1em; font-size:.9em; }\n.word-layout img, .word-layout svg { max-width:100%; height:auto; }\n.word-layout { overflow-x:auto; position:relative; z-index:0; }\np[contenteditable] { cursor:text; outline:none; border-radius:2px; }\np[contenteditable]:focus { box-shadow:inset 2px 0 var(--accent,#2563eb); }\nselect:focus-visible { outline:2px solid var(--accent,#2563eb); outline-offset:2px; }\n.bold { font-weight:700; } .italic { font-style:italic; } .underline { text-decoration:underline; }\n@media(max-width:600px) { article { padding:16px 16px 48px; } select { height:44px; } }\n",
  )
  v_word_namespace.val = @bridge.value(
    "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
  )
  v_normalized_text.val = @bridge.value((v_text : @bridge.V) => {
    @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(v_text, () => @bridge.value("")),
      ]),
      "replace",
      [
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("\\s"),
          @bridge.value("g"),
        ]),
        @bridge.value(""),
      ],
    )
  })
  @bridge.object([
    ("docxParagraphText", v_docx_paragraph_text.val),
    ("docxProseText", v_docx_prose_text.val),
    ("docxRenderNode", v_docx_render_node.val),
    ("matchDocxParagraphs", v_match_docx_paragraphs.val),
    ("docxHeadingTitles", v_docx_heading_titles.val),
    ("docxDisplayXML", v_docx_display_x_m_l.val),
    ("installWikiDocxRuntime", v_install_wiki_docx_runtime.val),
  ])
}
