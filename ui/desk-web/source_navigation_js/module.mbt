///|
/// ui/rabbita-desk/source-navigation.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_source_offset : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_parse_source_location : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_safe_local_storage : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__source_navigation : Ref[@bridge.V] = Ref(@bridge.missing)
  // Navigation is presentation state. Saved locations never include source text.
  v_source_offset.val = @bridge.value((
    v_text : @bridge.V,
    v_line : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_column : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(1))
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Number"), "isSafeInteger", [
                    v_line,
                  ]),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Number"), "isSafeInteger", [
                      v_column,
                    ]),
                  ),
                )
              },
            ),
            () => @bridge.value(@bridge.compare(v_line, @bridge.value(1), "<")),
          ),
          () => @bridge.value(@bridge.compare(v_column, @bridge.value(1), "<")),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Use a positive line and column"),
        ]),
      )
    }
    let v_lines : @bridge.V = @bridge.call(v_text, "split", [
      @bridge.value("\n"),
    ])
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(v_line, @bridge.get(v_lines, "length"), ">"),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "This file has " +
            @bridge.text(@bridge.get(v_lines, "length")) +
            " lines",
          ),
        ]),
      )
    }
    let v_content : @bridge.V = @bridge.call(
      @bridge.get(
        v_lines,
        @bridge.text(
          @bridge.value(
            @bridge.number(v_line) - @bridge.number(@bridge.value(1)),
          ),
        ),
      ),
      "replace",
      [
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("\\r$"),
          @bridge.value(""),
        ]),
        @bridge.value(""),
      ],
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            v_column,
            @bridge.add(@bridge.get(v_content, "length"), @bridge.value(1)),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Line " +
            @bridge.text(v_line) +
            " has " +
            @bridge.text(@bridge.get(v_content, "length")) +
            " UTF-16 columns",
          ),
        ]),
      )
    }
    let v_offset : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.add(
          @bridge.call(
            @bridge.call(v_lines, "slice", [
              @bridge.value(0),
              @bridge.value(
                @bridge.number(v_line) - @bridge.number(@bridge.value(1)),
              ),
            ]),
            "reduce",
            [
              @bridge.value((v_total : @bridge.V, v_value : @bridge.V) => {
                @bridge.add(
                  @bridge.add(v_total, @bridge.get(v_value, "length")),
                  @bridge.value(1),
                )
              }),
              @bridge.value(0),
            ],
          ),
          v_column,
        ),
      ) -
      @bridge.number(@bridge.value(1)),
    )
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(@bridge.compare(v_offset, @bridge.value(0), ">")),
            () => {
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("[\\uD800-\\uDBFF]"),
                  @bridge.value(""),
                ]),
                "test",
                [
                  @bridge.get(
                    v_text,
                    @bridge.text(
                      @bridge.value(
                        @bridge.number(v_offset) -
                        @bridge.number(@bridge.value(1)),
                      ),
                    ),
                  ),
                ],
              )
            },
          ),
          () => {
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("[\\uDC00-\\uDFFF]"),
                @bridge.value(""),
              ]),
              "test",
              [
                @bridge.alternative(
                  @bridge.get(v_text, @bridge.text(v_offset)),
                  () => @bridge.value(""),
                ),
              ],
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Column splits a Unicode character"),
        ]),
      )
    }
    return v_offset
  })
  v_parse_source_location.val = @bridge.value((
    v_value : @bridge.V,
    v_text : @bridge.V,
  ) => {
    let v_match : @bridge.V = @bridge.call(
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("^\\s*([1-9]\\d*)(?::([1-9]\\d*))?\\s*$"),
        @bridge.value(""),
      ]),
      "exec",
      [v_value],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_match))) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Enter line or line:column, for example 12:3"),
        ]),
      )
    }
    let v_line : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
      @bridge.get(v_match, @bridge.text(@bridge.value(1))),
    ])
    let v_column : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
      @bridge.alternative(
        @bridge.get(v_match, @bridge.text(@bridge.value(2))),
        () => @bridge.value(1),
      ),
    ])
    return @bridge.object([
      ("line", v_line),
      ("column", v_column),
      (
        "offset",
        @bridge.invoke(v_source_offset.val, [v_text, v_line, v_column]),
      ),
    ])
  })
  v_safe_local_storage.val = @bridge.value(() => {
    match
      @bridge.attempt(() => {
        return Some(@bridge.get(@bridge.global("globalThis"), "localStorage"))
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.null_value
    }
    @bridge.missing
  })
  v__source_navigation.val = @bridge.factory(arguments => {
    let instance_1348 = @bridge.call(@bridge.global("Object"), "create", [
      @bridge.get(@bridge.global("Object"), "prototype"),
    ])
    @bridge.put(
      instance_1348,
      "save",
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.get(instance_1348, "workspace")),
            ),
          ) {
          return @bridge.missing
        }
        let v_location : @bridge.V = @bridge.value((arg_0 : @bridge.V) => {
          let group_1618 : @bridge.V = arg_0
          let v_path : @bridge.V = @bridge.get(group_1618, "path")
          let v_start : @bridge.V = @bridge.get(group_1618, "start")
          let v_end : @bridge.V = @bridge.get(group_1618, "end")
          let v_direction : @bridge.V = @bridge.get(group_1618, "direction")
          let v_scroll_top : @bridge.V = @bridge.get(group_1618, "scrollTop")
          let v_scroll_left : @bridge.V = @bridge.get(group_1618, "scrollLeft")
          let v_line : @bridge.V = @bridge.get(group_1618, "line")
          let v_column : @bridge.V = @bridge.get(group_1618, "column")
          @bridge.object([
            ("path", v_path),
            ("start", v_start),
            ("end", v_end),
            ("direction", v_direction),
            ("scrollTop", v_scroll_top),
            ("scrollLeft", v_scroll_left),
            ("line", v_line),
            ("column", v_column),
          ])
        })
        match
          @bridge.attempt(() => {
            @bridge.method_if(
              @bridge.get(instance_1348, "storage"),
              "setItem",
              [
                @bridge.value(
                  "moondesk.source.navigation:" +
                  @bridge.text(@bridge.get(instance_1348, "workspace")) +
                  "",
                ),
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  @bridge.object([
                    (
                      "back",
                      @bridge.call(@bridge.get(instance_1348, "back"), "map", [
                        v_location,
                      ]),
                    ),
                    (
                      "forward",
                      @bridge.call(
                        @bridge.get(instance_1348, "forward"),
                        "map",
                        [v_location],
                      ),
                    ),
                  ]),
                ]),
              ],
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1348,
      "context",
      @bridge.value((v_workspace : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                v_workspace,
                @bridge.get(instance_1348, "workspace"),
              ),
            ),
          ) {
          @bridge.call(instance_1348, "save", []) |> ignore
          @bridge.put(instance_1348, "workspace", v_workspace) |> ignore
          @bridge.put(instance_1348, "back", @bridge.list([])) |> ignore
          @bridge.put(instance_1348, "forward", @bridge.list([])) |> ignore
          @bridge.put(instance_1348, "pending", @bridge.null_value) |> ignore
          match
            @bridge.attempt(() => {
              let v_value : @bridge.V = @bridge.call(
                @bridge.global("JSON"),
                "parse",
                [
                  @bridge.alternative(
                    @bridge.method_if(
                      @bridge.get(instance_1348, "storage"),
                      "getItem",
                      [
                        @bridge.value(
                          "moondesk.source.navigation:" +
                          @bridge.text(v_workspace) +
                          "",
                        ),
                      ],
                    ),
                    () => @bridge.value("null"),
                  ),
                ],
              )
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.and_then(v_value, () => {
                      @bridge.call(@bridge.global("Array"), "isArray", [
                        @bridge.get(v_value, "back"),
                      ])
                    }),
                    () => {
                      @bridge.call(@bridge.global("Array"), "isArray", [
                        @bridge.get(v_value, "forward"),
                      ])
                    },
                  ),
                ) {
                @bridge.put(
                  instance_1348,
                  "back",
                  @bridge.call(
                    @bridge.call(@bridge.get(v_value, "back"), "filter", [
                      @bridge.value((v_item : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.value(
                              @bridge.kind(@bridge.get(v_item, "path")),
                            ),
                            @bridge.value("string"),
                          ),
                        )
                      }),
                    ]),
                    "slice",
                    [
                      @bridge.value(
                        -@bridge.number(@bridge.get(instance_1348, "limit")),
                      ),
                    ],
                  ),
                )
                |> ignore
                @bridge.put(
                  instance_1348,
                  "forward",
                  @bridge.call(
                    @bridge.call(@bridge.get(v_value, "forward"), "filter", [
                      @bridge.value((v_item : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.value(
                              @bridge.kind(@bridge.get(v_item, "path")),
                            ),
                            @bridge.value("string"),
                          ),
                        )
                      }),
                    ]),
                    "slice",
                    [
                      @bridge.value(
                        -@bridge.number(@bridge.get(instance_1348, "limit")),
                      ),
                    ],
                  ),
                )
                |> ignore
              }
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => ()
          }
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1348,
      "begin",
      @bridge.value((
        v_origin : @bridge.V,
        v_target : @bridge.V,
        arg_2 : @bridge.V,
      ) => {
        let v_direction : @bridge.V = @bridge.defaulted(arg_2, () => {
          @bridge.value("jump")
        })
        @bridge.put(
          instance_1348,
          "pending",
          @bridge.object([
            ("origin", v_origin),
            ("target", v_target),
            ("direction", v_direction),
          ]),
        )
        |> ignore
        return @bridge.get(instance_1348, "pending")
      }),
    )
    |> ignore
    @bridge.put(
      instance_1348,
      "cancel",
      @bridge.value(() => {
        @bridge.put(instance_1348, "pending", @bridge.null_value) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1348,
      "arrive",
      @bridge.value((v_path : @bridge.V) => {
        let v_target : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_operation : @bridge.V = @bridge.get(instance_1348, "pending")
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_operation)), () => {
              @bridge.value(
                !@bridge.equal(
                  v_path,
                  @bridge.get(@bridge.get(v_operation, "target"), "path"),
                ),
              )
            }),
          ) {
          return @bridge.null_value
        }
        @bridge.put(instance_1348, "pending", @bridge.null_value) |> ignore
        let group_2922 : @bridge.V = v_operation
        let v_origin : @bridge.V = @bridge.get(group_2922, "origin")
        v_target.val = @bridge.get(group_2922, "target")
        let v_direction : @bridge.V = @bridge.get(group_2922, "direction")
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_direction, @bridge.value("back"))),
          ) {
          @bridge.call(@bridge.get(instance_1348, "back"), "pop", []) |> ignore
          @bridge.call(@bridge.get(instance_1348, "forward"), "push", [v_origin])
          |> ignore
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_direction, @bridge.value("forward"))),
          ) {
          @bridge.call(@bridge.get(instance_1348, "forward"), "pop", [])
          |> ignore
          @bridge.call(@bridge.get(instance_1348, "back"), "push", [v_origin])
          |> ignore
        } else {
          @bridge.call(@bridge.get(instance_1348, "back"), "push", [v_origin])
          |> ignore
          @bridge.put(instance_1348, "forward", @bridge.list([])) |> ignore
        }
        @bridge.put(
          instance_1348,
          "back",
          @bridge.call(@bridge.get(instance_1348, "back"), "slice", [
            @bridge.value(-@bridge.number(@bridge.get(instance_1348, "limit"))),
          ]),
        )
        |> ignore
        @bridge.put(
          instance_1348,
          "forward",
          @bridge.call(@bridge.get(instance_1348, "forward"), "slice", [
            @bridge.value(-@bridge.number(@bridge.get(instance_1348, "limit"))),
          ]),
        )
        |> ignore
        @bridge.call(instance_1348, "save", []) |> ignore
        return v_target.val
      }),
    )
    |> ignore
    @bridge.invoke(
      @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
        let v_limit : @bridge.V = @bridge.defaulted(arg_0, () => {
          @bridge.value(50)
        })
        let v_storage : @bridge.V = @bridge.defaulted(arg_1, () => {
          @bridge.invoke(v_safe_local_storage.val, [])
        })
        @bridge.put(instance_1348, "limit", v_limit) |> ignore
        @bridge.put(instance_1348, "workspace", @bridge.value("")) |> ignore
        @bridge.put(instance_1348, "back", @bridge.list([])) |> ignore
        @bridge.put(instance_1348, "forward", @bridge.list([])) |> ignore
        @bridge.put(instance_1348, "pending", @bridge.null_value) |> ignore
        @bridge.put(instance_1348, "storage", v_storage) |> ignore
        @bridge.missing
      }),
      arguments,
    )
    |> ignore
    instance_1348
  })
  @bridge.object([
    ("sourceOffset", v_source_offset.val),
    ("parseSourceLocation", v_parse_source_location.val),
    ("SourceNavigation", v__source_navigation.val),
  ])
}
