///|
/// ui/rabbita-desk/test-dom-harness.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_void_elements : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_boolean_attributes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_escape_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_escape_attribute : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_serialize_node : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_with_d_o_m : Ref[@bridge.V] = Ref(@bridge.missing)
  // authored strings/comments intact while using canonical boolean/quote syntax.
  v_serialize_node.val = @bridge.value((v_node : @bridge.V) => {
    let v_attributes : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_node, "nodeType"), @bridge.value(3)),
        ),
      ) {
      return if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.get(v_node, "parentElement"),
                  "namespaceURI",
                ),
                @bridge.value("http://www.w3.org/1999/xhtml"),
              ),
            ),
            () => {
              @bridge.call(
                @bridge.list([@bridge.value("script"), @bridge.value("style")]),
                "includes",
                [@bridge.get(@bridge.get(v_node, "parentElement"), "localName")],
              )
            },
          ),
        ) {
        @bridge.get(v_node, "data")
      } else {
        @bridge.invoke(v_escape_text.val, [@bridge.get(v_node, "data")])
      }
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_node, "nodeType"), @bridge.value(8)),
        ),
      ) {
      return @bridge.value(
        "<!--" + @bridge.text(@bridge.get(v_node, "data")) + "-->",
      )
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_node, "nodeType"), @bridge.value(1)),
        ),
      ) {
      return @bridge.call(
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.get(v_node, "childNodes"),
              ]),
            ]),
          ),
          "map",
          [v_serialize_node.val],
        ),
        "join",
        [@bridge.value("")],
      )
    }
    v_attributes.val = @bridge.call(
      @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.get(v_node, "attributes"),
            ]),
          ]),
        ),
        "map",
        [
          @bridge.value((v_attribute : @bridge.V) => {
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_attribute, "value"),
                      @bridge.value(""),
                    ),
                  ),
                  () => {
                    @bridge.call(v_boolean_attributes.val, "has", [
                      @bridge.get(v_attribute, "name"),
                    ])
                  },
                ),
              ) {
              @bridge.value(
                " " + @bridge.text(@bridge.get(v_attribute, "name")) + "",
              )
            } else {
              @bridge.value(
                " " +
                @bridge.text(@bridge.get(v_attribute, "name")) +
                "=\"" +
                @bridge.text(
                  @bridge.invoke(v_escape_attribute.val, [
                    @bridge.get(v_attribute, "value"),
                  ]),
                ) +
                "\"",
              )
            }
          }),
        ],
      ),
      "join",
      [@bridge.value("")],
    )
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_node, "namespaceURI"),
                @bridge.value("http://www.w3.org/2000/svg"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_node, "localName"),
                  @bridge.value("svg"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_node, "hasAttribute", [@bridge.value("xmlns")]),
              ),
            )
          },
        ),
      ) {
      ({
        v_attributes.val = @bridge.value(
          " xmlns=\"" +
          @bridge.text(@bridge.get(v_node, "namespaceURI")) +
          "\"" +
          @bridge.text(v_attributes.val) +
          "",
        )
        v_attributes.val
      })
      |> ignore
    }
    let v_opening : @bridge.V = @bridge.value(
      "<" +
      @bridge.text(@bridge.get(v_node, "localName")) +
      "" +
      @bridge.text(v_attributes.val) +
      ">",
    )
    let v_children : @bridge.V = if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_node, "localName"),
              @bridge.value("template"),
            ),
          ),
          () => @bridge.get(v_node, "content"),
        ),
      ) {
      @bridge.get(@bridge.get(v_node, "content"), "childNodes")
    } else {
      @bridge.get(v_node, "childNodes")
    }
    return if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_node, "namespaceURI"),
              @bridge.value("http://www.w3.org/1999/xhtml"),
            ),
          ),
          () => {
            @bridge.call(v_void_elements.val, "has", [
              @bridge.get(v_node, "localName"),
            ])
          },
        ),
      ) {
      v_opening
    } else {
      @bridge.value(
        "" +
        @bridge.text(v_opening) +
        "" +
        @bridge.text(
          @bridge.call(
            @bridge.call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_children]),
                ]),
              ),
              "map",
              [v_serialize_node.val],
            ),
            "join",
            [@bridge.value("")],
          ),
        ) +
        "</" +
        @bridge.text(@bridge.get(v_node, "localName")) +
        ">",
      )
    }
  })
  // a fresh realm; closing it cancels the framework's pending animation frame.
  v_render_with_d_o_m.val = @bridge.value((
    v_mount : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_rabbita_snapshot : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(false)
    })
    let v_create_comment : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_dom : @bridge.V = @bridge.construct(@bridge.get(bindings, "JSDOM"), [
      @bridge.value(
        "<!doctype html><html><body><div id=\"rabbita-test-root\"></div></body></html>",
      ),
      @bridge.object([
        ("url", @bridge.value("http://localhost.test/")),
        ("pretendToBeVisual", @bridge.value(true)),
      ]),
    ])
    let group_2477 : @bridge.V = v_dom
    let v_window : @bridge.V = @bridge.get(group_2477, "window")
    let v_root : @bridge.V = @bridge.call(
      @bridge.get(v_window, "document"),
      "getElementById",
      [@bridge.value("rabbita-test-root")],
    )
    let v_markers : @bridge.V = @bridge.construct(@bridge.global("WeakSet"), [])
    v_create_comment.val = @bridge.call(
      @bridge.get(@bridge.get(v_window, "document"), "createComment"),
      "bind",
      [@bridge.get(v_window, "document")],
    )
    @bridge.put(
      @bridge.get(v_window, "document"),
      "createComment",
      @bridge.value((v_text : @bridge.V) => {
        let v_node : @bridge.V = @bridge.invoke(v_create_comment.val, [v_text])
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_text, @bridge.value("start"))),
              () => @bridge.value(@bridge.equal(v_text, @bridge.value("end"))),
            ),
          ) {
          @bridge.call(v_markers, "add", [v_node]) |> ignore
        }
        return v_node
      }),
    )
    |> ignore
    let v_observer : @bridge.V = @bridge.construct(
      @bridge.get(v_window, "MutationObserver"),
      [@bridge.value(() => @bridge.missing)],
    )
    let v_names : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value("window"),
        @bridge.value("document"),
        @bridge.value("navigator"),
        @bridge.value("location"),
        @bridge.value("history"),
        @bridge.value("Node"),
        @bridge.value("Element"),
        @bridge.value("HTMLElement"),
        @bridge.value("SVGElement"),
        @bridge.value("HTMLInputElement"),
        @bridge.value("HTMLTextAreaElement"),
        @bridge.value("HTMLSelectElement"),
        @bridge.value("HTMLButtonElement"),
        @bridge.value("HTMLDialogElement"),
        @bridge.value("Event"),
        @bridge.value("MouseEvent"),
        @bridge.value("KeyboardEvent"),
        @bridge.value("CustomEvent"),
        @bridge.value("Text"),
        @bridge.value("DocumentFragment"),
        @bridge.value("MutationObserver"),
        @bridge.value("requestAnimationFrame"),
        @bridge.value("cancelAnimationFrame"),
        @bridge.value("fetch"),
      ]),
      "concat",
      [
        @bridge.call(
          @bridge.call(@bridge.global("Object"), "getOwnPropertyNames", [
            v_window,
          ]),
          "filter",
          [
            @bridge.value((v_name : @bridge.V) => {
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^(?:HTML|SVG).+Element$"),
                  @bridge.value(""),
                ]),
                "test",
                [v_name],
              )
            }),
          ],
        ),
      ],
    )
    let v_previous : @bridge.V = @bridge.construct(@bridge.global("Map"), [
      @bridge.call(v_names, "map", [
        @bridge.value((v_name : @bridge.V) => {
          @bridge.list([
            v_name,
            @bridge.call(@bridge.global("Object"), "getOwnPropertyDescriptor", [
              @bridge.global("globalThis"),
              v_name,
            ]),
          ])
        }),
      ]),
    ])
    {
      let outcome = @bridge.attempt(() => {
        for item_3521 in @bridge.entries(v_names) {
          let v_name : @bridge.V = item_3521
          let v_value : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_name, @bridge.value("window"))),
            ) {
            v_window
          } else if @bridge.truth(
              @bridge.value(@bridge.equal(v_name, @bridge.value("fetch"))),
            ) {
            @bridge.value(() => {
              return @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  @bridge.value("DOM projection must not make network requests"),
                ]),
              )
            })
          } else if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.equal(v_name, @bridge.value("requestAnimationFrame")),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(v_name, @bridge.value("cancelAnimationFrame")),
                  )
                },
              ),
            ) {
            @bridge.call(@bridge.get(v_window, @bridge.text(v_name)), "bind", [
              v_window,
            ])
          } else {
            @bridge.get(v_window, @bridge.text(v_name))
          }
          @bridge.call(@bridge.global("Object"), "defineProperty", [
            @bridge.global("globalThis"),
            v_name,
            @bridge.object([
              ("configurable", @bridge.value(true)),
              ("writable", @bridge.value(true)),
              ("value", v_value),
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_observer, "observe", [
          v_root,
          @bridge.object([("childList", @bridge.value(true))]),
        ])
        |> ignore
        @bridge.invoke(v_mount, [@bridge.value("rabbita-test-root")]) |> ignore
        let v_records : @bridge.V = @bridge.call(v_observer, "takeRecords", [])
        let mut v_bootstrap : @bridge.V = @bridge.missing
        if @bridge.truth(v_rabbita_snapshot) {
          ({
            v_bootstrap = @bridge.get(
              @bridge.get(
                @bridge.get(v_records, @bridge.text(@bridge.value(0))),
                "addedNodes",
              ),
              @bridge.text(@bridge.value(0)),
            )
            v_bootstrap
          })
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.get(v_records, @bridge.text(@bridge.value(0))),
                          "target",
                        ),
                        v_root,
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(
                                v_records,
                                @bridge.text(@bridge.value(0)),
                              ),
                              "addedNodes",
                            ),
                            "length",
                          ),
                          @bridge.value(1),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_bootstrap, "localName"),
                        @bridge.value("div"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.get(v_bootstrap, "childNodes"),
                        "length",
                      ),
                      @bridge.value(0),
                    ),
                  )
                },
              ),
            ) {
            return Some(
              @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  @bridge.value(
                    "Unsupported Rabbita mount bootstrap; projection snapshot cannot be normalized",
                  ),
                ]),
              ),
            )
          }
        }
        let v_snapshot : @bridge.V = @bridge.call(v_root, "cloneNode", [
          @bridge.value(true),
        ])
        let v_pairs : @bridge.V = @bridge.list([
          @bridge.list([v_root, v_snapshot]),
        ])
        while @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_pairs, "length"),
                    @bridge.value(0),
                    ">",
                  ),
                ),
              ) {
          let group_4546 : @bridge.V = @bridge.call(v_pairs, "pop", [])
          let v_original : @bridge.V = @bridge.get(group_4546, "0")
          let v_copy : @bridge.V = @bridge.get(group_4546, "1")
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_original, "localName"),
                  @bridge.value("input"),
                ),
              ),
            ) {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_original, "value"),
                      @bridge.value(""),
                    ),
                  ),
                  () => {
                    @bridge.call(v_original, "hasAttribute", [
                      @bridge.value("value"),
                    ])
                  },
                ),
              ) {
              @bridge.call(v_copy, "setAttribute", [
                @bridge.value("value"),
                @bridge.get(v_original, "value"),
              ])
              |> ignore
            }
            if @bridge.truth(@bridge.get(v_original, "checked")) {
              @bridge.call(v_copy, "setAttribute", [
                @bridge.value("checked"),
                @bridge.value(""),
              ])
              |> ignore
            } else {
              @bridge.call(v_copy, "removeAttribute", [@bridge.value("checked")])
              |> ignore
            }
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_original, "localName"),
                  @bridge.value("textarea"),
                ),
              ),
            ) {
            @bridge.put(v_copy, "textContent", @bridge.get(v_original, "value"))
            |> ignore
            continue
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_original, "localName"),
                  @bridge.value("option"),
                ),
              ),
            ) {
            if @bridge.truth(@bridge.get(v_original, "selected")) {
              @bridge.call(v_copy, "setAttribute", [
                @bridge.value("selected"),
                @bridge.value(""),
              ])
              |> ignore
            } else {
              @bridge.call(v_copy, "removeAttribute", [
                @bridge.value("selected"),
              ])
              |> ignore
            }
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_original, "localName"),
                    @bridge.value("template"),
                  ),
                ),
                () => @bridge.get(v_original, "content"),
              ),
            ) {
            @bridge.call(v_pairs, "push", [
              @bridge.list([
                @bridge.get(v_original, "content"),
                @bridge.get(v_copy, "content"),
              ]),
            ])
            |> ignore
          }
          let v_originals : @bridge.V = @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.get(v_original, "childNodes"),
              ]),
            ]),
          )
          let v_copies : @bridge.V = @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.get(v_copy, "childNodes"),
              ]),
            ]),
          )
          let mut v_index : @bridge.V = @bridge.value(0)
          while @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      v_index,
                      @bridge.get(v_originals, "length"),
                      "<",
                    ),
                  ),
                ) {
            if @bridge.truth(
                @bridge.and_then(v_rabbita_snapshot, () => {
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_originals, @bridge.text(v_index)),
                        v_bootstrap,
                      ),
                    ),
                    () => {
                      @bridge.call(v_markers, "has", [
                        @bridge.get(v_originals, @bridge.text(v_index)),
                      ])
                    },
                  )
                }),
              ) {
              @bridge.call(
                @bridge.get(v_copies, @bridge.text(v_index)),
                "remove",
                [],
              )
              |> ignore
            } else {
              @bridge.call(v_pairs, "push", [
                @bridge.list([
                  @bridge.get(v_originals, @bridge.text(v_index)),
                  @bridge.get(v_copies, @bridge.text(v_index)),
                ]),
              ])
              |> ignore
            }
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
        return Some(
          @bridge.call(
            @bridge.call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.get(v_snapshot, "childNodes"),
                  ]),
                ]),
              ),
              "map",
              [v_serialize_node.val],
            ),
            "join",
            [@bridge.value("")],
          ),
        )
      })
      @bridge.call(v_observer, "disconnect", []) |> ignore
      @bridge.call(v_window, "close", []) |> ignore
      for item_6022 in @bridge.entries(v_previous) {
        let group_6033 : @bridge.V = item_6022
        let v_name : @bridge.V = @bridge.get(group_6033, "0")
        let v_descriptor : @bridge.V = @bridge.get(group_6033, "1")
        if @bridge.truth(v_descriptor) {
          @bridge.call(@bridge.global("Object"), "defineProperty", [
            @bridge.global("globalThis"),
            v_name,
            v_descriptor,
          ])
          |> ignore
        } else {
          @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_name))
          |> ignore
        }
      }
      match outcome {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => return @bridge.throw_error(failure)
      }
    }
    @bridge.missing
  })
  v_void_elements.val = @bridge.construct(@bridge.global("Set"), [
    @bridge.list([
      @bridge.value("area"),
      @bridge.value("base"),
      @bridge.value("br"),
      @bridge.value("col"),
      @bridge.value("embed"),
      @bridge.value("hr"),
      @bridge.value("img"),
      @bridge.value("input"),
      @bridge.value("link"),
      @bridge.value("meta"),
      @bridge.value("param"),
      @bridge.value("source"),
      @bridge.value("track"),
      @bridge.value("wbr"),
    ]),
  ])
  v_boolean_attributes.val = @bridge.construct(@bridge.global("Set"), [
    @bridge.list([
      @bridge.value("open"),
      @bridge.value("checked"),
      @bridge.value("disabled"),
      @bridge.value("selected"),
      @bridge.value("required"),
      @bridge.value("multiple"),
      @bridge.value("autofocus"),
      @bridge.value("readonly"),
      @bridge.value("hidden"),
      @bridge.value("controls"),
      @bridge.value("loop"),
      @bridge.value("muted"),
      @bridge.value("autoplay"),
      @bridge.value("async"),
      @bridge.value("defer"),
      @bridge.value("novalidate"),
      @bridge.value("formnovalidate"),
      @bridge.value("reversed"),
      @bridge.value("ismap"),
      @bridge.value("nomodule"),
      @bridge.value("allowfullscreen"),
      @bridge.value("playsinline"),
    ]),
  ])
  v_escape_text.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.call(
      @bridge.call(
        @bridge.call(v_value, "replaceAll", [
          @bridge.value("&"),
          @bridge.value("&amp;"),
        ]),
        "replaceAll",
        [@bridge.value("<"), @bridge.value("&lt;")],
      ),
      "replaceAll",
      [@bridge.value(">"), @bridge.value("&gt;")],
    )
  })
  v_escape_attribute.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.call(
      @bridge.call(@bridge.invoke(v_escape_text.val, [v_value]), "replaceAll", [
        @bridge.value("\""),
        @bridge.value("&quot;"),
      ]),
      "replaceAll",
      [@bridge.value("'"), @bridge.value("&#39;")],
    )
  })
  @bridge.object([("renderWithDOM", v_render_with_d_o_m.val)])
}
