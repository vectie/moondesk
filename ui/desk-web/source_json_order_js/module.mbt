///|
/// ui/rabbita-desk/source-json-order.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_decimal : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_compare_decimal : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_field_at : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prepare_json_order : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_apply_json_order : Ref[@bridge.V] = Ref(@bridge.missing)
  // expanding exponents, or changing the original record tokens.
  v_decimal.val = @bridge.value((v_raw : @bridge.V) => {
    let v_match : @bridge.V = @bridge.call(
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("^(-?)(\\d+)(?:\\.(\\d+))?(?:[eE]([+-]?\\d+))?$"),
        @bridge.value(""),
      ]),
      "exec",
      [v_raw],
    )
    let v_exponent : @bridge.V = @bridge.alternative(
      @bridge.get(v_match, @bridge.text(@bridge.value(4))),
      () => @bridge.value("0"),
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(
              @bridge.call(v_exponent, "replace", [
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^[+-]"),
                  @bridge.value(""),
                ]),
                @bridge.value(""),
              ]),
              "length",
            ),
            @bridge.value(256),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Ordering supports number exponents up to 256 digits."),
        ]),
      )
    }
    let v_digits : @bridge.V = @bridge.call(
      @bridge.add(
        @bridge.get(v_match, @bridge.text(@bridge.value(2))),
        @bridge.alternative(
          @bridge.get(v_match, @bridge.text(@bridge.value(3))),
          () => @bridge.value(""),
        ),
      ),
      "replace",
      [
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("^0+"),
          @bridge.value(""),
        ]),
        @bridge.value(""),
      ],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_digits))) {
      return @bridge.object([
        ("sign", @bridge.value(0)),
        ("digits", @bridge.value("")),
        (
          "magnitude",
          @bridge.invoke(@bridge.global("BigInt"), [@bridge.value("0")]),
        ),
      ])
    }
    return @bridge.object([
      (
        "sign",
        if @bridge.truth(@bridge.get(v_match, @bridge.text(@bridge.value(1)))) {
          @bridge.value(-@bridge.number(@bridge.value(1)))
        } else {
          @bridge.value(1)
        },
      ),
      ("digits", v_digits),
      (
        "magnitude",
        @bridge.exact(
          @bridge.exact(
            @bridge.invoke(@bridge.global("BigInt"), [v_exponent]),
            @bridge.invoke(@bridge.global("BigInt"), [
              @bridge.get(
                @bridge.alternative(
                  @bridge.get(v_match, @bridge.text(@bridge.value(3))),
                  () => @bridge.value(""),
                ),
                "length",
              ),
            ]),
            "-",
          ),
          @bridge.invoke(@bridge.global("BigInt"), [
            @bridge.get(v_digits, "length"),
          ]),
          "+",
        ),
      ),
    ])
  })
  v_compare_decimal.val = @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_a, "sign"), @bridge.get(v_b, "sign")),
        ),
      ) {
      return if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_a, "sign"),
              @bridge.get(v_b, "sign"),
              "<",
            ),
          ),
        ) {
        @bridge.value(-@bridge.number(@bridge.value(1)))
      } else {
        @bridge.value(1)
      }
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(@bridge.get(v_a, "sign")))) {
      return @bridge.value(0)
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_a, "magnitude"),
            @bridge.get(v_b, "magnitude"),
          ),
        ),
      ) {
      return @bridge.value(
        @bridge.number(
          if @bridge.truth(
              @bridge.exact(
                @bridge.get(v_a, "magnitude"),
                @bridge.get(v_b, "magnitude"),
                "<",
              ),
            ) {
            @bridge.value(-@bridge.number(@bridge.value(1)))
          } else {
            @bridge.value(1)
          },
        ) *
        @bridge.number(@bridge.get(v_a, "sign")),
      )
    }
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  v_i,
                  @bridge.call(@bridge.global("Math"), "max", [
                    @bridge.get(@bridge.get(v_a, "digits"), "length"),
                    @bridge.get(@bridge.get(v_b, "digits"), "length"),
                  ]),
                  "<",
                ),
              ),
            ) {
        let v_x : @bridge.V = @bridge.alternative(
          @bridge.get(@bridge.get(v_a, "digits"), @bridge.text(v_i)),
          () => @bridge.value("0"),
        )
        let v_y : @bridge.V = @bridge.alternative(
          @bridge.get(@bridge.get(v_b, "digits"), @bridge.text(v_i)),
          () => @bridge.value("0"),
        )
        if @bridge.truth(@bridge.value(!@bridge.equal(v_x, v_y))) {
          return @bridge.value(
            @bridge.number(
              if @bridge.truth(@bridge.value(@bridge.compare(v_x, v_y, "<"))) {
                @bridge.value(-@bridge.number(@bridge.value(1)))
              } else {
                @bridge.value(1)
              },
            ) *
            @bridge.number(@bridge.get(v_a, "sign")),
          )
        }
        ({
          let prior = v_i
          ({
            v_i = @bridge.add(v_i, @bridge.value(1))
            v_i
          })
          |> ignore
          prior
        })
        |> ignore
      }
    }
    return @bridge.value(0)
  })
  v_field_at.val = @bridge.value((v_record : @bridge.V, v_tokens : @bridge.V) => {
    let mut v_node : @bridge.V = v_record
    for item_1209 in @bridge.entries(v_tokens) {
      let v_token : @bridge.V = item_1209
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.list([@bridge.value("object"), @bridge.value("array")]),
                "includes",
                [@bridge.get(v_node, "type")],
              ),
            ),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "The field pointer continues through a scalar; null is not a missing field.",
            ),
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
              "Field array positions require canonical zero-based integers.",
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
              "The field pointer is ambiguous because of duplicate keys.",
            ),
          ]),
        )
      }
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_matches, "length"))),
        ) {
        return @bridge.null_value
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
  v_prepare_json_order.val = @bridge.value((
    v_text : @bridge.V,
    v_pointer : @bridge.V,
    v_field : @bridge.V,
    v_type : @bridge.V,
    v_direction : @bridge.V,
    v_missing : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.list([
                @bridge.value("number"),
                @bridge.value("string"),
                @bridge.value("boolean"),
              ]),
              "includes",
              [v_type],
            ),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Choose field type: number, string or boolean."),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.list([@bridge.value("asc"), @bridge.value("desc")]),
              "includes",
              [v_direction],
            ),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Choose order: asc or desc."),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.list([
                @bridge.value("error"),
                @bridge.value("first"),
                @bridge.value("last"),
              ]),
              "includes",
              [v_missing],
            ),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Choose missing-field policy: error, first or last. Null is not missing.",
          ),
        ]),
      )
    }
    let v_tokens : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "jsonPointerTokens"),
      [v_field],
    )
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_tokens, "length"))),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Choose a nonempty relative field pointer, such as /priority.",
          ),
        ]),
      )
    }
    let v_root : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "parseJsonDocument"),
      [v_text],
    )
    let v_target : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "resolveJsonPointer"),
      [v_root, v_pointer],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_target, "type"), @bridge.value("array")),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Choose a JSON record array."),
        ]),
      )
    }
    let v_records : @bridge.V = @bridge.call(
      @bridge.get(v_target, "children"),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V, v_index : @bridge.V) => {
          let group_2571 : @bridge.V = arg_0
          let v_node : @bridge.V = @bridge.get(group_2571, "node")
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_node, "type"),
                  @bridge.value("object"),
                ),
              ),
            ) {
            return @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value(
                  "Item " + @bridge.text(v_index) + " is not a record object.",
                ),
              ]),
            )
          }
          let v_value : @bridge.V = @bridge.invoke(v_field_at.val, [
            v_node, v_tokens,
          ])
          if @bridge.truth(
              @bridge.and_then(@bridge.value(!@bridge.truth(v_value)), () => {
                @bridge.value(@bridge.equal(v_missing, @bridge.value("error")))
              }),
            ) {
            return @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value(
                  "Item " +
                  @bridge.text(v_index) +
                  " is missing the selected field.",
                ),
              ]),
            )
          }
          if @bridge.truth(
              @bridge.and_then(v_value, () => {
                @bridge.value(
                  !@bridge.equal(@bridge.get(v_value, "type"), v_type),
                )
              }),
            ) {
            return @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value(
                  "Item " +
                  @bridge.text(v_index) +
                  " has " +
                  @bridge.text(@bridge.get(v_value, "type")) +
                  "; every present field must be " +
                  @bridge.text(v_type) +
                  ". Null is not missing.",
                ),
              ]),
            )
          }
          let v_raw : @bridge.V = @bridge.and_then(v_value, () => {
            @bridge.call(v_text, "slice", [
              @bridge.get(v_value, "start"),
              @bridge.get(v_value, "end"),
            ])
          })
          return @bridge.object([
            ("index", v_index),
            (
              "raw",
              @bridge.call(v_text, "slice", [
                @bridge.get(v_node, "start"),
                @bridge.get(v_node, "end"),
              ]),
            ),
            ("missing", @bridge.value(!@bridge.truth(v_value))),
            (
              "key",
              if @bridge.truth(@bridge.value(!@bridge.truth(v_value))) {
                @bridge.null_value
              } else if @bridge.truth(
                  @bridge.value(@bridge.equal(v_type, @bridge.value("number"))),
                ) {
                @bridge.invoke(v_decimal.val, [v_raw])
              } else {
                @bridge.call(@bridge.global("JSON"), "parse", [v_raw])
              },
            ),
          ])
        }),
      ],
    )
    let v_ordered : @bridge.V = @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [v_records]),
        ]),
      ),
      "sort",
      [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_a, "missing"),
                  @bridge.get(v_b, "missing"),
                ),
              ),
            ) {
            return @bridge.value(
              @bridge.number(
                if @bridge.truth(@bridge.get(v_a, "missing")) {
                  @bridge.value(-@bridge.number(@bridge.value(1)))
                } else {
                  @bridge.value(1)
                },
              ) *
              @bridge.number(
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_missing, @bridge.value("first")),
                    ),
                  ) {
                  @bridge.value(1)
                } else {
                  @bridge.value(-@bridge.number(@bridge.value(1)))
                },
              ),
            )
          }
          let v_result : @bridge.V = if @bridge.truth(
              @bridge.get(v_a, "missing"),
            ) {
            @bridge.value(0)
          } else if @bridge.truth(
              @bridge.value(@bridge.equal(v_type, @bridge.value("number"))),
            ) {
            @bridge.invoke(v_compare_decimal.val, [
              @bridge.get(v_a, "key"),
              @bridge.get(v_b, "key"),
            ])
          } else if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_a, "key"),
                  @bridge.get(v_b, "key"),
                  "<",
                ),
              ),
            ) {
            @bridge.value(-@bridge.number(@bridge.value(1)))
          } else if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_a, "key"),
                  @bridge.get(v_b, "key"),
                  ">",
                ),
              ),
            ) {
            @bridge.value(1)
          } else {
            @bridge.value(0)
          }
          return @bridge.alternative(
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_direction, @bridge.value("asc"))),
              ) {
              v_result
            } else {
              @bridge.value(-@bridge.number(v_result))
            },
            () => {
              @bridge.value(
                @bridge.number(@bridge.get(v_a, "index")) -
                @bridge.number(@bridge.get(v_b, "index")),
              )
            },
          )
        }),
      ],
    )
    let mut v_cursor : @bridge.V = @bridge.get(v_target, "start")
    let mut v_after : @bridge.V = @bridge.value("")
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  v_i,
                  @bridge.get(@bridge.get(v_target, "children"), "length"),
                  "<",
                ),
              ),
            ) {
        let v_node : Ref[@bridge.V] = Ref(@bridge.missing)
        v_node.val = @bridge.get(
          @bridge.get(@bridge.get(v_target, "children"), @bridge.text(v_i)),
          "node",
        )
        ({
          v_after = @bridge.add(
            v_after,
            @bridge.add(
              @bridge.call(v_text, "slice", [
                v_cursor,
                @bridge.get(v_node.val, "start"),
              ]),
              @bridge.get(@bridge.get(v_ordered, @bridge.text(v_i)), "raw"),
            ),
          )
          v_after
        })
        |> ignore
        ({
          v_cursor = @bridge.get(v_node.val, "end")
          v_cursor
        })
        |> ignore
        ({
          let prior = v_i
          ({
            v_i = @bridge.add(v_i, @bridge.value(1))
            v_i
          })
          |> ignore
          prior
        })
        |> ignore
      }
    }
    ({
      v_after = @bridge.add(
        v_after,
        @bridge.call(v_text, "slice", [v_cursor, @bridge.get(v_target, "end")]),
      )
      v_after
    })
    |> ignore
    let v_output : @bridge.V = @bridge.add(
      @bridge.add(
        @bridge.call(v_text, "slice", [
          @bridge.value(0),
          @bridge.get(v_target, "start"),
        ]),
        v_after,
      ),
      @bridge.call(v_text, "slice", [@bridge.get(v_target, "end")]),
    )
    @bridge.invoke(@bridge.get(bindings, "parseJsonDocument"), [v_output])
    |> ignore
    return @bridge.call(@bridge.global("Object"), "freeze", [
      @bridge.object([
        ("text", v_text),
        ("pointer", v_pointer),
        ("field", v_field),
        ("type", v_type),
        ("direction", v_direction),
        ("missing", v_missing),
        ("output", v_output),
        (
          "before",
          @bridge.call(v_text, "slice", [
            @bridge.get(v_target, "start"),
            @bridge.get(v_target, "end"),
          ]),
        ),
        ("after", v_after),
        (
          "originalIndexes",
          @bridge.call(@bridge.global("Object"), "freeze", [
            @bridge.call(v_ordered, "map", [
              @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "index")),
            ]),
          ]),
        ),
        ("changed", @bridge.value(!@bridge.equal(v_output, v_text))),
      ]),
    ])
  })
  v_apply_json_order.val = @bridge.value((
    v_plan : @bridge.V,
    v_text : @bridge.V,
    v_pointer : @bridge.V,
    v_field : @bridge.V,
    v_type : @bridge.V,
    v_direction : @bridge.V,
    v_missing : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(@bridge.value(!@bridge.truth(v_plan)), () => {
                    @bridge.value(
                      !@bridge.equal(@bridge.get(v_plan, "text"), v_text),
                    )
                  }),
                  () => {
                    @bridge.value(
                      !@bridge.equal(@bridge.get(v_plan, "pointer"), v_pointer),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(@bridge.get(v_plan, "field"), v_field),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(@bridge.get(v_plan, "type"), v_type),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(@bridge.get(v_plan, "direction"), v_direction),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(@bridge.get(v_plan, "missing"), v_missing),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Draft, array or ordering settings changed. Preview the ordering again.",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_plan, "changed"))),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "The array is already in this order. No draft edit is needed.",
          ),
        ]),
      )
    }
    return @bridge.get(v_plan, "output")
  })
  @bridge.object([
    ("prepareJsonOrder", v_prepare_json_order.val),
    ("applyJsonOrder", v_apply_json_order.val),
  ])
}
