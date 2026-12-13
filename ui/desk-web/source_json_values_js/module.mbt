///|
/// ui/rabbita-desk/source-json-values.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v__j_s_o_n__v_a_l_u_e__l_i_m_i_t_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_parse_json_document : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_json_pointer_tokens : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_resolve_json_pointer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_json_child_pointers : Ref[@bridge.V] = Ref(@bridge.missing)
  v_parse_json_document.val = @bridge.value((v_text : @bridge.V) => {
    let v_value : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_text, "length"),
            @bridge.get(v__j_s_o_n__v_a_l_u_e__l_i_m_i_t_s.val, "characters"),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("JSON explorer unavailable above 120,000 UTF-16 units."),
        ]),
      )
    }
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(v_index, @bridge.get(v_text, "length"), "<"),
              ),
            ) {
        let v_unit : @bridge.V = @bridge.call(v_text, "charCodeAt", [v_index])
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(@bridge.compare(v_unit, @bridge.value(55296), ">=")),
              () => {
                @bridge.value(
                  @bridge.compare(v_unit, @bridge.value(56319), "<="),
                )
              },
            ),
          ) {
          let v_next : @bridge.V = @bridge.call(v_text, "charCodeAt", [
            @bridge.add(v_index, @bridge.value(1)),
          ])
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.compare(v_next, @bridge.value(56320), ">="),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(v_next, @bridge.value(57343), "<="),
                      )
                    },
                  ),
                ),
              ),
            ) {
            return @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value(
                  "Unpaired Unicode surrogate at UTF-16 offset " +
                  @bridge.text(v_index) +
                  ". Use a JSON Unicode escape.",
                ),
              ]),
            )
          }
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
        } else if @bridge.truth(
            @bridge.and_then(
              @bridge.value(@bridge.compare(v_unit, @bridge.value(56320), ">=")),
              () => {
                @bridge.value(
                  @bridge.compare(v_unit, @bridge.value(57343), "<="),
                )
              },
            ),
          ) {
          return @bridge.throw_error(
            @bridge.construct(@bridge.global("Error"), [
              @bridge.value(
                "Unpaired Unicode surrogate at UTF-16 offset " +
                @bridge.text(v_index) +
                ". Use a JSON Unicode escape.",
              ),
            ]),
          )
        }
        ({
          v_index = @bridge.add(v_index, @bridge.value(1))
          v_index
        })
        |> ignore
      }
    }
    let mut v_offset : @bridge.V = @bridge.value(0)
    let mut v_nodes : @bridge.V = @bridge.value(0)
    let v_fail : @bridge.V = @bridge.value((v_message : @bridge.V) => {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "" +
            @bridge.text(v_message) +
            " at UTF-16 offset " +
            @bridge.text(v_offset) +
            ".",
          ),
        ]),
      )
    })
    let v_whitespace : @bridge.V = @bridge.value(() => {
      while @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(v_offset, @bridge.get(v_text, "length"), "<"),
                ),
                () => {
                  @bridge.call(
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("[ \\t\\r\\n]"),
                      @bridge.value(""),
                    ]),
                    "test",
                    [@bridge.get(v_text, @bridge.text(v_offset))],
                  )
                },
              ),
            ) {
        ({
          v_offset = @bridge.add(v_offset, @bridge.value(1))
          v_offset
        })
        |> ignore
      }
      @bridge.missing
    })
    let v_string : @bridge.V = @bridge.value(() => {
      let v_start : @bridge.V = {
        let prior = v_offset
        ({
          v_offset = @bridge.add(v_offset, @bridge.value(1))
          v_offset
        })
        |> ignore
        prior
      }
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(v_offset, @bridge.get(v_text, "length"), "<"),
              ),
            ) {
        let v_char : @bridge.V = @bridge.get(
          v_text,
          @bridge.text(
            {
              let prior = v_offset
              ({
                v_offset = @bridge.add(v_offset, @bridge.value(1))
                v_offset
              })
              |> ignore
              prior
            },
          ),
        )
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_char, @bridge.value("\""))),
          ) {
          match
            @bridge.attempt(() => {
              return Some(
                @bridge.call(@bridge.global("JSON"), "parse", [
                  @bridge.call(v_text, "slice", [v_start, v_offset]),
                ]),
              )
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) =>
              @bridge.invoke(v_fail, [@bridge.value("Invalid JSON string")])
              |> ignore
          }
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_char, @bridge.value("\\"))),
          ) {
          ({
            v_offset = @bridge.add(v_offset, @bridge.value(1))
            v_offset
          })
          |> ignore
        } else if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.call(v_char, "charCodeAt", [@bridge.value(0)]),
                @bridge.value(32),
                "<",
              ),
            ),
          ) {
          @bridge.invoke(v_fail, [@bridge.value("Unescaped control character")])
          |> ignore
        }
      }
      @bridge.invoke(v_fail, [@bridge.value("Unterminated JSON string")])
      |> ignore
      @bridge.missing
    })
    v_value.val = @bridge.value((v_depth : @bridge.V) => {
      @bridge.invoke(v_whitespace, []) |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              {
                v_nodes = @bridge.add(v_nodes, @bridge.value(1))
                v_nodes
              },
              @bridge.get(v__j_s_o_n__v_a_l_u_e__l_i_m_i_t_s.val, "nodes"),
              ">",
            ),
          ),
        ) {
        @bridge.invoke(v_fail, [
          @bridge.value("JSON explorer exceeds 10,000 values"),
        ])
        |> ignore
      }
      let v_start : @bridge.V = v_offset
      let v_char : @bridge.V = @bridge.get(v_text, @bridge.text(v_offset))
      let mut v_type : @bridge.V = @bridge.missing
      let v_children : @bridge.V = @bridge.list([])
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(@bridge.equal(v_char, @bridge.value("{"))),
            () => @bridge.value(@bridge.equal(v_char, @bridge.value("["))),
          ),
        ) {
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                v_depth,
                @bridge.get(v__j_s_o_n__v_a_l_u_e__l_i_m_i_t_s.val, "depth"),
                ">=",
              ),
            ),
          ) {
          @bridge.invoke(v_fail, [
            @bridge.value("JSON explorer exceeds 64 nested containers"),
          ])
          |> ignore
        }
        ({
          v_type = if @bridge.truth(
              @bridge.value(@bridge.equal(v_char, @bridge.value("{"))),
            ) {
            @bridge.value("object")
          } else {
            @bridge.value("array")
          }
          v_type
        })
        |> ignore
        let v_close : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_char, @bridge.value("{"))),
          ) {
          @bridge.value("}")
        } else {
          @bridge.value("]")
        }
        ({
          v_offset = @bridge.add(v_offset, @bridge.value(1))
          v_offset
        })
        |> ignore
        @bridge.invoke(v_whitespace, []) |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_text, @bridge.text(v_offset)),
                v_close,
              ),
            ),
          ) {
          while @bridge.truth(@bridge.value(true)) {
            let v_member_start : @bridge.V = v_offset
            let mut v_key : @bridge.V = @bridge.invoke(
              @bridge.global("String"),
              [@bridge.get(v_children, "length")],
            )
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_type, @bridge.value("object"))),
              ) {
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_text, @bridge.text(v_offset)),
                      @bridge.value("\""),
                    ),
                  ),
                ) {
                @bridge.invoke(v_fail, [@bridge.value("Expected an object key")])
                |> ignore
              }
              ({
                v_key = @bridge.invoke(v_string, [])
                v_key
              })
              |> ignore
              @bridge.invoke(v_whitespace, []) |> ignore
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        v_text,
                        @bridge.text(
                          {
                            let prior = v_offset
                            ({
                              v_offset = @bridge.add(v_offset, @bridge.value(1))
                              v_offset
                            })
                            |> ignore
                            prior
                          },
                        ),
                      ),
                      @bridge.value(":"),
                    ),
                  ),
                ) {
                @bridge.invoke(v_fail, [@bridge.value("Expected a colon")])
                |> ignore
              }
            }
            @bridge.call(v_children, "push", [
              @bridge.object([
                ("key", v_key),
                ("memberStart", v_member_start),
                (
                  "node",
                  @bridge.invoke(v_value.val, [
                    @bridge.add(v_depth, @bridge.value(1)),
                  ]),
                ),
              ]),
            ])
            |> ignore
            @bridge.invoke(v_whitespace, []) |> ignore
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_text, @bridge.text(v_offset)),
                    @bridge.value(","),
                  ),
                ),
              ) {
              break
            }
            ({
              v_offset = @bridge.add(v_offset, @bridge.value(1))
              v_offset
            })
            |> ignore
            @bridge.invoke(v_whitespace, []) |> ignore
          }
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  v_text,
                  @bridge.text(
                    {
                      let prior = v_offset
                      ({
                        v_offset = @bridge.add(v_offset, @bridge.value(1))
                        v_offset
                      })
                      |> ignore
                      prior
                    },
                  ),
                ),
                v_close,
              ),
            ),
          ) {
          @bridge.invoke(v_fail, [
            @bridge.value("Expected " + @bridge.text(v_close) + ""),
          ])
          |> ignore
        }
      } else if @bridge.truth(
          @bridge.value(@bridge.equal(v_char, @bridge.value("\""))),
        ) {
        ({
          v_type = @bridge.value("string")
          v_type
        })
        |> ignore
        @bridge.invoke(v_string, []) |> ignore
      } else {
        let v_token : @bridge.V = @bridge.get(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "^(?:true|false|null|-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?)",
              ),
              @bridge.value(""),
            ]),
            "exec",
            [@bridge.call(v_text, "slice", [v_offset])],
          ),
          @bridge.text(@bridge.value(0)),
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_token))) {
          @bridge.invoke(v_fail, [@bridge.value("Expected a JSON value")])
          |> ignore
        }
        ({
          v_type = if @bridge.truth(
              @bridge.value(@bridge.equal(v_token, @bridge.value("null"))),
            ) {
            @bridge.value("null")
          } else if @bridge.truth(
              @bridge.alternative(
                @bridge.value(@bridge.equal(v_token, @bridge.value("true"))),
                () => {
                  @bridge.value(@bridge.equal(v_token, @bridge.value("false")))
                },
              ),
            ) {
            @bridge.value("boolean")
          } else {
            @bridge.value("number")
          }
          v_type
        })
        |> ignore
        ({
          v_offset = @bridge.add(v_offset, @bridge.get(v_token, "length"))
          v_offset
        })
        |> ignore
      }
      return @bridge.object([
        ("type", v_type),
        ("start", v_start),
        ("end", v_offset),
        ("children", v_children),
      ])
    })
    let v_root : @bridge.V = @bridge.invoke(v_value.val, [@bridge.value(0)])
    @bridge.invoke(v_whitespace, []) |> ignore
    if @bridge.truth(
        @bridge.value(!@bridge.equal(v_offset, @bridge.get(v_text, "length"))),
      ) {
      @bridge.invoke(v_fail, [
        @bridge.value("Unexpected content after JSON value"),
      ])
      |> ignore
    }
    return v_root
  })
  v_json_pointer_tokens.val = @bridge.value((v_pointer : @bridge.V) => {
    if @bridge.truth(@bridge.value(@bridge.equal(v_pointer, @bridge.value("")))) {
      return @bridge.list([])
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(v_pointer, "startsWith", [@bridge.value("/")]),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "A JSON Pointer is empty for the root, or starts with /. URI fragments are not supported.",
          ),
        ]),
      )
    }
    return @bridge.call(
      @bridge.call(
        @bridge.call(v_pointer, "slice", [@bridge.value(1)]),
        "split",
        [@bridge.value("/")],
      ),
      "map",
      [
        @bridge.value((v_token : @bridge.V) => {
          if @bridge.truth(
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("~(?:[^01]|$)"),
                  @bridge.value(""),
                ]),
                "test",
                [v_token],
              ),
            ) {
            return @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value(
                  "Use ~0 for a tilde and ~1 for a slash in JSON Pointer keys.",
                ),
              ]),
            )
          }
          return @bridge.call(
            @bridge.call(v_token, "replace", [
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("~1"),
                @bridge.value("g"),
              ]),
              @bridge.value("/"),
            ]),
            "replace",
            [
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("~0"),
                @bridge.value("g"),
              ]),
              @bridge.value("~"),
            ],
          )
        }),
      ],
    )
  })
  v_resolve_json_pointer.val = @bridge.value((
    v_root : @bridge.V,
    v_pointer : @bridge.V,
  ) => {
    let mut v_node : @bridge.V = v_root
    for
      item_3905 in @bridge.entries(
        @bridge.invoke(v_json_pointer_tokens.val, [v_pointer]),
      ) {
      let v_token : @bridge.V = item_3905
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_node, "type"),
                @bridge.value("object"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_node, "type"),
                  @bridge.value("array"),
                ),
              )
            },
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value("This JSON Pointer continues through a scalar value."),
          ]),
        )
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(@bridge.get(v_node, "type"), @bridge.value("array")),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("^(?:0|[1-9]\\d*)$"),
                      @bridge.value(""),
                    ]),
                    "test",
                    [v_token],
                  ),
                ),
              )
            },
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "Array positions use zero-based integers without leading zeroes; - is not a value.",
            ),
          ]),
        )
      }
      let v_matches : @bridge.V = @bridge.call(
        @bridge.get(v_node, "children"),
        "filter",
        [
          @bridge.value((v_child : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_child, "key"), v_token))
          }),
        ],
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_matches, "length"))),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "JSON Pointer does not exist in the current draft. Choose Parent or Root to recover.",
            ),
          ]),
        )
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_matches, "length"),
              @bridge.value(1),
              ">",
            ),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "JSON Pointer is ambiguous because this object has duplicate keys. Inspect or export its parent.",
            ),
          ]),
        )
      }
      ({
        v_node = @bridge.get(
          @bridge.get(v_matches, @bridge.text(@bridge.value(0))),
          "node",
        )
        v_node
      })
      |> ignore
    }
    return v_node
  })
  v_json_child_pointers.val = @bridge.value((
    v_node : @bridge.V,
    v_pointer : @bridge.V,
  ) => {
    let v_counts : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    for item_4720 in @bridge.entries(@bridge.get(v_node, "children")) {
      let v_child : @bridge.V = item_4720
      @bridge.call(v_counts, "set", [
        @bridge.get(v_child, "key"),
        @bridge.add(
          @bridge.alternative(
            @bridge.call(v_counts, "get", [@bridge.get(v_child, "key")]),
            () => @bridge.value(0),
          ),
          @bridge.value(1),
        ),
      ])
      |> ignore
    }
    return @bridge.call(@bridge.get(v_node, "children"), "map", [
      @bridge.value((v_child : @bridge.V) => {
        let object_4848 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [object_4848, v_child])
        |> ignore
        @bridge.put(
          object_4848,
          "pointer",
          @bridge.value(
            "" +
            @bridge.text(v_pointer) +
            "/" +
            @bridge.text(
              @bridge.call(
                @bridge.call(@bridge.get(v_child, "key"), "replace", [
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
          ),
        )
        |> ignore
        @bridge.put(
          object_4848,
          "ambiguous",
          @bridge.value(
            @bridge.compare(
              @bridge.call(v_counts, "get", [@bridge.get(v_child, "key")]),
              @bridge.value(1),
              ">",
            ),
          ),
        )
        |> ignore
        object_4848
      }),
    ])
  })
  v__j_s_o_n__v_a_l_u_e__l_i_m_i_t_s.val = @bridge.call(
    @bridge.global("Object"),
    "freeze",
    [
      @bridge.object([
        ("characters", @bridge.value(120000)),
        ("nodes", @bridge.value(10000)),
        ("depth", @bridge.value(64)),
      ]),
    ],
  )
  @bridge.object([
    ("JSON_VALUE_LIMITS", v__j_s_o_n__v_a_l_u_e__l_i_m_i_t_s.val),
    ("parseJsonDocument", v_parse_json_document.val),
    ("jsonPointerTokens", v_json_pointer_tokens.val),
    ("resolveJsonPointer", v_resolve_json_pointer.val),
    ("jsonChildPointers", v_json_child_pointers.val),
  ])
}
