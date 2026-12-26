///|
/// ui/rabbita-desk/interface-locale.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_catalogs : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_zh_hans : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__c_o_o_k_i_e : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__s_t_o_r_a_g_e : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__w_i_n_d_o_w__n_a_m_e__p_r_e_f_i_x : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_valid_preferences : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_attributes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_keyed_selector : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_content_selector : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_normalized_preference : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_read_stored_preference : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_read_cookie_preference : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_selected_preference : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_selected_locale : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_store_locale : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_format_message : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_message : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_compile_template : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_templates : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_translate_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_translate_attribute : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_translate_keyed_element : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_translate : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_language_control : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mount_selector : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_selector : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_boot : Ref[@bridge.V] = Ref(@bridge.missing)
  v_normalized_preference.val = @bridge.value((v_value : @bridge.V) => {
    return if @bridge.truth(
        @bridge.call(v_valid_preferences.val, "has", [v_value]),
      ) {
      v_value
    } else {
      @bridge.null_value
    }
  })
  v_read_stored_preference.val = @bridge.value(() => {
    match
      @bridge.attempt(() => {
        return Some(
          @bridge.call(
            @bridge.environment(bindings, "localStorage"),
            "getItem",
            [v__s_t_o_r_a_g_e.val],
          ),
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.null_value
    }
    @bridge.missing
  })
  v_read_cookie_preference.val = @bridge.value(() => {
    match
      @bridge.attempt(() => {
        let v_cookie : Ref[@bridge.V] = Ref(@bridge.missing)
        v_cookie.val = @bridge.call(
          @bridge.get(@bridge.environment(bindings, "document"), "cookie"),
          "match",
          [
            @bridge.construct(@bridge.environment(bindings, "RegExp"), [
              @bridge.add(
                @bridge.add(@bridge.value("(?:^|; )"), v__c_o_o_k_i_e.val),
                @bridge.value("=([^;]+)"),
              ),
            ]),
          ],
        )
        return Some(
          if @bridge.truth(v_cookie.val) {
            @bridge.invoke(
              @bridge.environment(bindings, "decodeURIComponent"),
              [@bridge.get(v_cookie.val, @bridge.text(@bridge.value(1)))],
            )
          } else {
            @bridge.null_value
          },
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.null_value
    }
    @bridge.missing
  })
  v_selected_preference.val = @bridge.value(() => {
    let v_name : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_query : @bridge.V = @bridge.invoke(v_normalized_preference.val, [
      @bridge.call(
        @bridge.construct(@bridge.environment(bindings, "URLSearchParams"), [
          @bridge.get(@bridge.environment(bindings, "location"), "search"),
        ]),
        "get",
        [@bridge.value("locale")],
      ),
    ])
    if @bridge.truth(v_query) {
      return v_query
    }
    let v_cookie : @bridge.V = @bridge.invoke(v_normalized_preference.val, [
      @bridge.invoke(v_read_cookie_preference.val, []),
    ])
    v_name.val = if @bridge.truth(
        @bridge.call(
          @bridge.get(@bridge.environment(bindings, "window"), "name"),
          "startsWith",
          [v__w_i_n_d_o_w__n_a_m_e__p_r_e_f_i_x.val],
        ),
      ) {
      @bridge.call(
        @bridge.get(@bridge.environment(bindings, "window"), "name"),
        "slice",
        [@bridge.get(v__w_i_n_d_o_w__n_a_m_e__p_r_e_f_i_x.val, "length")],
      )
    } else {
      @bridge.null_value
    }
    return @bridge.alternative(
      @bridge.alternative(
        @bridge.alternative(v_cookie, () => {
          @bridge.invoke(v_normalized_preference.val, [v_name.val])
        }),
        () => {
          @bridge.invoke(v_normalized_preference.val, [
            @bridge.invoke(v_read_stored_preference.val, []),
          ])
        },
      ),
      () => @bridge.value("system"),
    )
  })
  // A single render or translation pass may resolve hundreds of labels.
  // Limit the cache to this synchronous batch so the next event sees any
  // updated preference, system language or URL.
  let batch_locale = Ref(@bridge.missing)
  v_selected_locale.val = @bridge.value(() => {
    if @bridge.present(batch_locale.val) {
      return batch_locale.val
    }
    let v_preference : @bridge.V = @bridge.invoke(v_selected_preference.val, [])
    let v_raw : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.equal(v_preference, @bridge.value("system"))),
      ) {
      @bridge.alternative(
        @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.environment(bindings, "navigator"), "languages"),
            @bridge.text(@bridge.value(0)),
          ),
          () => {
            @bridge.get(@bridge.environment(bindings, "navigator"), "language")
          },
        ),
        () => @bridge.value("en-US"),
      )
    } else {
      v_preference
    }
    batch_locale.val = if @bridge.truth(
        @bridge.call(
          @bridge.construct(@bridge.environment(bindings, "RegExp"), [
            @bridge.value("^(zh(?:-|_)(?:Hans|CN|SG)|zh$)"),
            @bridge.value("i"),
          ]),
          "test",
          [v_raw],
        ),
      ) {
      @bridge.value("zh-Hans")
    } else {
      @bridge.value("en-US")
    }
    @bridge.invoke(@bridge.global("queueMicrotask"), [
      @bridge.value(() => {
        batch_locale.val = @bridge.missing
        @bridge.missing
      }),
    ])
    |> ignore
    batch_locale.val
  })
  v_store_locale.val = @bridge.value((v_preference : @bridge.V) => {
    batch_locale.val = @bridge.missing
    let mut v_preference = v_preference
    ({
      v_preference = @bridge.alternative(
        @bridge.invoke(v_normalized_preference.val, [v_preference]),
        () => @bridge.value("system"),
      )
      v_preference
    })
    |> ignore
    match
      @bridge.attempt(() => {
        @bridge.put(
          @bridge.environment(bindings, "document"),
          "cookie",
          @bridge.add(
            @bridge.add(
              @bridge.add(v__c_o_o_k_i_e.val, @bridge.value("=")),
              @bridge.invoke(
                @bridge.environment(bindings, "encodeURIComponent"),
                [v_preference],
              ),
            ),
            @bridge.value("; Path=/; Max-Age=31536000; SameSite=Lax"),
          ),
        )
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    match
      @bridge.attempt(() => {
        @bridge.call(@bridge.environment(bindings, "localStorage"), "setItem", [
          v__s_t_o_r_a_g_e.val,
          v_preference,
        ])
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    match
      @bridge.attempt(() => {
        @bridge.put(
          @bridge.environment(bindings, "window"),
          "name",
          @bridge.add(v__w_i_n_d_o_w__n_a_m_e__p_r_e_f_i_x.val, v_preference),
        )
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    let v_url : @bridge.V = @bridge.construct(
      @bridge.environment(bindings, "URL"),
      [@bridge.get(@bridge.environment(bindings, "location"), "href")],
    )
    @bridge.call(@bridge.get(v_url, "searchParams"), "delete", [
      @bridge.value("locale"),
    ])
    |> ignore
    @bridge.call(@bridge.environment(bindings, "history"), "replaceState", [
      @bridge.get(@bridge.environment(bindings, "history"), "state"),
      @bridge.value(""),
      v_url,
    ])
    |> ignore
    @bridge.call(@bridge.environment(bindings, "location"), "reload", [])
    |> ignore
    @bridge.missing
  })
  v_format_message.val = @bridge.value((
    v_template : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_params : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.object([]))
    return @bridge.call(v_template, "replace", [
      @bridge.construct(@bridge.environment(bindings, "RegExp"), [
        @bridge.value("\\{([A-Za-z][A-Za-z0-9_]*)\\}"),
        @bridge.value("g"),
      ]),
      @bridge.value((v_match : @bridge.V, v_name : @bridge.V) => {
        if @bridge.truth(
            @bridge.call(
              @bridge.get(
                @bridge.get(
                  @bridge.environment(bindings, "Object"),
                  "prototype",
                ),
                "hasOwnProperty",
              ),
              "call",
              [v_params, v_name],
            ),
          ) {
          @bridge.invoke(@bridge.environment(bindings, "String"), [
            @bridge.get(v_params, @bridge.text(v_name)),
          ])
        } else {
          v_match
        }
      }),
    ])
  })
  v_message.val = @bridge.value((v_key : @bridge.V, arg_1 : @bridge.V) => {
    let v_params : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.object([]))
    return @bridge.invoke(v_format_message.val, [
      @bridge.or_else(
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              v_catalogs.val,
              @bridge.text(@bridge.invoke(v_selected_locale.val, [])),
            ),
            @bridge.text(v_key),
          ),
          () => {
            @bridge.get(@bridge.get(bindings, "english"), @bridge.text(v_key))
          },
        ),
        () => v_key,
      ),
      v_params,
    ])
  })
  v_compile_template.val = @bridge.value((
    v_source : @bridge.V,
    v_target : @bridge.V,
  ) => {
    let v_names : @bridge.V = @bridge.list([])
    let mut v_cursor : @bridge.V = @bridge.value(0)
    let mut v_pattern : @bridge.V = @bridge.value("^")
    let v_escape : @bridge.V = @bridge.value((v_value : @bridge.V) => {
      @bridge.call(v_value, "replace", [
        @bridge.construct(@bridge.environment(bindings, "RegExp"), [
          @bridge.value("[.*+?^${}()|[\\]\\\\]"),
          @bridge.value("g"),
        ]),
        @bridge.value("\\$&"),
      ])
    })
    let v_numeric : @bridge.V = @bridge.construct(
      @bridge.environment(bindings, "Set"),
      [
        @bridge.list([
          @bridge.value("count"),
          @bridge.value("selected"),
          @bridge.value("total"),
          @bridge.value("items"),
          @bridge.value("folders"),
          @bridge.value("files"),
          @bridge.value("ran"),
          @bridge.value("failed"),
          @bridge.value("ready"),
          @bridge.value("installed"),
        ]),
      ],
    )
    for
      item_4140 in @bridge.entries(
        @bridge.call(v_source, "matchAll", [
          @bridge.construct(@bridge.environment(bindings, "RegExp"), [
            @bridge.value("\\{([A-Za-z][A-Za-z0-9_]*)\\}"),
            @bridge.value("g"),
          ]),
        ]),
      ) {
      let v_match : @bridge.V = item_4140
      ({
        v_pattern = @bridge.add(
          v_pattern,
          @bridge.add(
            @bridge.invoke(v_escape, [
              @bridge.call(v_source, "slice", [
                v_cursor,
                @bridge.get(v_match, "index"),
              ]),
            ]),
            if @bridge.truth(
                @bridge.call(v_numeric, "has", [
                  @bridge.get(v_match, @bridge.text(@bridge.value(1))),
                ]),
              ) {
              @bridge.value("([0-9]+)")
            } else {
              @bridge.value("(.+?)")
            },
          ),
        )
        v_pattern
      })
      |> ignore
      @bridge.call(v_names, "push", [
        @bridge.get(v_match, @bridge.text(@bridge.value(1))),
      ])
      |> ignore
      ({
        v_cursor = @bridge.add(
          @bridge.get(v_match, "index"),
          @bridge.get(
            @bridge.get(v_match, @bridge.text(@bridge.value(0))),
            "length",
          ),
        )
        v_cursor
      })
      |> ignore
    }
    return @bridge.object([
      (
        "regex",
        @bridge.construct(@bridge.environment(bindings, "RegExp"), [
          @bridge.add(
            @bridge.add(
              v_pattern,
              @bridge.invoke(v_escape, [
                @bridge.call(v_source, "slice", [v_cursor]),
              ]),
            ),
            @bridge.value("$"),
          ),
        ]),
      ),
      ("names", v_names),
      ("target", v_target),
    ])
  })
  v_translate_text.val = @bridge.value((v_text : @bridge.V) => {
    let v_leading : @bridge.V = @bridge.alternative(
      @bridge.get(
        @bridge.call(v_text, "match", [
          @bridge.construct(@bridge.environment(bindings, "RegExp"), [
            @bridge.value("^\\s*"),
            @bridge.value(""),
          ]),
        ]),
        @bridge.text(@bridge.value(0)),
      ),
      () => @bridge.value(""),
    )
    let v_trailing : @bridge.V = @bridge.alternative(
      @bridge.get(
        @bridge.call(v_text, "match", [
          @bridge.construct(@bridge.environment(bindings, "RegExp"), [
            @bridge.value("\\s*$"),
            @bridge.value(""),
          ]),
        ]),
        @bridge.text(@bridge.value(0)),
      ),
      () => @bridge.value(""),
    )
    let v_core : @bridge.V = @bridge.call(v_text, "slice", [
      @bridge.get(v_leading, "length"),
      @bridge.value(
        @bridge.number(@bridge.get(v_text, "length")) -
        @bridge.number(@bridge.get(v_trailing, "length")),
      ),
    ])
    if @bridge.truth(
        @bridge.call(@bridge.environment(bindings, "Object"), "hasOwn", [
          v_zh_hans.val,
          v_core,
        ]),
      ) {
      return @bridge.add(
        @bridge.add(v_leading, @bridge.get(v_zh_hans.val, @bridge.text(v_core))),
        v_trailing,
      )
    }
    for item_5123 in @bridge.entries(v_templates.val) {
      let v_template : @bridge.V = item_5123
      let v_match : Ref[@bridge.V] = Ref(@bridge.missing)
      v_match.val = @bridge.call(v_core, "match", [
        @bridge.get(v_template, "regex"),
      ])
      if @bridge.truth(v_match.val) {
        return @bridge.add(
          @bridge.add(
            v_leading,
            @bridge.invoke(v_format_message.val, [
              @bridge.get(v_template, "target"),
              @bridge.call(
                @bridge.environment(bindings, "Object"),
                "fromEntries",
                [
                  @bridge.call(@bridge.get(v_template, "names"), "map", [
                    @bridge.value((v_name : @bridge.V, v_index : @bridge.V) => {
                      @bridge.list([
                        v_name,
                        @bridge.get(
                          v_match.val,
                          @bridge.text(@bridge.add(v_index, @bridge.value(1))),
                        ),
                      ])
                    }),
                  ]),
                ],
              ),
            ]),
          ),
          v_trailing,
        )
      }
    }
    return v_text
  })
  v_translate_attribute.val = @bridge.value((v_text : @bridge.V) => {
    return @bridge.invoke(v_translate_text.val, [v_text])
  })
  v_translate_keyed_element.val = @bridge.value((v_element : @bridge.V) => {
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_element, "tagName"),
              @bridge.value("OPTION"),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_element, "hasAttribute", [@bridge.value("value")]),
              ),
            )
          },
        ),
      ) {
      @bridge.put(v_element, "value", @bridge.get(v_element, "textContent"))
      |> ignore
    }
    let mut v_params : @bridge.V = @bridge.object([])
    match
      @bridge.attempt(() => {
        ({
          v_params = @bridge.call(
            @bridge.environment(bindings, "JSON"),
            "parse",
            [
              @bridge.alternative(
                @bridge.call(v_element, "getAttribute", [
                  @bridge.value("data-i18n-params"),
                ]),
                () => @bridge.value("{}"),
              ),
            ],
          )
          v_params
        })
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    let v_key : @bridge.V = @bridge.call(v_element, "getAttribute", [
      @bridge.value("data-i18n"),
    ])
    if @bridge.truth(
        @bridge.and_then(v_key, () => {
          @bridge.call(@bridge.environment(bindings, "Object"), "hasOwn", [
            @bridge.get(bindings, "english"),
            v_key,
          ])
        }),
      ) {
      let v_value : @bridge.V = @bridge.invoke(v_message.val, [v_key, v_params])
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(@bridge.get(v_element, "textContent"), v_value),
          ),
        ) {
        @bridge.put(v_element, "textContent", v_value) |> ignore
      }
    }
    for item_5911 in @bridge.entries(v_attributes.val) {
      let v_attribute : @bridge.V = item_5911
      let v_key : @bridge.V = @bridge.call(v_element, "getAttribute", [
        @bridge.add(@bridge.value("data-i18n-"), v_attribute),
      ])
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_key)), () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.environment(bindings, "Object"),
                  "hasOwn",
                  [@bridge.get(bindings, "english"), v_key],
                ),
              ),
            )
          }),
        ) {
        continue
      }
      let v_value : @bridge.V = @bridge.invoke(v_message.val, [v_key, v_params])
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.call(v_element, "getAttribute", [v_attribute]),
              v_value,
            ),
          ),
        ) {
        @bridge.call(v_element, "setAttribute", [v_attribute, v_value])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_translate.val = @bridge.value((v_root : @bridge.V) => {
    if @bridge.truth(
        @bridge.method_if(v_root, "closest", [v_content_selector.val]),
      ) {
      return @bridge.missing
    }
    for
      item_6277 in @bridge.entries(
        @bridge.list(
          @bridge.spread([
            @bridge.list([v_root]),
            @bridge.call(@bridge.environment(bindings, "Array"), "from", [
              @bridge.alternative(
                @bridge.method_if(v_root, "querySelectorAll", [
                  v_keyed_selector.val,
                ]),
                () => @bridge.list([]),
              ),
            ]),
          ]),
        ),
      ) {
      let v_element : @bridge.V = item_6277
      if @bridge.truth(
          @bridge.and_then(
            @bridge.method_if(v_element, "matches", [v_keyed_selector.val]),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_element, "closest", [v_content_selector.val]),
                ),
              )
            },
          ),
        ) {
        @bridge.invoke(v_translate_keyed_element.val, [v_element]) |> ignore
      }
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.invoke(v_selected_locale.val, []),
            @bridge.value("zh-Hans"),
          ),
        ),
      ) {
      return @bridge.missing
    }
    let v_walker : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createTreeWalker",
      [
        v_root,
        @bridge.get(@bridge.environment(bindings, "NodeFilter"), "SHOW_TEXT"),
        @bridge.object([
          (
            "acceptNode",
            @bridge.value((v_node : @bridge.V) => {
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.call(
                      @bridge.construct(
                        @bridge.environment(bindings, "RegExp"),
                        [@bridge.value("\\S"), @bridge.value("")],
                      ),
                      "test",
                      [
                        @bridge.alternative(@bridge.get(v_node, "nodeValue"), () => {
                          @bridge.value("")
                        }),
                      ],
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.method_if(
                            @bridge.get(v_node, "parentElement"),
                            "closest",
                            [
                              @bridge.add(
                                v_content_selector.val,
                                @bridge.value(
                                  ",textarea,[data-i18n]:not([data-i18n=\"\"])",
                                ),
                              ),
                            ],
                          ),
                        ),
                      )
                    },
                  ),
                ) {
                @bridge.get(
                  @bridge.environment(bindings, "NodeFilter"),
                  "FILTER_ACCEPT",
                )
              } else {
                @bridge.get(
                  @bridge.environment(bindings, "NodeFilter"),
                  "FILTER_REJECT",
                )
              }
            }),
          ),
        ]),
      ],
    )
    let v_nodes : @bridge.V = @bridge.list([])
    while @bridge.truth(@bridge.call(v_walker, "nextNode", [])) {
      @bridge.call(v_nodes, "push", [@bridge.get(v_walker, "currentNode")])
      |> ignore
    }
    for item_6887 in @bridge.entries(v_nodes) {
      let v_node : @bridge.V = item_6887
      let v_value : @bridge.V = @bridge.invoke(v_translate_text.val, [
        @bridge.get(v_node, "nodeValue"),
      ])
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(@bridge.get(v_node, "nodeValue"), v_value),
          ),
        ) {
        let v_parent : @bridge.V = @bridge.get(v_node, "parentElement")
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_parent, "tagName"),
                  @bridge.value("OPTION"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(v_parent, "hasAttribute", [
                      @bridge.value("value"),
                    ]),
                  ),
                )
              },
            ),
          ) {
          @bridge.put(v_parent, "value", @bridge.get(v_parent, "textContent"))
          |> ignore
        }
        @bridge.put(v_node, "nodeValue", v_value) |> ignore
      }
    }
    let v_selector : @bridge.V = @bridge.call(
      @bridge.call(v_attributes.val, "map", [
        @bridge.value((v_attribute : @bridge.V) => {
          @bridge.value("[" + @bridge.text(v_attribute) + "]")
        }),
      ]),
      "join",
      [@bridge.value(",")],
    )
    for
      item_7262 in @bridge.entries(
        @bridge.list(
          @bridge.spread([
            @bridge.list([v_root]),
            @bridge.call(@bridge.environment(bindings, "Array"), "from", [
              @bridge.alternative(
                @bridge.method_if(v_root, "querySelectorAll", [v_selector]),
                () => @bridge.list([]),
              ),
            ]),
          ]),
        ),
      ) {
      let v_element : @bridge.V = item_7262
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(@bridge.get(v_element, "getAttribute")),
            ),
            () => @bridge.call(v_element, "closest", [v_content_selector.val]),
          ),
        ) {
        continue
      }
      for item_7418 in @bridge.entries(v_attributes.val) {
        let v_attribute : @bridge.V = item_7418
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_element, "hasAttribute", [v_attribute]),
                ),
              ),
              () => {
                @bridge.call(v_element, "hasAttribute", [
                  @bridge.add(@bridge.value("data-i18n-"), v_attribute),
                ])
              },
            ),
          ) {
          continue
        }
        if @bridge.truth(
            @bridge.method_if(
              @bridge.method_if(
                @bridge.call(v_element, "getAttribute", [
                  @bridge.value("data-i18n-preserve"),
                ]),
                "split",
                [
                  @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                    @bridge.value("\\s+"),
                    @bridge.value(""),
                  ]),
                ],
              ),
              "includes",
              [v_attribute],
            ),
          ) {
          continue
        }
        let v_value : @bridge.V = @bridge.invoke(v_translate_attribute.val, [
          @bridge.call(v_element, "getAttribute", [v_attribute]),
        ])
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.call(v_element, "getAttribute", [v_attribute]),
                v_value,
              ),
            ),
          ) {
          @bridge.call(v_element, "setAttribute", [v_attribute, v_value])
          |> ignore
        }
      }
    }
    @bridge.missing
  })
  v_mount_selector.val = @bridge.value(() => {
    if @bridge.truth(@bridge.get(v_language_control.val, "isConnected")) &&
      @bridge.truth(
        @bridge.method_if(
          @bridge.get(v_language_control.val, "parentElement"),
          "matches",
          [@bridge.value(".work-tools-options")],
        ),
      ) {
      return @bridge.missing
    }
    let v_host : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "querySelector",
      [@bridge.value(".work-tools-options")],
    )
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(v_host, () => v_language_control.val),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_language_control.val, "parentElement"),
                v_host,
              ),
            )
          },
        ),
      ) {
      @bridge.call(v_host, "append", [v_language_control.val]) |> ignore
    }
    @bridge.missing
  })
  v_install_selector.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.call(
          @bridge.environment(bindings, "document"),
          "getElementById",
          [@bridge.value("moonsuite-language")],
        ),
      ) {
      return @bridge.missing
    }
    let v_label : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [@bridge.value("label")],
    )
    @bridge.put(v_label, "id", @bridge.value("moonsuite-language")) |> ignore
    let v_title : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.invoke(v_selected_locale.val, []),
            @bridge.value("zh-Hans"),
          ),
        ),
      ) {
      @bridge.value("界面语言")
    } else {
      @bridge.value("Interface language")
    }
    @bridge.call(v_label, "setAttribute", [@bridge.value("aria-label"), v_title])
    |> ignore
    let v_caption : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [@bridge.value("span")],
    )
    @bridge.put(v_caption, "textContent", v_title) |> ignore
    @bridge.call(v_label, "append", [v_caption]) |> ignore
    let v_select : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [@bridge.value("select")],
    )
    @bridge.call(v_select, "setAttribute", [
      @bridge.value("aria-label"),
      v_title,
    ])
    |> ignore
    for
      item_8532 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("system"),
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.invoke(v_selected_locale.val, []),
                    @bridge.value("zh-Hans"),
                  ),
                ),
              ) {
              @bridge.value("系统语言")
            } else {
              @bridge.value("System language")
            },
          ]),
          @bridge.list([@bridge.value("en-US"), @bridge.value("English")]),
          @bridge.list([@bridge.value("zh-Hans"), @bridge.value("简体中文")]),
        ]),
      ) {
      let group_8543 : @bridge.V = item_8532
      let v_value : @bridge.V = @bridge.get(group_8543, "0")
      let v_text : @bridge.V = @bridge.get(group_8543, "1")
      let v_option : @bridge.V = @bridge.call(
        @bridge.environment(bindings, "document"),
        "createElement",
        [@bridge.value("option")],
      )
      @bridge.put(v_option, "value", v_value) |> ignore
      @bridge.put(v_option, "textContent", v_text) |> ignore
      @bridge.call(v_select, "append", [v_option]) |> ignore
    }
    @bridge.put(
      v_select,
      "value",
      @bridge.invoke(v_selected_preference.val, []),
    )
    |> ignore
    @bridge.call(v_select, "addEventListener", [
      @bridge.value("change"),
      @bridge.value(() => {
        @bridge.invoke(v_store_locale.val, [@bridge.get(v_select, "value")])
      }),
    ])
    |> ignore
    @bridge.call(v_label, "append", [v_select]) |> ignore
    ({
      v_language_control.val = v_label
      v_language_control.val
    })
    |> ignore
    @bridge.call(
      @bridge.get(@bridge.environment(bindings, "document"), "body"),
      "append",
      [v_label],
    )
    |> ignore
    @bridge.invoke(v_mount_selector.val, []) |> ignore
    @bridge.missing
  })
  v_boot.val = @bridge.value(() => {
    @bridge.put(
      @bridge.get(@bridge.environment(bindings, "document"), "documentElement"),
      "lang",
      @bridge.invoke(v_selected_locale.val, []),
    )
    |> ignore
    @bridge.put(
      @bridge.get(@bridge.environment(bindings, "document"), "documentElement"),
      "dir",
      @bridge.value("ltr"),
    )
    |> ignore
    @bridge.put(
      @bridge.environment(bindings, "window"),
      "name",
      @bridge.add(
        v__w_i_n_d_o_w__n_a_m_e__p_r_e_f_i_x.val,
        @bridge.invoke(v_selected_preference.val, []),
      ),
    )
    |> ignore
    @bridge.invoke(v_translate.val, [
      @bridge.get(@bridge.environment(bindings, "document"), "body"),
    ])
    |> ignore
    @bridge.invoke(v_install_selector.val, []) |> ignore
    @bridge.call(
      @bridge.construct(@bridge.environment(bindings, "MutationObserver"), [
        @bridge.value((v_records : @bridge.V) => {
          let v_roots : @bridge.V = @bridge.construct(
            @bridge.environment(bindings, "Set"),
            [],
          )
          for item_9292 in @bridge.entries(v_records) {
            let v_record : @bridge.V = item_9292
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_record, "type"),
                    @bridge.value("childList"),
                  ),
                ),
              ) {
              for
                item_9363 in @bridge.entries(
                  @bridge.get(v_record, "addedNodes"),
                ) {
                let v_node : @bridge.V = item_9363
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_node, "nodeType"),
                        @bridge.get(
                          @bridge.environment(bindings, "Node"),
                          "ELEMENT_NODE",
                        ),
                      ),
                    ),
                  ) {
                  @bridge.call(v_roots, "add", [v_node]) |> ignore
                } else if @bridge.truth(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_node, "nodeType"),
                          @bridge.get(
                            @bridge.environment(bindings, "Node"),
                            "TEXT_NODE",
                          ),
                        ),
                      ),
                      () => @bridge.get(v_node, "parentElement"),
                    ),
                  ) {
                  @bridge.call(v_roots, "add", [
                    @bridge.get(v_node, "parentElement"),
                  ])
                  |> ignore
                }
              }
            }
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_record, "type"),
                      @bridge.value("characterData"),
                    ),
                  ),
                  () => {
                    @bridge.get(
                      @bridge.get(v_record, "target"),
                      "parentElement",
                    )
                  },
                ),
              ) {
              @bridge.call(v_roots, "add", [
                @bridge.get(@bridge.get(v_record, "target"), "parentElement"),
              ])
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_record, "type"),
                    @bridge.value("attributes"),
                  ),
                ),
              ) {
              @bridge.call(v_roots, "add", [@bridge.get(v_record, "target")])
              |> ignore
            }
          }
          for item_9767 in @bridge.entries(v_roots) {
            let v_root : @bridge.V = item_9767
            if @bridge.truth(@bridge.get(v_root, "isConnected")) {
              @bridge.invoke(v_translate.val, [v_root]) |> ignore
            }
          }
          @bridge.invoke(v_mount_selector.val, []) |> ignore
          @bridge.missing
        }),
      ]),
      "observe",
      [
        @bridge.get(@bridge.environment(bindings, "document"), "body"),
        @bridge.object([
          ("childList", @bridge.value(true)),
          ("characterData", @bridge.value(true)),
          ("attributes", @bridge.value(true)),
          ("subtree", @bridge.value(true)),
          (
            "attributeFilter",
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.environment(bindings, "Array"), "from", [
                  v_attributes.val,
                ]),
                @bridge.list([@bridge.value("data-i18n")]),
                @bridge.list([@bridge.value("data-i18n-params")]),
                @bridge.list([@bridge.value("data-i18n-preserve")]),
                @bridge.call(@bridge.environment(bindings, "Array"), "from", [
                  @bridge.call(v_attributes.val, "map", [
                    @bridge.value((v_attribute : @bridge.V) => {
                      @bridge.add(@bridge.value("data-i18n-"), v_attribute)
                    }),
                  ]),
                ]),
              ]),
            ),
          ),
        ]),
      ],
    )
    |> ignore
    @bridge.missing
  })
  v_catalogs.val = @bridge.object([
    ("en-US", @bridge.get(bindings, "english")),
    ("zh-Hans", @bridge.get(bindings, "chinese")),
  ])
  v_zh_hans.val = @bridge.call(
    @bridge.environment(bindings, "Object"),
    "fromEntries",
    [
      @bridge.call(
        @bridge.call(@bridge.environment(bindings, "Object"), "keys", [
          @bridge.get(bindings, "english"),
        ]),
        "map",
        [
          @bridge.value((v_key : @bridge.V) => {
            @bridge.list([
              @bridge.get(@bridge.get(bindings, "english"), @bridge.text(v_key)),
              @bridge.get(@bridge.get(bindings, "chinese"), @bridge.text(v_key)),
            ])
          }),
        ],
      ),
    ],
  )
  v__c_o_o_k_i_e.val = @bridge.value("moonsuite_interface_locale")
  v__s_t_o_r_a_g_e.val = @bridge.value("moonsuite.interfaceLocale")
  v__w_i_n_d_o_w__n_a_m_e__p_r_e_f_i_x.val = @bridge.value("moonsuite-locale:")
  v_valid_preferences.val = @bridge.construct(
    @bridge.environment(bindings, "Set"),
    [
      @bridge.list([
        @bridge.value("system"),
        @bridge.value("en-US"),
        @bridge.value("zh-Hans"),
      ]),
    ],
  )
  v_attributes.val = @bridge.list([
    @bridge.value("placeholder"),
    @bridge.value("title"),
    @bridge.value("aria-label"),
    @bridge.value("data-tooltip"),
  ])
  v_keyed_selector.val = @bridge.call(
    @bridge.list(
      @bridge.spread([
        @bridge.list([@bridge.value("[data-i18n]")]),
        @bridge.call(@bridge.environment(bindings, "Array"), "from", [
          @bridge.call(v_attributes.val, "map", [
            @bridge.value((v_attribute : @bridge.V) => {
              @bridge.value("[data-i18n-" + @bridge.text(v_attribute) + "]")
            }),
          ]),
        ]),
      ]),
    ),
    "join",
    [@bridge.value(",")],
  )
  v_content_selector.val = @bridge.call(
    @bridge.list([
      @bridge.value("[data-i18n-scope=\"content\"]"),
      @bridge.value("[data-i18n-scope=\"technical\"]"),
      @bridge.value("[translate=\"no\"]"),
      @bridge.value("script"),
      @bridge.value("style"),
      @bridge.value("code"),
      @bridge.value("pre"),
      @bridge.value("[contenteditable=\"true\"]"),
      @bridge.value(".office-supported-preview"),
      @bridge.value(".document-preview"),
      @bridge.value(".markdown-body"),
      @bridge.value(".chat-message-content"),
      @bridge.value(".mooncode-message-body"),
      @bridge.value(".wiki-chat-message > p"),
      @bridge.value(".mooncode-message-content"),
      @bridge.value(".mooncode-transcript-content"),
      @bridge.value(".work-book-option"),
      @bridge.value(".desk-workspace-name"),
      @bridge.value(".desk-entry-name"),
      @bridge.value(".desk-workspace-row strong"),
      @bridge.value(".pack-card-identity h2"),
      @bridge.value(".desk-file-name:not([data-i18n-scope=\"interface\"])"),
      @bridge.value(".folder-label:not([data-i18n-scope=\"interface\"])"),
      @bridge.value(".mooncode-session strong"),
      @bridge.value(".wiki-chat-header h2:not([data-i18n-scope=\"interface\"])"),
      @bridge.value(
        ".wiki-viewer-header h2:not([data-i18n-scope=\"interface\"])",
      ),
      @bridge.value("select[name=\"skill-file\"] option"),
      @bridge.value("[data-mooncode-control=\"model\"] option"),
      @bridge.value(".xterm"),
      @bridge.value(".coding-setup-presets strong"),
      @bridge.value(".coding-setup-presets article > div > p"),
      @bridge.value(".coding-setup-knowledge-hit strong"),
      @bridge.value(".coding-setup-knowledge-hit > p"),
    ]),
    "join",
    [@bridge.value(",")],
  )
  v_templates.val = @bridge.call(
    @bridge.call(
      @bridge.call(
        @bridge.call(@bridge.environment(bindings, "Object"), "keys", [
          @bridge.get(bindings, "english"),
        ]),
        "filter",
        [
          @bridge.value((v_key : @bridge.V) => {
            @bridge.and_then(
              @bridge.value(
                !@bridge.equal(v_key, @bridge.value("pack.open_app")),
              ),
              () => {
                @bridge.call(
                  @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                    @bridge.value("\\{[A-Za-z][A-Za-z0-9_]*\\}"),
                    @bridge.value(""),
                  ]),
                  "test",
                  [
                    @bridge.get(
                      @bridge.get(bindings, "english"),
                      @bridge.text(v_key),
                    ),
                  ],
                )
              },
            )
          }),
        ],
      ),
      "sort",
      [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.value(
            @bridge.number(
              @bridge.get(
                @bridge.call(
                  @bridge.get(
                    @bridge.get(bindings, "english"),
                    @bridge.text(v_b),
                  ),
                  "replace",
                  [
                    @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                      @bridge.value("\\{[^}]+\\}"),
                      @bridge.value("g"),
                    ]),
                    @bridge.value(""),
                  ],
                ),
                "length",
              ),
            ) -
            @bridge.number(
              @bridge.get(
                @bridge.call(
                  @bridge.get(
                    @bridge.get(bindings, "english"),
                    @bridge.text(v_a),
                  ),
                  "replace",
                  [
                    @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                      @bridge.value("\\{[^}]+\\}"),
                      @bridge.value("g"),
                    ]),
                    @bridge.value(""),
                  ],
                ),
                "length",
              ),
            ),
          )
        }),
      ],
    ),
    "map",
    [
      @bridge.value((v_key : @bridge.V) => {
        @bridge.invoke(v_compile_template.val, [
          @bridge.get(@bridge.get(bindings, "english"), @bridge.text(v_key)),
          @bridge.get(@bridge.get(bindings, "chinese"), @bridge.text(v_key)),
        ])
      }),
    ],
  )
  v_language_control.val = @bridge.missing
  @bridge.put(
    @bridge.environment(bindings, "window"),
    "MoonSuiteI18n",
    @bridge.call(@bridge.environment(bindings, "Object"), "freeze", [
      @bridge.object([
        ("locale", v_selected_locale.val),
        ("preference", v_selected_preference.val),
        ("message", v_message.val),
        ("translate", v_translate.val),
        (
          "text",
          @bridge.value((v_value : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.invoke(v_selected_locale.val, []),
                    @bridge.value("zh-Hans"),
                  ),
                ),
              ) {
              @bridge.invoke(v_translate_text.val, [v_value])
            } else {
              v_value
            }
          }),
        ),
      ]),
    ]),
  )
  |> ignore
  if @bridge.truth(
      @bridge.value(
        @bridge.equal(
          @bridge.get(@bridge.environment(bindings, "document"), "readyState"),
          @bridge.value("loading"),
        ),
      ),
    ) {
    @bridge.call(
      @bridge.environment(bindings, "document"),
      "addEventListener",
      [
        @bridge.value("DOMContentLoaded"),
        v_boot.val,
        @bridge.object([("once", @bridge.value(true))]),
      ],
    )
    |> ignore
  } else {
    @bridge.invoke(v_boot.val, []) |> ignore
  }
  // Return instance-local diagnostics only to an explicitly supplied observer.
  let observer = @bridge.get(bindings, "observe")
  if @bridge.present(observer) {
    @bridge.invoke(observer, [
      @bridge.object([
        ("message", v_message.val),
        ("translateText", v_translate_text.val),
        ("translateAttribute", v_translate_attribute.val),
        ("storeLocale", v_store_locale.val),
        ("selectedLocale", v_selected_locale.val),
      ]),
    ])
    |> ignore
  }

  @bridge.object([])
}
