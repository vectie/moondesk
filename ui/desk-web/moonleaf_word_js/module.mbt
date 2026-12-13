///|
/// ui/rabbita-desk/moonleaf-word.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_read_word : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_hex : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_length : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_element : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_apply_style : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_math_node : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_formula : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_counter : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_next_label : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_word_image : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_word : Ref[@bridge.V] = Ref(@bridge.missing)
  // accepts archive bytes and returns only MoonLeaf's bounded display scene.
  v_read_word.val = @bridge.value((v_bytes : @bridge.V, v_signal : @bridge.V) => {
    @bridge.promise(() => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_bytes, "byteLength"))),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_bytes, "byteLength"),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(64)) *
                        @bridge.number(@bridge.value(1024)),
                      ),
                    ) *
                    @bridge.number(@bridge.value(1024)),
                  ),
                  ">",
                ),
              )
            },
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.global("Error"), [
            @bridge.value("Word input limit"),
          ]),
        )
      }
      @bridge.checked_method_if(v_signal, "throwIfAborted", []) |> ignore
      let v_worker : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "worker:./moonleaf-word-worker.js"),
        [],
      )
      let mut v_timer : @bridge.V = @bridge.missing
      let mut v_abort : @bridge.V = @bridge.missing
      {
        defer {
          @bridge.checked_call(v_worker, "terminate", []) |> ignore
          @bridge.checked_invoke(@bridge.global("clearTimeout"), [v_timer])
          |> ignore
          @bridge.checked_method_if(v_signal, "removeEventListener", [
            @bridge.value("abort"),
            v_abort,
          ])
          |> ignore
        }
        match
          @bridge.attempt_async(() => {
            let v_result : @bridge.V = @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V, v_reject : @bridge.V) => {
                  ({
                    v_timer = @bridge.invoke(@bridge.global("setTimeout"), [
                      @bridge.value(() => {
                        @bridge.invoke(v_reject, [
                          @bridge.invoke(@bridge.global("Error"), [
                            @bridge.value("Word preview timed out"),
                          ]),
                        ])
                      }),
                      @bridge.value(30000),
                    ])
                    v_timer
                  })
                  |> ignore
                  ({
                    v_abort = @bridge.value(() => {
                      @bridge.invoke(v_reject, [@bridge.get(v_signal, "reason")])
                    })
                    v_abort
                  })
                  |> ignore
                  @bridge.method_if(v_signal, "addEventListener", [
                    @bridge.value("abort"),
                    v_abort,
                    @bridge.object([("once", @bridge.value(true))]),
                  ])
                  |> ignore
                  @bridge.put(
                    v_worker,
                    "onerror",
                    @bridge.value(() => {
                      @bridge.invoke(v_reject, [
                        @bridge.invoke(@bridge.global("Error"), [
                          @bridge.value("Word preview failed"),
                        ]),
                      ])
                    }),
                  )
                  |> ignore
                  @bridge.put(
                    v_worker,
                    "onmessage",
                    @bridge.value((arg_0 : @bridge.V) => {
                      let group_821 : @bridge.V = arg_0
                      let v_data : @bridge.V = @bridge.get(group_821, "data")
                      @bridge.invoke(v_resolve, [v_data])
                    }),
                  )
                  |> ignore
                  @bridge.call(v_worker, "postMessage", [
                    v_bytes,
                    @bridge.list([v_bytes]),
                  ])
                  |> ignore
                  @bridge.missing
                }),
              ]),
            )
            return Some(
              @bridge.checked_call(@bridge.global("JSON"), "parse", [v_result]),
            )
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => return @bridge.invalid(failure)
        }
      }
      @bridge.missing
    })
  })
  v_apply_style.val = @bridge.value((v_node : @bridge.V, v_item : @bridge.V) => {
    let v_s : @bridge.V = @bridge.get(v_node, "style")
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_item, "kind"), @bridge.value("paragraph")),
        ),
      ) {
      if @bridge.truth(
          @bridge.call(
            @bridge.list([
              @bridge.value("left"),
              @bridge.value("center"),
              @bridge.value("right"),
              @bridge.value("both"),
              @bridge.value("justify"),
              @bridge.value("start"),
              @bridge.value("end"),
            ]),
            "includes",
            [@bridge.get(v_item, "align")],
          ),
        ) {
        @bridge.put(
          v_s,
          "textAlign",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "align"),
                  @bridge.value("both"),
                ),
              ),
            ) {
            @bridge.value("justify")
          } else {
            @bridge.get(v_item, "align")
          },
        )
        |> ignore
      }
      @bridge.put(
        v_s,
        "marginTop",
        @bridge.invoke(v_length.val, [@bridge.get(v_item, "before")]),
      )
      |> ignore
      @bridge.put(
        v_s,
        "marginBottom",
        @bridge.invoke(v_length.val, [@bridge.get(v_item, "after")]),
      )
      |> ignore
      @bridge.put(
        v_s,
        "marginLeft",
        @bridge.invoke(v_length.val, [@bridge.get(v_item, "left")]),
      )
      |> ignore
      @bridge.put(
        v_s,
        "marginRight",
        @bridge.invoke(v_length.val, [@bridge.get(v_item, "right")]),
      )
      |> ignore
      @bridge.put(
        v_s,
        "textIndent",
        @bridge.invoke(v_length.val, [
          if @bridge.truth(@bridge.get(v_item, "hanging")) {
            @bridge.value(-@bridge.number(@bridge.get(v_item, "hanging")))
          } else {
            @bridge.get(v_item, "first")
          },
        ]),
      )
      |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(@bridge.get(v_item, "line"), @bridge.value(0), ">"),
          ),
        ) {
        @bridge.put(
          v_s,
          "lineHeight",
          if @bridge.truth(
              @bridge.call(
                @bridge.list([@bridge.value("exact"), @bridge.value("atLeast")]),
                "includes",
                [@bridge.get(v_item, "rule")],
              ),
            ) {
            @bridge.invoke(v_length.val, [@bridge.get(v_item, "line")])
          } else {
            @bridge.invoke(@bridge.global("String"), [
              @bridge.call(@bridge.global("Math"), "min", [
                @bridge.value(10),
                @bridge.value(
                  @bridge.number(@bridge.get(v_item, "line")) /
                  @bridge.number(@bridge.value(240)),
                ),
              ]),
            ])
          },
        )
        |> ignore
      }
      return @bridge.missing
    }
    if @bridge.truth(@bridge.get(v_item, "bold")) {
      @bridge.put(v_s, "fontWeight", @bridge.value("bold")) |> ignore
    }
    if @bridge.truth(@bridge.get(v_item, "italic")) {
      @bridge.put(v_s, "fontStyle", @bridge.value("italic")) |> ignore
    }
    if @bridge.truth(
        @bridge.alternative(@bridge.get(v_item, "underline"), () => {
          @bridge.get(v_item, "strike")
        }),
      ) {
      @bridge.put(
        v_s,
        "textDecoration",
        @bridge.call(
          @bridge.call(
            @bridge.list([
              @bridge.and_then(@bridge.get(v_item, "underline"), () => {
                @bridge.value("underline")
              }),
              @bridge.and_then(@bridge.get(v_item, "strike"), () => {
                @bridge.value("line-through")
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
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.compare(@bridge.get(v_item, "size"), @bridge.value(0), ">"),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_item, "size"),
                @bridge.value(800),
                "<=",
              ),
            )
          },
        ),
      ) {
      @bridge.put(
        v_s,
        "fontSize",
        @bridge.add(
          @bridge.value(
            @bridge.number(@bridge.get(v_item, "size")) /
            @bridge.number(@bridge.value(2)),
          ),
          @bridge.value("pt"),
        ),
      )
      |> ignore
    }
    let v_fonts : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.list([@bridge.get(v_item, "font"), @bridge.get(v_item, "east")]),
        "filter",
        [
          @bridge.value((v_f : @bridge.V) => {
            @bridge.and_then(v_f, () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("[\"'\\\\;{}\\n\\r]"),
                      @bridge.value(""),
                    ]),
                    "test",
                    [v_f],
                  ),
                ),
              )
            })
          }),
        ],
      ),
      "map",
      [
        @bridge.value((v_f : @bridge.V) => {
          @bridge.add(
            @bridge.add(@bridge.value("\""), v_f),
            @bridge.value("\""),
          )
        }),
      ],
    )
    if @bridge.truth(@bridge.get(v_fonts, "length")) {
      @bridge.put(
        v_s,
        "fontFamily",
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_fonts]),
              @bridge.list([@bridge.value("serif")]),
            ]),
          ),
          "join",
          [@bridge.value(",")],
        ),
      )
      |> ignore
    }
    @bridge.put(
      v_s,
      "color",
      @bridge.invoke(v_hex.val, [@bridge.get(v_item, "color")]),
    )
    |> ignore
    @bridge.put(
      v_s,
      "backgroundColor",
      if @bridge.truth(
          @bridge.and_then(
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^[a-z]{3,24}$"),
                @bridge.value("i"),
              ]),
              "test",
              [
                @bridge.alternative(@bridge.get(v_item, "highlight"), () => {
                  @bridge.value("")
                }),
              ],
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_item, "highlight"),
                  @bridge.value("none"),
                ),
              )
            },
          ),
        ) {
        @bridge.get(v_item, "highlight")
      } else {
        @bridge.invoke(v_hex.val, [@bridge.get(v_item, "shade")])
      },
    )
    |> ignore
    @bridge.missing
  })
  v_math_node.val = @bridge.variadic(
    @bridge.value((all_args : @bridge.V) => {
      let v_tag : @bridge.V = @bridge.get(all_args, "0")
      let v_children : @bridge.V = @bridge.call(all_args, "slice", [
        @bridge.value(1),
      ])
      let v_el : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElementNS",
        [@bridge.value("http://www.w3.org/1998/Math/MathML"), v_tag],
      )
      @bridge.call(
        v_el,
        "append",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [v_children]),
        ]),
      )
      |> ignore
      return v_el
    }),
  )
  v_formula.val = @bridge.value((v_node : @bridge.V) => {
    let v_parts : @bridge.V = @bridge.alternative(
      @bridge.get(v_node, "children"),
      () => @bridge.list([]),
    )
    let v_field : @bridge.V = @bridge.value((v_name : @bridge.V) => {
      let v_part : @bridge.V = @bridge.call(v_parts, "find", [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_p, "kind"), v_name))
        }),
      ])
      return if @bridge.truth(v_part) {
        @bridge.invoke(v_formula.val, [v_part])
      } else {
        @bridge.invoke(v_math_node.val, [@bridge.value("mrow")])
      }
    })
    let v_op : @bridge.V = @bridge.value((v_text : @bridge.V) => {
      @bridge.invoke(v_math_node.val, [@bridge.value("mo"), v_text])
    })
    let checked_2904 = @bridge.get(v_node, "kind")
    if @bridge.equal(checked_2904, @bridge.value("text")) {
      return @bridge.invoke(v_math_node.val, [
        if @bridge.truth(
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^\\d+$"),
                @bridge.value(""),
              ]),
              "test",
              [@bridge.get(v_node, "text")],
            ),
          ) {
          @bridge.value("mn")
        } else if @bridge.truth(
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^\\p{L}$"),
                @bridge.value("u"),
              ]),
              "test",
              [@bridge.get(v_node, "text")],
            ),
          ) {
          @bridge.value("mi")
        } else {
          @bridge.value("mtext")
        },
        @bridge.get(v_node, "text"),
      ])
    } else if @bridge.equal(checked_2904, @bridge.value("f")) {
      return @bridge.invoke(v_math_node.val, [
        @bridge.value("mfrac"),
        @bridge.invoke(v_field, [@bridge.value("num")]),
        @bridge.invoke(v_field, [@bridge.value("den")]),
      ])
    } else if @bridge.equal(checked_2904, @bridge.value("sSup")) {
      return @bridge.invoke(v_math_node.val, [
        @bridge.value("msup"),
        @bridge.invoke(v_field, [@bridge.value("e")]),
        @bridge.invoke(v_field, [@bridge.value("sup")]),
      ])
    } else if @bridge.equal(checked_2904, @bridge.value("sSub")) {
      return @bridge.invoke(v_math_node.val, [
        @bridge.value("msub"),
        @bridge.invoke(v_field, [@bridge.value("e")]),
        @bridge.invoke(v_field, [@bridge.value("sub")]),
      ])
    } else if @bridge.equal(checked_2904, @bridge.value("sSubSup")) {
      return @bridge.invoke(v_math_node.val, [
        @bridge.value("msubsup"),
        @bridge.invoke(v_field, [@bridge.value("e")]),
        @bridge.invoke(v_field, [@bridge.value("sub")]),
        @bridge.invoke(v_field, [@bridge.value("sup")]),
      ])
    } else if @bridge.equal(checked_2904, @bridge.value("rad")) {
      return if @bridge.truth(
          @bridge.call(v_parts, "some", [
            @bridge.value((v_p : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(@bridge.get(v_p, "kind"), @bridge.value("deg")),
                ),
                () => @bridge.get(@bridge.get(v_p, "children"), "length"),
              )
            }),
          ]),
        ) {
        @bridge.invoke(v_math_node.val, [
          @bridge.value("mroot"),
          @bridge.invoke(v_field, [@bridge.value("e")]),
          @bridge.invoke(v_field, [@bridge.value("deg")]),
        ])
      } else {
        @bridge.invoke(v_math_node.val, [
          @bridge.value("msqrt"),
          @bridge.invoke(v_field, [@bridge.value("e")]),
        ])
      }
    } else if @bridge.equal(checked_2904, @bridge.value("acc")) {
      return @bridge.invoke(v_math_node.val, [
        @bridge.value("mover"),
        @bridge.invoke(v_field, [@bridge.value("e")]),
        @bridge.invoke(v_op, [
          @bridge.alternative(@bridge.get(v_node, "operator"), () => {
            @bridge.value("^")
          }),
        ]),
      ])
    } else if @bridge.equal(checked_2904, @bridge.value("bar")) {
      return @bridge.invoke(v_math_node.val, [
        @bridge.value("mover"),
        @bridge.invoke(v_field, [@bridge.value("e")]),
        @bridge.invoke(v_op, [@bridge.value("¯")]),
      ])
    } else if @bridge.equal(checked_2904, @bridge.value("d")) {
      return @bridge.invoke(
        v_math_node.val,
        @bridge.spread([
          @bridge.list([@bridge.value("mrow")]),
          @bridge.list([
            @bridge.invoke(v_op, [
              @bridge.or_else(@bridge.get(v_node, "open"), () => {
                @bridge.value("(")
              }),
            ]),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_parts, "map", [v_formula.val]),
          ]),
          @bridge.list([
            @bridge.invoke(v_op, [
              @bridge.or_else(@bridge.get(v_node, "close"), () => {
                @bridge.value(")")
              }),
            ]),
          ]),
        ]),
      )
    } else if @bridge.equal(checked_2904, @bridge.value("m")) {
      return @bridge.invoke(
        v_math_node.val,
        @bridge.spread([
          @bridge.list([@bridge.value("mtable")]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_parts, "map", [v_formula.val]),
          ]),
        ]),
      )
    } else if @bridge.equal(checked_2904, @bridge.value("mr")) {
      return @bridge.invoke(
        v_math_node.val,
        @bridge.spread([
          @bridge.list([@bridge.value("mtr")]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_parts, "map", [
              @bridge.value((v_p : @bridge.V) => {
                @bridge.invoke(v_math_node.val, [
                  @bridge.value("mtd"),
                  @bridge.invoke(v_formula.val, [v_p]),
                ])
              }),
            ]),
          ]),
        ]),
      )
    } else if @bridge.equal(checked_2904, @bridge.value("nary")) {
      return @bridge.invoke(v_math_node.val, [
        @bridge.value("mrow"),
        @bridge.invoke(v_math_node.val, [
          @bridge.value("munderover"),
          @bridge.invoke(v_op, [
            @bridge.alternative(@bridge.get(v_node, "operator"), () => {
              @bridge.value("∫")
            }),
          ]),
          @bridge.invoke(v_field, [@bridge.value("sub")]),
          @bridge.invoke(v_field, [@bridge.value("sup")]),
        ]),
        @bridge.invoke(v_field, [@bridge.value("e")]),
      ])
    } else if @bridge.equal(checked_2904, @bridge.value("limLow")) {
      return @bridge.invoke(v_math_node.val, [
        @bridge.value("munder"),
        @bridge.invoke(v_field, [@bridge.value("e")]),
        @bridge.invoke(v_field, [@bridge.value("lim")]),
      ])
    } else if @bridge.equal(checked_2904, @bridge.value("limUpp")) {
      return @bridge.invoke(v_math_node.val, [
        @bridge.value("mover"),
        @bridge.invoke(v_field, [@bridge.value("e")]),
        @bridge.invoke(v_field, [@bridge.value("lim")]),
      ])
    } else {
      return @bridge.invoke(
        v_math_node.val,
        @bridge.spread([
          @bridge.list([@bridge.value("mrow")]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_parts, "map", [v_formula.val]),
          ]),
        ]),
      )
    }
    @bridge.missing
  })
  v_counter.val = @bridge.value((v_value : @bridge.V, v_format : @bridge.V) => {
    let mut v_value = v_value
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_format, @bridge.value("decimalZero"))),
      ) {
      return @bridge.call(
        @bridge.invoke(@bridge.global("String"), [v_value]),
        "padStart",
        [@bridge.value(2), @bridge.value("0")],
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(@bridge.equal(v_format, @bridge.value("upperLetter"))),
          () => {
            @bridge.value(@bridge.equal(v_format, @bridge.value("lowerLetter")))
          },
        ),
      ) {
      let mut v_text : @bridge.V = @bridge.value("")
      {
        let mut v_n : @bridge.V = v_value
        while @bridge.truth(
                @bridge.value(@bridge.compare(v_n, @bridge.value(0), ">")),
              ) {
          ({
            v_text = @bridge.add(
              @bridge.call(@bridge.global("String"), "fromCharCode", [
                @bridge.add(
                  @bridge.value(65),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_n) - @bridge.number(@bridge.value(1)),
                      ),
                    ) %
                    @bridge.number(@bridge.value(26)),
                  ),
                ),
              ]),
              v_text,
            )
            v_text
          })
          |> ignore
          ({
            v_n = @bridge.call(@bridge.global("Math"), "floor", [
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_n) - @bridge.number(@bridge.value(1)),
                  ),
                ) /
                @bridge.number(@bridge.value(26)),
              ),
            ])
            v_n
          })
          |> ignore
        }
      }
      return if @bridge.truth(
          @bridge.value(@bridge.equal(v_format, @bridge.value("upperLetter"))),
        ) {
        v_text
      } else {
        @bridge.call(v_text, "toLowerCase", [])
      }
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.alternative(
              @bridge.value(
                @bridge.equal(v_format, @bridge.value("upperRoman")),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(v_format, @bridge.value("lowerRoman")),
                )
              },
            ),
            () => @bridge.value(@bridge.compare(v_value, @bridge.value(0), ">")),
          ),
          () => {
            @bridge.value(@bridge.compare(v_value, @bridge.value(4000), "<"))
          },
        ),
      ) {
      let mut v_text : @bridge.V = @bridge.value("")
      for
        item_4628 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value(1000), @bridge.value("M")]),
            @bridge.list([@bridge.value(900), @bridge.value("CM")]),
            @bridge.list([@bridge.value(500), @bridge.value("D")]),
            @bridge.list([@bridge.value(400), @bridge.value("CD")]),
            @bridge.list([@bridge.value(100), @bridge.value("C")]),
            @bridge.list([@bridge.value(90), @bridge.value("XC")]),
            @bridge.list([@bridge.value(50), @bridge.value("L")]),
            @bridge.list([@bridge.value(40), @bridge.value("XL")]),
            @bridge.list([@bridge.value(10), @bridge.value("X")]),
            @bridge.list([@bridge.value(9), @bridge.value("IX")]),
            @bridge.list([@bridge.value(5), @bridge.value("V")]),
            @bridge.list([@bridge.value(4), @bridge.value("IV")]),
            @bridge.list([@bridge.value(1), @bridge.value("I")]),
          ]),
        ) {
        let group_4639 : @bridge.V = item_4628
        let v_unit : @bridge.V = @bridge.get(group_4639, "0")
        let v_symbol : @bridge.V = @bridge.get(group_4639, "1")
        ({
          v_text = @bridge.add(
            v_text,
            @bridge.call(v_symbol, "repeat", [
              @bridge.call(@bridge.global("Math"), "floor", [
                @bridge.value(@bridge.number(v_value) / @bridge.number(v_unit)),
              ]),
            ]),
          )
          v_text
        })
        |> ignore
        ({
          v_value = @bridge.value(
            @bridge.number(v_value) % @bridge.number(v_unit),
          )
          v_value
        })
        |> ignore
      }
      return if @bridge.truth(
          @bridge.value(@bridge.equal(v_format, @bridge.value("upperRoman"))),
        ) {
        v_text
      } else {
        @bridge.call(v_text, "toLowerCase", [])
      }
    }
    return @bridge.invoke(@bridge.global("String"), [v_value])
  })
  v_next_label.val = @bridge.value((v_lists : @bridge.V, v_list : @bridge.V) => {
    let v_level : Ref[@bridge.V] = Ref(@bridge.missing)
    v_level.val = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(0),
      @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(8),
        @bridge.get(v_list, "level"),
      ]),
    ])
    let v_counts : @bridge.V = @bridge.alternative(
      @bridge.call(v_lists, "get", [@bridge.get(v_list, "id")]),
      () => @bridge.list([]),
    )
    @bridge.call(v_lists, "set", [@bridge.get(v_list, "id"), v_counts])
    |> ignore
    @bridge.put(v_counts, "length", @bridge.add(v_level.val, @bridge.value(1)))
    |> ignore
    @bridge.put(
      v_counts,
      @bridge.text(v_level.val),
      @bridge.object([
        (
          "number",
          @bridge.add(
            @bridge.or_else(
              @bridge.get(
                @bridge.get(v_counts, @bridge.text(v_level.val)),
                "number",
              ),
              () => {
                @bridge.value(
                  @bridge.number(@bridge.get(v_list, "start")) -
                  @bridge.number(@bridge.value(1)),
                )
              },
            ),
            @bridge.value(1),
          ),
        ),
        ("format", @bridge.get(v_list, "format")),
      ]),
    )
    |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_list, "format"), @bridge.value("bullet")),
        ),
      ) {
      return if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^[\\uE000-\\uF8FF]"),
              @bridge.value(""),
            ]),
            "test",
            [@bridge.get(v_list, "label")],
          ),
        ) {
        @bridge.value("•")
      } else {
        @bridge.get(v_list, "label")
      }
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_list, "format"), @bridge.value("none")),
        ),
      ) {
      return @bridge.value("")
    }
    return @bridge.call(@bridge.get(v_list, "label"), "replace", [
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("%([1-9])"),
        @bridge.value("g"),
      ]),
      @bridge.value((_v__ : @bridge.V, v_id : @bridge.V) => {
        let v_entry : @bridge.V = @bridge.get(
          v_counts,
          @bridge.text(
            @bridge.value(
              @bridge.number(@bridge.invoke(@bridge.global("Number"), [v_id])) -
              @bridge.number(@bridge.value(1)),
            ),
          ),
        )
        return if @bridge.truth(v_entry) {
          @bridge.invoke(v_counter.val, [
            @bridge.get(v_entry, "number"),
            @bridge.get(v_entry, "format"),
          ])
        } else {
          @bridge.value("1")
        }
      }),
    ])
  })
  v_word_image.val = @bridge.value((v_item : @bridge.V, v_src : @bridge.V) => {
    let v_img : @bridge.V = @bridge.invoke(v_element.val, [@bridge.value("img")])
    @bridge.put(
      v_img,
      "alt",
      @bridge.alternative(@bridge.get(v_item, "alt"), () => @bridge.value("")),
    )
    |> ignore
    @bridge.put(v_img, "loading", @bridge.value("lazy")) |> ignore
    @bridge.put(v_img, "src", v_src) |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(@bridge.get(v_item, "width"), @bridge.value(0), ">"),
        ),
      ) {
      @bridge.put(
        v_img,
        "width",
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(16384),
          @bridge.call(@bridge.global("Math"), "round", [
            @bridge.value(
              @bridge.number(@bridge.get(v_item, "width")) /
              @bridge.number(@bridge.value(9525)),
            ),
          ]),
        ]),
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(@bridge.get(v_item, "height"), @bridge.value(0), ">"),
        ),
      ) {
      @bridge.put(
        v_img,
        "height",
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(16384),
          @bridge.call(@bridge.global("Math"), "round", [
            @bridge.value(
              @bridge.number(@bridge.get(v_item, "height")) /
              @bridge.number(@bridge.value(9525)),
            ),
          ]),
        ]),
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_img, "width"))),
          () => @bridge.value(!@bridge.truth(@bridge.get(v_img, "height"))),
        ),
      ) {
      return v_img
    }
    let v_frame : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("span"),
    ])
    let group_5877 : @bridge.V = @bridge.call(
      @bridge.alternative(@bridge.get(v_item, "crop"), () => {
        @bridge.list([
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
      }),
      "map",
      [
        @bridge.value((v_v : @bridge.V) => {
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(1),
              @bridge.value(
                @bridge.number(v_v) / @bridge.number(@bridge.value(100000)),
              ),
            ]),
          ])
        }),
      ],
    )
    let v_left : @bridge.V = @bridge.get(group_5877, "0")
    let v_top : @bridge.V = @bridge.get(group_5877, "1")
    let v_right : @bridge.V = @bridge.get(group_5877, "2")
    let v_bottom : @bridge.V = @bridge.get(group_5877, "3")
    let v_w : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(@bridge.number(@bridge.value(1)) - @bridge.number(v_left)),
      ) -
      @bridge.number(v_right),
    )
    let v_h : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(@bridge.number(@bridge.value(1)) - @bridge.number(v_top)),
      ) -
      @bridge.number(v_bottom),
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(@bridge.compare(v_w, @bridge.value(0.001), "<")),
          () => @bridge.value(@bridge.compare(v_h, @bridge.value(0.001), "<")),
        ),
      ) {
      return v_img
    }
    let v_rotate : @bridge.V = if @bridge.truth(
        @bridge.call(@bridge.global("Number"), "isFinite", [
          @bridge.get(v_item, "rotation"),
        ]),
      ) {
      @bridge.value(
        @bridge.number(@bridge.get(v_item, "rotation")) /
        @bridge.number(@bridge.value(60000)),
      )
    } else {
      @bridge.value(0)
    }
    @bridge.call(@bridge.global("Object"), "assign", [
      @bridge.get(v_frame, "style"),
      @bridge.object([
        ("display", @bridge.value("inline-block")),
        ("verticalAlign", @bridge.value("middle")),
        ("position", @bridge.value("relative")),
        ("overflow", @bridge.value("hidden")),
        ("width", @bridge.add(@bridge.get(v_img, "width"), @bridge.value("px"))),
        ("maxWidth", @bridge.value("100%")),
        (
          "aspectRatio",
          @bridge.add(
            @bridge.add(@bridge.get(v_img, "width"), @bridge.value("/")),
            @bridge.get(v_img, "height"),
          ),
        ),
        (
          "transform",
          @bridge.add(
            @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    @bridge.add(@bridge.value("rotate("), v_rotate),
                    @bridge.value("deg) scale("),
                  ),
                  if @bridge.truth(@bridge.get(v_item, "flipH")) {
                    @bridge.value(-@bridge.number(@bridge.value(1)))
                  } else {
                    @bridge.value(1)
                  },
                ),
                @bridge.value(","),
              ),
              if @bridge.truth(@bridge.get(v_item, "flipV")) {
                @bridge.value(-@bridge.number(@bridge.value(1)))
              } else {
                @bridge.value(1)
              },
            ),
            @bridge.value(")"),
          ),
        ),
      ]),
    ])
    |> ignore
    @bridge.call(@bridge.global("Object"), "assign", [
      @bridge.get(v_img, "style"),
      @bridge.object([
        ("position", @bridge.value("absolute")),
        ("maxWidth", @bridge.value("none")),
        (
          "width",
          @bridge.add(
            @bridge.value(
              @bridge.number(@bridge.value(100)) / @bridge.number(v_w),
            ),
            @bridge.value("%"),
          ),
        ),
        (
          "height",
          @bridge.add(
            @bridge.value(
              @bridge.number(@bridge.value(100)) / @bridge.number(v_h),
            ),
            @bridge.value("%"),
          ),
        ),
        (
          "left",
          @bridge.add(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_left))) *
                  @bridge.number(@bridge.value(100)),
                ),
              ) /
              @bridge.number(v_w),
            ),
            @bridge.value("%"),
          ),
        ),
        (
          "top",
          @bridge.add(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_top))) *
                  @bridge.number(@bridge.value(100)),
                ),
              ) /
              @bridge.number(v_h),
            ),
            @bridge.value("%"),
          ),
        ),
      ]),
    ])
    |> ignore
    @bridge.call(v_frame, "append", [v_img]) |> ignore
    return v_frame
  })
  v_render_word.val = @bridge.value((v_scene : @bridge.V, v_body : @bridge.V) => {
    let v_headings : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_lists : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_references : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pictures : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_draw : Ref[@bridge.V] = Ref(@bridge.missing)
    v_draw.val = @bridge.value((
      v_container : @bridge.V,
      v_children : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_note : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.value(false)
      })
      for item_7070 in @bridge.entries(v_children) {
        let v_item : @bridge.V = item_7070
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.value(@bridge.kind(v_item)),
                @bridge.value("string"),
              ),
            ),
          ) {
          @bridge.call(v_container, "append", [
            @bridge.call(@bridge.global("document"), "createTextNode", [v_item]),
          ])
          |> ignore
          continue
        }
        let mut v_node : @bridge.V = @bridge.missing
        let checked_7220 = @bridge.get(v_item, "kind")
        if @bridge.equal(checked_7220, @bridge.value("paragraph")) {
          ({
            v_node = @bridge.invoke(v_element.val, [@bridge.value("p")])
            v_node
          })
          |> ignore
          @bridge.invoke(v_apply_style.val, [v_node, v_item]) |> ignore
          if @bridge.truth(@bridge.get(v_item, "list")) {
            @bridge.put(
              @bridge.get(v_node, "dataset"),
              "marker",
              @bridge.invoke(v_next_label.val, [
                v_lists.val,
                @bridge.get(v_item, "list"),
              ]),
            )
            |> ignore
          }
          @bridge.invoke(v_draw.val, [
            v_node,
            @bridge.get(v_item, "children"),
            v_note,
          ])
          |> ignore
          if @bridge.truth(@bridge.value(!@bridge.truth(v_note))) {
            @bridge.put(
              @bridge.get(v_node, "dataset"),
              "wordIndex",
              @bridge.invoke(@bridge.global("String"), [
                @bridge.get(v_item, "index"),
              ]),
            )
            |> ignore
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.call(@bridge.global("Number"), "isInteger", [
                      @bridge.get(v_item, "outline"),
                    ]),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_item, "outline"),
                          @bridge.value(0),
                          ">=",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_item, "outline"),
                        @bridge.value(9),
                        "<",
                      ),
                    )
                  },
                ),
              ) {
              @bridge.call(v_headings.val, "push", [
                @bridge.object([
                  ("element", v_node),
                  (
                    "level",
                    @bridge.add(
                      @bridge.get(v_item, "outline"),
                      @bridge.value(1),
                    ),
                  ),
                ]),
              ])
              |> ignore
            }
          }
        } else if @bridge.equal(checked_7220, @bridge.value("run")) {
          ({
            v_node = @bridge.invoke(v_element.val, [
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "vertical"),
                      @bridge.value("superscript"),
                    ),
                  ),
                ) {
                @bridge.value("sup")
              } else if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "vertical"),
                      @bridge.value("subscript"),
                    ),
                  ),
                ) {
                @bridge.value("sub")
              } else {
                @bridge.value("span")
              },
            ])
            v_node
          })
          |> ignore
          @bridge.invoke(v_apply_style.val, [v_node, v_item]) |> ignore
          @bridge.invoke(v_draw.val, [
            v_node,
            @bridge.get(v_item, "children"),
            v_note,
          ])
          |> ignore
        } else if @bridge.equal(checked_7220, @bridge.value("link")) {
          ({
            v_node = @bridge.invoke(v_element.val, [@bridge.value("a")])
            v_node
          })
          |> ignore
          if @bridge.truth(
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^(#|https?:\\/\\/|mailto:)"),
                  @bridge.value("i"),
                ]),
                "test",
                [@bridge.get(v_item, "href")],
              ),
            ) {
            @bridge.call(v_node, "setAttribute", [
              @bridge.value("href"),
              @bridge.get(v_item, "href"),
            ])
            |> ignore
          }
          @bridge.invoke(v_draw.val, [
            v_node,
            @bridge.get(v_item, "children"),
            v_note,
          ])
          |> ignore
        } else if @bridge.equal(checked_7220, @bridge.value("bookmark")) {
          ({
            v_node = @bridge.invoke(v_element.val, [@bridge.value("span")])
            v_node
          })
          |> ignore
          if @bridge.truth(@bridge.get(v_item, "name")) {
            @bridge.put(v_node, "id", @bridge.get(v_item, "name")) |> ignore
          }
        } else if @bridge.equal(checked_7220, @bridge.value("reference")) {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_references.val, "has", [
                    @bridge.get(v_item, "key"),
                  ]),
                ),
              ),
            ) {
            @bridge.call(v_references.val, "set", [
              @bridge.get(v_item, "key"),
              @bridge.add(
                @bridge.get(v_references.val, "size"),
                @bridge.value(1),
              ),
            ])
            |> ignore
          }
          ({
            v_node = @bridge.invoke(v_element.val, [@bridge.value("sup")])
            v_node
          })
          |> ignore
          @bridge.put(
            @bridge.get(v_node, "dataset"),
            "wordField",
            @bridge.value("true"),
          )
          |> ignore
          @bridge.put(v_node, "contentEditable", @bridge.value("false"))
          |> ignore
          @bridge.put(
            v_node,
            "title",
            @bridge.invoke(@bridge.get(bindings, "uiText"), [
              @bridge.value("Word reference (read-only)"),
            ]),
          )
          |> ignore
          let v_link : @bridge.V = @bridge.invoke(v_element.val, [
            @bridge.value("a"),
          ])
          @bridge.put(
            v_link,
            "href",
            @bridge.add(@bridge.value("#moonleaf-"), @bridge.get(v_item, "key")),
          )
          |> ignore
          @bridge.put(
            v_link,
            "textContent",
            @bridge.invoke(@bridge.global("String"), [
              @bridge.call(v_references.val, "get", [@bridge.get(v_item, "key")]),
            ]),
          )
          |> ignore
          @bridge.call(v_node, "append", [v_link]) |> ignore
        } else if @bridge.equal(checked_7220, @bridge.value("math")) {
          ({
            v_node = @bridge.invoke(v_math_node.val, [
              @bridge.value("math"),
              @bridge.invoke(v_formula.val, [@bridge.get(v_item, "formula")]),
            ])
            v_node
          })
          |> ignore
        } else if @bridge.equal(checked_7220, @bridge.value("table")) {
          ({
            v_node = @bridge.invoke(v_element.val, [@bridge.value("table")])
            v_node
          })
          |> ignore
          let v_total : @bridge.V = @bridge.call(
            @bridge.get(v_item, "columns"),
            "reduce",
            [
              @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
                @bridge.add(v_a, v_b)
              }),
              @bridge.value(0),
            ],
          )
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_total, @bridge.value(0), ">")),
            ) {
            let v_group : @bridge.V = @bridge.invoke(v_element.val, [
              @bridge.value("colgroup"),
            ])
            for item_9020 in @bridge.entries(@bridge.get(v_item, "columns")) {
              let v_width : @bridge.V = item_9020
              let v_col : @bridge.V = @bridge.invoke(v_element.val, [
                @bridge.value("col"),
              ])
              @bridge.put(
                @bridge.get(v_col, "style"),
                "width",
                @bridge.add(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_width) / @bridge.number(v_total),
                      ),
                    ) *
                    @bridge.number(@bridge.value(100)),
                  ),
                  @bridge.value("%"),
                ),
              )
              |> ignore
              @bridge.call(v_group, "append", [v_col]) |> ignore
            }
            @bridge.call(v_node, "append", [v_group]) |> ignore
          }
          let v_merges : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
          for item_9283 in @bridge.entries(@bridge.get(v_item, "children")) {
            let v_row : @bridge.V = item_9283
            let v_tr : @bridge.V = @bridge.call(v_node, "insertRow", [])
            let mut v_column : @bridge.V = @bridge.value(0)
            for item_9397 in @bridge.entries(@bridge.get(v_row, "children")) {
              let v_cell : @bridge.V = item_9397
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_cell, "merge"),
                        @bridge.value("continue"),
                      ),
                    ),
                    () => @bridge.call(v_merges, "has", [v_column]),
                  ),
                ) {
                ({
                  let prior = @bridge.get(
                    @bridge.call(v_merges, "get", [v_column]),
                    "rowSpan",
                  )
                  @bridge.put(
                    @bridge.call(v_merges, "get", [v_column]),
                    "rowSpan",
                    @bridge.add(
                      @bridge.get(
                        @bridge.call(v_merges, "get", [v_column]),
                        "rowSpan",
                      ),
                      @bridge.value(1),
                    ),
                  )
                  |> ignore
                  prior
                })
                |> ignore
              } else {
                let v_td : @bridge.V = @bridge.call(v_tr, "insertCell", [])
                @bridge.put(
                  v_td,
                  "colSpan",
                  @bridge.call(@bridge.global("Math"), "max", [
                    @bridge.value(1),
                    @bridge.call(@bridge.global("Math"), "min", [
                      @bridge.value(1000),
                      @bridge.get(v_cell, "span"),
                    ]),
                  ]),
                )
                |> ignore
                @bridge.put(
                  @bridge.get(v_td, "style"),
                  "backgroundColor",
                  @bridge.invoke(v_hex.val, [@bridge.get(v_cell, "background")]),
                )
                |> ignore
                @bridge.put(
                  @bridge.get(v_td, "style"),
                  "verticalAlign",
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_cell, "vertical"),
                          @bridge.value("center"),
                        ),
                      ),
                    ) {
                    @bridge.value("middle")
                  } else if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_cell, "vertical"),
                          @bridge.value("bottom"),
                        ),
                      ),
                    ) {
                    @bridge.value("bottom")
                  } else {
                    @bridge.value("top")
                  },
                )
                |> ignore
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_cell, "merge"),
                        @bridge.value("restart"),
                      ),
                    ),
                  ) {
                  @bridge.call(v_merges, "set", [v_column, v_td]) |> ignore
                } else {
                  @bridge.call(v_merges, "delete", [v_column]) |> ignore
                }
                @bridge.invoke(v_draw.val, [
                  v_td,
                  @bridge.get(v_cell, "children"),
                  v_note,
                ])
                |> ignore
              }
              ({
                v_column = @bridge.add(
                  v_column,
                  @bridge.call(@bridge.global("Math"), "max", [
                    @bridge.value(1),
                    @bridge.get(v_cell, "span"),
                  ]),
                )
                v_column
              })
              |> ignore
            }
          }
        } else if @bridge.equal(checked_7220, @bridge.value("image")) {
          let v_picture : @bridge.V = @bridge.get(
            @bridge.get(v_scene, "images"),
            @bridge.text(@bridge.get(v_item, "source")),
          )
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("^image\\/(png|jpeg|bmp|gif|webp)$"),
                      @bridge.value(""),
                    ]),
                    "test",
                    [@bridge.get(v_picture, "type")],
                  ),
                ),
              ),
            ) {
            return @bridge.throw_error(
              @bridge.invoke(@bridge.global("Error"), [
                @bridge.value("Unknown image type"),
              ]),
            )
          }
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_pictures.val, "has", [
                    @bridge.get(v_item, "source"),
                  ]),
                ),
              ),
            ) {
            @bridge.call(v_pictures.val, "set", [
              @bridge.get(v_item, "source"),
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    @bridge.value("data:"),
                    @bridge.get(v_picture, "type"),
                  ),
                  @bridge.value(";base64,"),
                ),
                @bridge.get(v_picture, "bytes"),
              ),
            ])
            |> ignore
          }
          ({
            v_node = @bridge.invoke(v_word_image.val, [
              v_item,
              @bridge.call(v_pictures.val, "get", [
                @bridge.get(v_item, "source"),
              ]),
            ])
            v_node
          })
          |> ignore
        } else if @bridge.equal(checked_7220, @bridge.value("unavailable")) {
          ({
            v_node = @bridge.invoke(v_element.val, [@bridge.value("span")])
            v_node
          })
          |> ignore
          @bridge.put(
            @bridge.get(v_node, "dataset"),
            "wordField",
            @bridge.value("true"),
          )
          |> ignore
          @bridge.put(v_node, "contentEditable", @bridge.value("false"))
          |> ignore
          @bridge.put(
            v_node,
            "textContent",
            @bridge.alternative(@bridge.get(v_item, "alt"), () => {
              @bridge.invoke(@bridge.get(bindings, "uiText"), [
                @bridge.value("Image unavailable"),
              ])
            }),
          )
          |> ignore
        } else {
          return @bridge.throw_error(
            @bridge.invoke(@bridge.global("Error"), [
              @bridge.value("Unsupported Word projection"),
            ]),
          )
        }
        @bridge.call(v_container, "append", [v_node]) |> ignore
      }
      @bridge.missing
    })
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_scene, "schema"),
              @bridge.value("moonleaf.docx.display.v1"),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Array"), "isArray", [
                  @bridge.get(v_scene, "blocks"),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value("Missing Word projection"),
        ]),
      )
    }
    v_headings.val = @bridge.list([])
    v_lists.val = @bridge.construct(@bridge.global("Map"), [])
    v_references.val = @bridge.construct(@bridge.global("Map"), [])
    v_pictures.val = @bridge.construct(@bridge.global("Map"), [])
    let v_section : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("section"),
    ])
    @bridge.put(v_section, "className", @bridge.value("docx")) |> ignore
    let v_article : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("article"),
    ])
    @bridge.call(v_section, "append", [v_article]) |> ignore
    @bridge.call(v_body, "append", [v_section]) |> ignore
    @bridge.invoke(v_draw.val, [v_article, @bridge.get(v_scene, "blocks")])
    |> ignore
    let v_notes : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("ol"),
    ])
    for
      item_10899 in @bridge.entries(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_references.val]),
          ]),
        ),
      ) {
      let group_10910 : @bridge.V = item_10899
      let v_key : @bridge.V = @bridge.get(group_10910, "0")
      let v_number : @bridge.V = @bridge.get(group_10910, "1")
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("Object"), "hasOwn", [
                @bridge.get(v_scene, "notes"),
                v_key,
              ]),
            ),
          ),
        ) {
        continue
      }
      let v_li : @bridge.V = @bridge.invoke(v_element.val, [@bridge.value("li")])
      @bridge.put(v_li, "id", @bridge.add(@bridge.value("moonleaf-"), v_key))
      |> ignore
      @bridge.put(v_li, "value", v_number) |> ignore
      @bridge.invoke(v_draw.val, [
        v_li,
        @bridge.get(@bridge.get(v_scene, "notes"), @bridge.text(v_key)),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(v_notes, "append", [v_li]) |> ignore
    }
    if @bridge.truth(@bridge.get(@bridge.get(v_notes, "childNodes"), "length")) {
      @bridge.call(v_section, "append", [v_notes]) |> ignore
    }
    return v_headings.val
  })
  v_hex.val = @bridge.value((v_color : @bridge.V) => {
    if @bridge.truth(
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^[0-9a-f]{6}$"),
            @bridge.value("i"),
          ]),
          "test",
          [v_color],
        ),
      ) {
      @bridge.add(@bridge.value("#"), v_color)
    } else {
      @bridge.value("")
    }
  })
  v_length.val = @bridge.value((v_value : @bridge.V) => {
    if @bridge.truth(
        @bridge.call(@bridge.global("Number"), "isFinite", [v_value]),
      ) {
      @bridge.add(
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(-@bridge.number(@bridge.value(7200))),
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(7200),
            @bridge.value(
              @bridge.number(v_value) / @bridge.number(@bridge.value(20)),
            ),
          ]),
        ]),
        @bridge.value("pt"),
      )
    } else {
      @bridge.value("")
    }
  })
  v_element.val = @bridge.value((v_tag : @bridge.V) => {
    @bridge.call(@bridge.global("document"), "createElement", [v_tag])
  })
  @bridge.object([
    ("readWord", v_read_word.val),
    ("renderWord", v_render_word.val),
  ])
}
