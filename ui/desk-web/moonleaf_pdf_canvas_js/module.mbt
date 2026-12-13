///|
/// ui/rabbita-desk/moonleaf-pdf-canvas.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_color : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_font : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_glyphs : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_gradient : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_picture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_paint_page : Ref[@bridge.V] = Ref(@bridge.missing)
  // embedded action, arbitrary font URL or document-supplied DOM is accepted.
  v_color.val = @bridge.value((v_components : @bridge.V) => {
    let group_183 : @bridge.V = v_components
    let mut v_r : @bridge.V = @bridge.get(group_183, "0")
    let mut v_g : @bridge.V = @bridge.get(group_183, "1")
    let mut v_b : @bridge.V = @bridge.get(group_183, "2")
    let v_k : @bridge.V = @bridge.get(group_183, "3")
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_components, "length"), @bridge.value(1)),
        ),
      ) {
      ({
        v_g = {
          v_b = v_r
          v_b
        }
        v_g
      })
      |> ignore
    } else if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_components, "length"), @bridge.value(4)),
        ),
      ) {
      ({
        v_r = @bridge.value(
          @bridge.number(@bridge.value(1)) -
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(1),
              @bridge.add(v_r, v_k),
            ]),
          ),
        )
        v_r
      })
      |> ignore
      ({
        v_g = @bridge.value(
          @bridge.number(@bridge.value(1)) -
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(1),
              @bridge.add(v_g, v_k),
            ]),
          ),
        )
        v_g
      })
      |> ignore
      ({
        v_b = @bridge.value(
          @bridge.number(@bridge.value(1)) -
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(1),
              @bridge.add(v_b, v_k),
            ]),
          ),
        )
        v_b
      })
      |> ignore
    } else if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_components, "length"), @bridge.value(3)),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.value("Unsupported color space"),
        ]),
      )
    }
    return @bridge.add(
      @bridge.add(
        @bridge.value("rgb("),
        @bridge.call(
          @bridge.call(@bridge.list([v_r, v_g, v_b]), "map", [
            @bridge.value((v_c : @bridge.V) => {
              @bridge.call(@bridge.global("Math"), "round", [
                @bridge.value(
                  @bridge.number(@bridge.value(255)) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "min", [
                      @bridge.value(1),
                      @bridge.call(@bridge.global("Math"), "max", [
                        @bridge.value(0),
                        v_c,
                      ]),
                    ]),
                  ),
                ),
              ])
            }),
          ]),
          "join",
          [@bridge.value(",")],
        ),
      ),
      @bridge.value(")"),
    )
  })
  v_font.val = @bridge.value((v_name : @bridge.V) => {
    let v_family : @bridge.V = if @bridge.truth(
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("mono|courier|typewriter|cmtt"),
            @bridge.value("i"),
          ]),
          "test",
          [v_name],
        ),
      ) {
      @bridge.value("monospace")
    } else if @bridge.truth(
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("helvetica|arial|sans|cmss"),
            @bridge.value("i"),
          ]),
          "test",
          [v_name],
        ),
      ) {
      @bridge.value("sans-serif")
    } else {
      @bridge.value("serif")
    }
    let v_italic : @bridge.V = if @bridge.truth(
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("italic|oblique|cmti|cmmi"),
            @bridge.value("i"),
          ]),
          "test",
          [v_name],
        ),
      ) {
      @bridge.value("italic ")
    } else {
      @bridge.value("")
    }
    let v_bold : @bridge.V = if @bridge.truth(
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("bold|cmbx"),
            @bridge.value("i"),
          ]),
          "test",
          [v_name],
        ),
      ) {
      @bridge.value("bold ")
    } else {
      @bridge.value("")
    }
    return @bridge.add(
      @bridge.add(@bridge.add(v_italic, v_bold), @bridge.value("100px ")),
      v_family,
    )
  })
  v_glyphs.val = @bridge.value((
    v_ctx : @bridge.V,
    v_args : @bridge.V,
    v_state : @bridge.V,
    v_paths : @bridge.V,
    v_outlines : @bridge.V,
    v_text_clip : @bridge.V,
  ) => {
    let group_942 : @bridge.V = v_args
    let v_size : @bridge.V = @bridge.get(group_942, "0")
    let v_horizontal : @bridge.V = @bridge.get(group_942, "1")
    let v_rise : @bridge.V = @bridge.get(group_942, "2")
    let v_render_mode : @bridge.V = @bridge.get(group_942, "3")
    let v_placements : @bridge.V = @bridge.get(group_942, "4")
    let v_mode : @bridge.V = @bridge.bit_and(v_render_mode, @bridge.value(3))
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_size)), () => {
          @bridge.value(!@bridge.truth(v_horizontal))
        }),
      ) {
      return @bridge.missing
    }
    @bridge.call(v_ctx, "save", []) |> ignore
    @bridge.put(v_ctx, "font", @bridge.get(v_state, "font")) |> ignore
    @bridge.put(v_ctx, "textBaseline", @bridge.value("alphabetic")) |> ignore
    for item_1130 in @bridge.entries(v_placements) {
      let group_1141 : @bridge.V = item_1130
      let v_a : @bridge.V = @bridge.get(group_1141, "0")
      let v_b : @bridge.V = @bridge.get(group_1141, "1")
      let v_c : @bridge.V = @bridge.get(group_1141, "2")
      let v_d : @bridge.V = @bridge.get(group_1141, "3")
      let v_e : @bridge.V = @bridge.get(group_1141, "4")
      let v_f : @bridge.V = @bridge.get(group_1141, "5")
      let v_value : @bridge.V = @bridge.get(group_1141, "6")
      let v_width : @bridge.V = @bridge.get(group_1141, "7")
      let v_px : @bridge.V = @bridge.get(group_1141, "8")
      let v_py : @bridge.V = @bridge.get(group_1141, "9")
      let v_path : @bridge.V = @bridge.get(group_1141, "10")
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.compare(v_path, @bridge.value(0), "<")),
            () => {
              @bridge.value(!@bridge.truth(@bridge.call(v_value, "trim", [])))
            },
          ),
        ) {
        continue
      }
      @bridge.call(v_ctx, "save", []) |> ignore
      @bridge.call(v_ctx, "transform", [v_a, v_b, v_c, v_d, v_e, v_f]) |> ignore
      @bridge.call(v_ctx, "translate", [
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_px) * @bridge.number(v_size)),
          ) *
          @bridge.number(v_horizontal),
        ),
        @bridge.value(
          @bridge.number(v_rise) -
          @bridge.number(
            @bridge.value(@bridge.number(v_py) * @bridge.number(v_size)),
          ),
        ),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.compare(v_path, @bridge.value(0), ">=")),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.value(@bridge.kind(@bridge.global("Path2D"))),
                  @bridge.value("function"),
                ),
              )
            },
          ),
        ) {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.call(v_outlines, "has", [v_path])),
            ),
          ) {
          @bridge.call(v_outlines, "set", [
            v_path,
            @bridge.construct(@bridge.global("Path2D"), [
              @bridge.get(v_paths, @bridge.text(v_path)),
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_ctx, "scale", [
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_size) * @bridge.number(v_horizontal),
              ),
            ) /
            @bridge.number(@bridge.value(1000)),
          ),
          @bridge.value(
            @bridge.number(v_size) / @bridge.number(@bridge.value(1000)),
          ),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(v_render_mode, @bridge.value(4), ">="),
            ),
          ) {
          @bridge.call(v_text_clip, "addPath", [
            @bridge.call(v_outlines, "get", [v_path]),
            @bridge.call(v_ctx, "getTransform", []),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_mode, @bridge.value(0))),
              () => @bridge.value(@bridge.equal(v_mode, @bridge.value(2))),
            ),
          ) {
          @bridge.put(v_ctx, "globalAlpha", @bridge.get(v_state, "fill"))
          |> ignore
          @bridge.call(v_ctx, "fill", [
            @bridge.call(v_outlines, "get", [v_path]),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_mode, @bridge.value(1))),
              () => @bridge.value(@bridge.equal(v_mode, @bridge.value(2))),
            ),
          ) {
          @bridge.put(v_ctx, "globalAlpha", @bridge.get(v_state, "stroke"))
          |> ignore
          @bridge.put(
            v_ctx,
            "lineWidth",
            @bridge.value(
              @bridge.number(@bridge.get(v_ctx, "lineWidth")) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1000)) /
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "abs", [v_size]),
                  ),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.call(v_ctx, "stroke", [
            @bridge.call(v_outlines, "get", [v_path]),
          ])
          |> ignore
        }
        @bridge.call(v_ctx, "restore", []) |> ignore
        continue
      }
      let v_measured : @bridge.V = @bridge.get(
        @bridge.call(v_ctx, "measureText", [v_value]),
        "width",
      )
      let v_fit : @bridge.V = if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.compare(v_measured, @bridge.value(0), ">")),
            () => @bridge.value(@bridge.compare(v_width, @bridge.value(0), ">")),
          ),
        ) {
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(2),
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0.5),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(100)) * @bridge.number(v_width),
                ),
              ) /
              @bridge.number(v_measured),
            ),
          ]),
        ])
      } else {
        @bridge.value(1)
      }
      @bridge.call(v_ctx, "scale", [
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_size) * @bridge.number(v_horizontal),
                ),
              ) *
              @bridge.number(v_fit),
            ),
          ) /
          @bridge.number(@bridge.value(100)),
        ),
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(v_size))) /
          @bridge.number(@bridge.value(100)),
        ),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(@bridge.equal(v_mode, @bridge.value(0))),
            () => @bridge.value(@bridge.equal(v_mode, @bridge.value(2))),
          ),
        ) {
        @bridge.put(v_ctx, "globalAlpha", @bridge.get(v_state, "fill"))
        |> ignore
        @bridge.call(v_ctx, "fillText", [
          v_value,
          @bridge.value(0),
          @bridge.value(0),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(@bridge.equal(v_mode, @bridge.value(1))),
            () => @bridge.value(@bridge.equal(v_mode, @bridge.value(2))),
          ),
        ) {
        @bridge.put(v_ctx, "globalAlpha", @bridge.get(v_state, "stroke"))
        |> ignore
        @bridge.put(
          v_ctx,
          "lineWidth",
          @bridge.value(
            @bridge.number(@bridge.get(v_ctx, "lineWidth")) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(100)) /
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "abs", [v_size]),
                ),
              ),
            ),
          ),
        )
        |> ignore
        @bridge.call(v_ctx, "strokeText", [
          v_value,
          @bridge.value(0),
          @bridge.value(0),
        ])
        |> ignore
      }
      @bridge.call(v_ctx, "restore", []) |> ignore
    }
    @bridge.call(v_ctx, "restore", []) |> ignore
    @bridge.missing
  })
  v_gradient.val = @bridge.value((
    v_ctx : @bridge.V,
    arg_1 : @bridge.V,
    v_alpha : @bridge.V,
  ) => {
    let group_2412 : @bridge.V = arg_1
    let v_coords : @bridge.V = @bridge.get(group_2412, "0")
    let v_stops : @bridge.V = @bridge.get(group_2412, "1")
    let v_extend : @bridge.V = @bridge.get(group_2412, "2")
    let v_box : @bridge.V = @bridge.get(group_2412, "3")
    let v_shade : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_coords, "length"), @bridge.value(4)),
        ),
      ) {
      @bridge.call(
        v_ctx,
        "createLinearGradient",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [v_coords]),
        ]),
      )
    } else {
      @bridge.call(
        v_ctx,
        "createRadialGradient",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [v_coords]),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(@bridge.get(v_extend, @bridge.text(@bridge.value(0)))),
        ),
      ) {
      @bridge.call(v_shade, "addColorStop", [
        @bridge.value(0),
        @bridge.value("transparent"),
      ])
      |> ignore
    }
    @bridge.call(v_stops, "forEach", [
      @bridge.value((v_stop : @bridge.V, v_index : @bridge.V) => {
        @bridge.call(v_shade, "addColorStop", [
          @bridge.value(
            @bridge.number(v_index) /
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_stops, "length")) -
                @bridge.number(@bridge.value(1)),
              ),
            ),
          ),
          @bridge.invoke(v_color.val, [v_stop]),
        ])
      }),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(@bridge.get(v_extend, @bridge.text(@bridge.value(1)))),
        ),
      ) {
      @bridge.call(v_shade, "addColorStop", [
        @bridge.value(1),
        @bridge.value("transparent"),
      ])
      |> ignore
    }
    @bridge.call(v_ctx, "save", []) |> ignore
    {
      let outcome = @bridge.attempt(() => {
        @bridge.put(v_ctx, "globalAlpha", v_alpha) |> ignore
        @bridge.put(v_ctx, "fillStyle", v_shade) |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_box, "length"), @bridge.value(4)),
            ),
          ) {
          let group_2862 : @bridge.V = v_box
          let v_x : @bridge.V = @bridge.get(group_2862, "0")
          let v_y : @bridge.V = @bridge.get(group_2862, "1")
          let v_right : @bridge.V = @bridge.get(group_2862, "2")
          let v_top : @bridge.V = @bridge.get(group_2862, "3")
          @bridge.call(v_ctx, "fillRect", [
            v_x,
            v_y,
            @bridge.value(@bridge.number(v_right) - @bridge.number(v_x)),
            @bridge.value(@bridge.number(v_top) - @bridge.number(v_y)),
          ])
          |> ignore
        } else {
          let v_inverse : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_y : Ref[@bridge.V] = Ref(@bridge.missing)
          v_inverse.val = @bridge.call(
            @bridge.call(v_ctx, "getTransform", []),
            "inverse",
            [],
          )
          let group_3067 : @bridge.V = @bridge.get(v_ctx, "canvas")
          let v_width : @bridge.V = @bridge.get(group_3067, "width")
          let v_height : @bridge.V = @bridge.get(group_3067, "height")
          let v_corners : @bridge.V = @bridge.call(
            @bridge.list([
              @bridge.list([@bridge.value(0), @bridge.value(0)]),
              @bridge.list([@bridge.value(0), v_height]),
              @bridge.list([v_width, @bridge.value(0)]),
              @bridge.list([v_width, v_height]),
            ]),
            "map",
            [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_3162 : @bridge.V = arg_0
                let v_x : @bridge.V = @bridge.get(group_3162, "0")
                let v_y : @bridge.V = @bridge.get(group_3162, "1")
                @bridge.call(v_inverse.val, "transformPoint", [
                  @bridge.object([("x", v_x), ("y", v_y)]),
                ])
              }),
            ],
          )
          let v_xs : @bridge.V = @bridge.call(v_corners, "map", [
            @bridge.value((v_p : @bridge.V) => @bridge.get(v_p, "x")),
          ])
          let v_ys : @bridge.V = @bridge.call(v_corners, "map", [
            @bridge.value((v_p : @bridge.V) => @bridge.get(v_p, "y")),
          ])
          v_x.val = @bridge.call(
            @bridge.global("Math"),
            "min",
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_xs]),
            ]),
          )
          v_y.val = @bridge.call(
            @bridge.global("Math"),
            "min",
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_ys]),
            ]),
          )
          @bridge.call(v_ctx, "fillRect", [
            v_x.val,
            v_y.val,
            @bridge.value(
              @bridge.number(
                @bridge.call(
                  @bridge.global("Math"),
                  "max",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_xs]),
                  ]),
                ),
              ) -
              @bridge.number(v_x.val),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.call(
                  @bridge.global("Math"),
                  "max",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_ys]),
                  ]),
                ),
              ) -
              @bridge.number(v_y.val),
            ),
          ])
          |> ignore
        }
        None
      })
      @bridge.call(v_ctx, "restore", []) |> ignore
      match outcome {
        Ok(_) => ()
        Err(cause) => @bridge.throw_error(cause) |> ignore
      }
    }
    @bridge.missing
  })
  v_picture.val = @bridge.value((arg_0 : @bridge.V, v_ink : @bridge.V) => {
    let group_3429 : @bridge.V = arg_0
    let v_type : @bridge.V = @bridge.get(group_3429, "type")
    let v_width : @bridge.V = @bridge.get(group_3429, "width")
    let v_height : @bridge.V = @bridge.get(group_3429, "height")
    let v_bytes : @bridge.V = @bridge.get(group_3429, "bytes")
    let v_alpha : @bridge.V = @bridge.get(group_3429, "alpha")
    let v_invert : @bridge.V = @bridge.get(group_3429, "invert")
    @bridge.promise(() => {
      let v_image : Ref[@bridge.V] = Ref(@bridge.missing)
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(
                  @bridge.value(
                    @bridge.number(v_width) * @bridge.number(v_height),
                  ),
                  @bridge.value(8388608),
                  ">",
                ),
              ),
              () => {
                @bridge.value(@bridge.compare(v_width, @bridge.value(1), "<"))
              },
            ),
            () => {
              @bridge.value(@bridge.compare(v_height, @bridge.value(1), "<"))
            },
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.global("Error"), [
            @bridge.value("Image size limit"),
          ]),
        )
      }
      let v_canvas : @bridge.V = @bridge.checked_call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("canvas")],
      )
      @bridge.put(v_canvas, "width", v_width) |> ignore
      @bridge.put(v_canvas, "height", v_height) |> ignore
      let v_ctx : @bridge.V = @bridge.checked_call(v_canvas, "getContext", [
        @bridge.value("2d"),
      ])
      let v_pixels : @bridge.V = @bridge.value(
        @bridge.number(v_width) * @bridge.number(v_height),
      )
      let v_raw : @bridge.V = @bridge.checked_invoke(@bridge.global("atob"), [
        v_bytes,
      ])
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_type, @bridge.value("stencil"))),
        ) {
        let v_stride : @bridge.V = @bridge.checked_call(
          @bridge.global("Math"),
          "ceil",
          [
            @bridge.value(
              @bridge.number(v_width) / @bridge.number(@bridge.value(8)),
            ),
          ],
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_raw, "length"),
                @bridge.value(
                  @bridge.number(v_stride) * @bridge.number(v_height),
                ),
              ),
            ),
          ) {
          return @bridge.invalid(
            @bridge.checked_invoke(@bridge.global("Error"), [
              @bridge.value("Invalid stencil data"),
            ]),
          )
        }
        @bridge.put(v_ctx, "fillStyle", v_ink) |> ignore
        @bridge.checked_call(v_ctx, "fillRect", [
          @bridge.value(0),
          @bridge.value(0),
          v_width,
          v_height,
        ])
        |> ignore
        let v_image : @bridge.V = @bridge.checked_call(v_ctx, "getImageData", [
          @bridge.value(0),
          @bridge.value(0),
          v_width,
          v_height,
        ])
        {
          let mut v_y : @bridge.V = @bridge.value(0)
          while @bridge.truth(
                  @bridge.value(@bridge.compare(v_y, v_height, "<")),
                ) {
            {
              let mut v_x : @bridge.V = @bridge.value(0)
              while @bridge.truth(
                      @bridge.value(@bridge.compare(v_x, v_width, "<")),
                    ) {
                let v_bit : @bridge.V = @bridge.bit_and(
                  @bridge.checked_call(v_raw, "charCodeAt", [
                    @bridge.add(
                      @bridge.value(
                        @bridge.number(v_y) * @bridge.number(v_stride),
                      ),
                      @bridge.shift(v_x, @bridge.value(3)),
                    ),
                  ]),
                  @bridge.shift(
                    @bridge.value(128),
                    @bridge.bit_and(v_x, @bridge.value(7)),
                  ),
                )
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.checked_invoke(@bridge.global("Boolean"), [
                          v_bit,
                        ]),
                        v_invert,
                      ),
                    ),
                  ) {
                  @bridge.put(
                    @bridge.get(v_image, "data"),
                    @bridge.text(
                      @bridge.add(
                        @bridge.value(
                          @bridge.number(@bridge.value(4)) *
                          @bridge.number(
                            @bridge.add(
                              @bridge.value(
                                @bridge.number(v_y) * @bridge.number(v_width),
                              ),
                              v_x,
                            ),
                          ),
                        ),
                        @bridge.value(3),
                      ),
                    ),
                    @bridge.value(0),
                  )
                  |> ignore
                }
                ({
                  let prior = v_x
                  ({
                    v_x = @bridge.add(v_x, @bridge.value(1))
                    v_x
                  })
                  |> ignore
                  prior
                })
                |> ignore
              }
            }
            ({
              let prior = v_y
              ({
                v_y = @bridge.add(v_y, @bridge.value(1))
                v_y
              })
              |> ignore
              prior
            })
            |> ignore
          }
        }
        @bridge.checked_call(v_ctx, "putImageData", [
          v_image,
          @bridge.value(0),
          @bridge.value(0),
        ])
        |> ignore
        return v_canvas
      }
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_type, @bridge.value("jpeg"))),
        ) {
        let v_blob : @bridge.V = @bridge.checked_construct(
          @bridge.global("Blob"),
          [
            @bridge.list([
              @bridge.checked_call(@bridge.global("Uint8Array"), "from", [
                v_raw,
                @bridge.value((v_c : @bridge.V) => {
                  @bridge.call(v_c, "charCodeAt", [@bridge.value(0)])
                }),
              ]),
            ]),
            @bridge.object([("type", @bridge.value("image/jpeg"))]),
          ],
        )
        let v_bitmap : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.global("createImageBitmap"), [v_blob]),
        )
        {
          defer @bridge.checked_call(v_bitmap, "close", []) |> ignore
          match
            @bridge.attempt(() => {
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.equal(v_width, @bridge.get(v_bitmap, "width")),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          v_height,
                          @bridge.get(v_bitmap, "height"),
                        ),
                      )
                    },
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.invoke(@bridge.global("Error"), [
                      @bridge.value("Image size mismatch"),
                    ]),
                  ),
                )
              }
              @bridge.call(v_ctx, "drawImage", [
                v_bitmap,
                @bridge.value(0),
                @bridge.value(0),
              ])
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        if @bridge.truth(@bridge.value(!@bridge.truth(v_alpha))) {
          return v_canvas
        }
      } else if @bridge.truth(
          @bridge.alternative(
            @bridge.value(!@bridge.equal(v_type, @bridge.value("rgb"))),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_raw, "length"),
                  @bridge.value(
                    @bridge.number(v_pixels) * @bridge.number(@bridge.value(3)),
                  ),
                ),
              )
            },
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.global("Error"), [
            @bridge.value("Image encoding"),
          ]),
        )
      }
      v_image.val = if @bridge.truth(
          @bridge.value(@bridge.equal(v_type, @bridge.value("rgb"))),
        ) {
        @bridge.checked_call(v_ctx, "createImageData", [v_width, v_height])
      } else {
        @bridge.checked_call(v_ctx, "getImageData", [
          @bridge.value(0),
          @bridge.value(0),
          v_width,
          v_height,
        ])
      }
      let v_mask : @bridge.V = @bridge.and_then(v_alpha, () => {
        @bridge.checked_invoke(@bridge.global("atob"), [v_alpha])
      })
      if @bridge.truth(
          @bridge.and_then(v_mask, () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_mask, "length"),
                @bridge.value(
                  @bridge.number(v_pixels) * @bridge.number(@bridge.value(3)),
                ),
              ),
            )
          }),
        ) {
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.global("Error"), [
            @bridge.value("Image mask size mismatch"),
          ]),
        )
      }
      {
        let mut v_k : @bridge.V = @bridge.value(0)
        while @bridge.truth(@bridge.value(@bridge.compare(v_k, v_pixels, "<"))) {
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_type, @bridge.value("rgb"))),
            ) {
            @bridge.put(
              @bridge.get(v_image.val, "data"),
              @bridge.text(
                @bridge.value(
                  @bridge.number(@bridge.value(4)) * @bridge.number(v_k),
                ),
              ),
              @bridge.checked_call(v_raw, "charCodeAt", [
                @bridge.value(
                  @bridge.number(@bridge.value(3)) * @bridge.number(v_k),
                ),
              ]),
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_image.val, "data"),
              @bridge.text(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(@bridge.value(4)) * @bridge.number(v_k),
                  ),
                  @bridge.value(1),
                ),
              ),
              @bridge.checked_call(v_raw, "charCodeAt", [
                @bridge.add(
                  @bridge.value(
                    @bridge.number(@bridge.value(3)) * @bridge.number(v_k),
                  ),
                  @bridge.value(1),
                ),
              ]),
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_image.val, "data"),
              @bridge.text(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(@bridge.value(4)) * @bridge.number(v_k),
                  ),
                  @bridge.value(2),
                ),
              ),
              @bridge.checked_call(v_raw, "charCodeAt", [
                @bridge.add(
                  @bridge.value(
                    @bridge.number(@bridge.value(3)) * @bridge.number(v_k),
                  ),
                  @bridge.value(2),
                ),
              ]),
            )
            |> ignore
          }
          @bridge.put(
            @bridge.get(v_image.val, "data"),
            @bridge.text(
              @bridge.add(
                @bridge.value(
                  @bridge.number(@bridge.value(4)) * @bridge.number(v_k),
                ),
                @bridge.value(3),
              ),
            ),
            if @bridge.truth(v_mask) {
              @bridge.checked_call(v_mask, "charCodeAt", [
                @bridge.value(
                  @bridge.number(@bridge.value(3)) * @bridge.number(v_k),
                ),
              ])
            } else {
              @bridge.value(255)
            },
          )
          |> ignore
          ({
            let prior = v_k
            ({
              v_k = @bridge.add(v_k, @bridge.value(1))
              v_k
            })
            |> ignore
            prior
          })
          |> ignore
        }
      }
      @bridge.checked_call(v_ctx, "putImageData", [
        v_image.val,
        @bridge.value(0),
        @bridge.value(0),
      ])
      |> ignore
      return v_canvas
    })
  })
  v_paint_page.val = @bridge.value((
    v_page : @bridge.V,
    v_canvas : @bridge.V,
    v_scale : @bridge.V,
    v_signal : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_ctx : @bridge.V = @bridge.checked_call(v_canvas, "getContext", [
        @bridge.value("2d"),
      ])
      let v_stack : @bridge.V = @bridge.list([])
      let v_outlines : @bridge.V = @bridge.checked_construct(
        @bridge.global("Map"),
        [],
      )
      let mut v_state : @bridge.V = @bridge.object([
        ("font", @bridge.checked_invoke(v_font.val, [@bridge.value("")])),
        ("fill", @bridge.value(1)),
        ("stroke", @bridge.value(1)),
      ])
      let mut v_clip : @bridge.V = @bridge.null_value
      let mut v_text_clip : @bridge.V = @bridge.null_value
      let mut v_last : @bridge.V = @bridge.list([
        @bridge.value(0),
        @bridge.value(0),
      ])
      let mut v_start : @bridge.V = @bridge.list([
        @bridge.value(0),
        @bridge.value(0),
      ])
      @bridge.checked_call(v_ctx, "save", []) |> ignore
      {
        defer {
          while @bridge.truth(@bridge.get(v_stack, "length")) {
            @bridge.checked_call(v_ctx, "restore", []) |> ignore
            @bridge.checked_call(v_stack, "pop", []) |> ignore
          }
          @bridge.checked_call(v_ctx, "restore", []) |> ignore
        }
        match
          @bridge.attempt_async(() => {
            @bridge.put(v_ctx, "fillStyle", @bridge.value("#fff")) |> ignore
            @bridge.checked_call(v_ctx, "fillRect", [
              @bridge.value(0),
              @bridge.value(0),
              @bridge.get(v_canvas, "width"),
              @bridge.get(v_canvas, "height"),
            ])
            |> ignore
            @bridge.put(
              v_ctx,
              "fillStyle",
              @bridge.put(v_ctx, "strokeStyle", @bridge.value("#000")),
            )
            |> ignore
            @bridge.checked_call(v_ctx, "scale", [v_scale, v_scale]) |> ignore
            let checked_5659 = @bridge.get(v_page, "rotate")
            if @bridge.equal(checked_5659, @bridge.value(0)) {
              @bridge.checked_call(v_ctx, "transform", [
                @bridge.value(1),
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(1))),
                @bridge.value(0),
                @bridge.get(v_page, "height"),
              ])
              |> ignore
            } else if @bridge.equal(checked_5659, @bridge.value(90)) {
              @bridge.checked_call(v_ctx, "transform", [
                @bridge.value(0),
                @bridge.value(1),
                @bridge.value(1),
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(0),
              ])
              |> ignore
            } else if @bridge.equal(checked_5659, @bridge.value(180)) {
              @bridge.checked_call(v_ctx, "transform", [
                @bridge.value(-@bridge.number(@bridge.value(1))),
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(1),
                @bridge.get(v_page, "width"),
                @bridge.value(0),
              ])
              |> ignore
            } else if @bridge.equal(checked_5659, @bridge.value(270)) {
              @bridge.checked_call(v_ctx, "transform", [
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(1))),
                @bridge.value(-@bridge.number(@bridge.value(1))),
                @bridge.value(0),
                @bridge.get(v_page, "height"),
                @bridge.get(v_page, "width"),
              ])
              |> ignore
            } else {
              return Some(
                @bridge.invalid(
                  @bridge.checked_invoke(@bridge.global("Error"), [
                    @bridge.value("Invalid page rotation"),
                  ]),
                ),
              )
            }
            @bridge.checked_call(v_ctx, "translate", [
              @bridge.value(-@bridge.number(@bridge.get(v_page, "x"))),
              @bridge.value(-@bridge.number(@bridge.get(v_page, "y"))),
            ])
            |> ignore
            @bridge.checked_call(v_ctx, "beginPath", []) |> ignore
            let mut v_work : @bridge.V = @bridge.value(0)
            for item_6054 in @bridge.entries(@bridge.get(v_page, "ops")) {
              let group_6065 : @bridge.V = item_6054
              let v_op : @bridge.V = @bridge.get(group_6065, "0")
              let v_p : @bridge.V = @bridge.call(group_6065, "slice", [
                @bridge.value(1),
              ])
              @bridge.checked_call(v_signal, "throwIfAborted", []) |> ignore
              ({
                v_work = @bridge.add(
                  v_work,
                  if @bridge.truth(
                      @bridge.value(@bridge.equal(v_op, @bridge.value("text"))),
                    ) {
                    @bridge.get(
                      @bridge.get(v_p, @bridge.text(@bridge.value(4))),
                      "length",
                    )
                  } else {
                    @bridge.value(1)
                  },
                )
                v_work
              })
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_work, @bridge.value(800), ">"),
                  ),
                ) {
                ({
                  v_work = @bridge.value(0)
                  v_work
                })
                |> ignore
                @bridge.resolve(
                  @bridge.checked_construct(@bridge.global("Promise"), [
                    @bridge.value((v_resolve : @bridge.V) => {
                      @bridge.invoke(@bridge.global("setTimeout"), [
                        v_resolve,
                        @bridge.value(0),
                      ])
                    }),
                  ]),
                )
                |> ignore
                @bridge.checked_call(v_signal, "throwIfAborted", []) |> ignore
              }
              let checked_6302 = v_op
              if @bridge.equal(checked_6302, @bridge.value("q")) {
                @bridge.checked_call(v_ctx, "save", []) |> ignore
                @bridge.checked_call(v_stack, "push", [
                  {
                    let object_6356 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_6356, v_state,
                    ])
                    |> ignore
                    object_6356
                  },
                ])
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("Q")) {
                @bridge.checked_call(v_ctx, "restore", []) |> ignore
                ({
                  v_state = @bridge.checked_call(v_stack, "pop", [])
                  v_state
                })
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("cm")) {
                @bridge.checked_call(
                  v_ctx,
                  "transform",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_p]),
                  ]),
                )
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("m")) {
                @bridge.checked_call(
                  v_ctx,
                  "moveTo",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_p]),
                  ]),
                )
                |> ignore
                ({
                  v_start = {
                    v_last = v_p
                    v_last
                  }
                  v_start
                })
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("l")) {
                @bridge.checked_call(
                  v_ctx,
                  "lineTo",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_p]),
                  ]),
                )
                |> ignore
                ({
                  v_last = v_p
                  v_last
                })
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("c")) {
                @bridge.checked_call(
                  v_ctx,
                  "bezierCurveTo",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_p]),
                  ]),
                )
                |> ignore
                ({
                  v_last = @bridge.checked_call(v_p, "slice", [
                    @bridge.value(-@bridge.number(@bridge.value(2))),
                  ])
                  v_last
                })
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("v")) {
                @bridge.checked_call(
                  v_ctx,
                  "bezierCurveTo",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_last]),
                    @bridge.call(@bridge.global("Array"), "from", [v_p]),
                  ]),
                )
                |> ignore
                ({
                  v_last = @bridge.checked_call(v_p, "slice", [
                    @bridge.value(-@bridge.number(@bridge.value(2))),
                  ])
                  v_last
                })
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("y")) {
                @bridge.checked_call(
                  v_ctx,
                  "bezierCurveTo",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_p]),
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.checked_call(v_p, "slice", [
                        @bridge.value(-@bridge.number(@bridge.value(2))),
                      ]),
                    ]),
                  ]),
                )
                |> ignore
                ({
                  v_last = @bridge.checked_call(v_p, "slice", [
                    @bridge.value(-@bridge.number(@bridge.value(2))),
                  ])
                  v_last
                })
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("h")) {
                @bridge.checked_call(v_ctx, "closePath", []) |> ignore
                ({
                  v_last = v_start
                  v_last
                })
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("re")) {
                @bridge.checked_call(
                  v_ctx,
                  "rect",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_p]),
                  ]),
                )
                |> ignore
                ({
                  v_start = {
                    v_last = @bridge.checked_call(v_p, "slice", [
                      @bridge.value(0),
                      @bridge.value(2),
                    ])
                    v_last
                  }
                  v_start
                })
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("W")) ||
                @bridge.equal(checked_6302, @bridge.value("W*")) {
                ({
                  v_clip = if @bridge.truth(
                      @bridge.value(@bridge.equal(v_op, @bridge.value("W"))),
                    ) {
                    @bridge.value("nonzero")
                  } else {
                    @bridge.value("evenodd")
                  }
                  v_clip
                })
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("S")) ||
                @bridge.equal(checked_6302, @bridge.value("s")) ||
                @bridge.equal(checked_6302, @bridge.value("f")) ||
                @bridge.equal(checked_6302, @bridge.value("f*")) ||
                @bridge.equal(checked_6302, @bridge.value("B")) ||
                @bridge.equal(checked_6302, @bridge.value("b")) ||
                @bridge.equal(checked_6302, @bridge.value("B*")) ||
                @bridge.equal(checked_6302, @bridge.value("b*")) ||
                @bridge.equal(checked_6302, @bridge.value("n")) {
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.value(@bridge.equal(v_op, @bridge.value("s"))),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_op, @bridge.text(@bridge.value(0))),
                            @bridge.value("b"),
                          ),
                        )
                      },
                    ),
                  ) {
                  @bridge.checked_call(v_ctx, "closePath", []) |> ignore
                }
                if @bridge.truth(
                    @bridge.checked_call(
                      @bridge.construct(@bridge.global("RegExp"), [
                        @bridge.value("^[fBb]"),
                        @bridge.value(""),
                      ]),
                      "test",
                      [v_op],
                    ),
                  ) {
                  @bridge.put(
                    v_ctx,
                    "globalAlpha",
                    @bridge.get(v_state, "fill"),
                  )
                  |> ignore
                  @bridge.checked_call(v_ctx, "fill", [
                    if @bridge.truth(
                        @bridge.checked_call(v_op, "endsWith", [
                          @bridge.value("*"),
                        ]),
                      ) {
                      @bridge.value("evenodd")
                    } else {
                      @bridge.value("nonzero")
                    },
                  ])
                  |> ignore
                }
                if @bridge.truth(
                    @bridge.checked_call(
                      @bridge.construct(@bridge.global("RegExp"), [
                        @bridge.value("^[sSBb]"),
                        @bridge.value(""),
                      ]),
                      "test",
                      [v_op],
                    ),
                  ) {
                  @bridge.put(
                    v_ctx,
                    "globalAlpha",
                    @bridge.get(v_state, "stroke"),
                  )
                  |> ignore
                  @bridge.checked_call(v_ctx, "stroke", []) |> ignore
                }
                if @bridge.truth(v_clip) {
                  @bridge.checked_call(v_ctx, "clip", [v_clip]) |> ignore
                  ({
                    v_clip = @bridge.null_value
                    v_clip
                  })
                  |> ignore
                }
                @bridge.checked_call(v_ctx, "beginPath", []) |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("d")) {
                @bridge.checked_call(v_ctx, "setLineDash", [
                  @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                ])
                |> ignore
                @bridge.put(
                  v_ctx,
                  "lineDashOffset",
                  @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                )
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("J")) {
                @bridge.put(
                  v_ctx,
                  "lineCap",
                  @bridge.get(
                    @bridge.list([
                      @bridge.value("butt"),
                      @bridge.value("round"),
                      @bridge.value("square"),
                    ]),
                    @bridge.text(
                      @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                    ),
                  ),
                )
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("j")) {
                @bridge.put(
                  v_ctx,
                  "lineJoin",
                  @bridge.get(
                    @bridge.list([
                      @bridge.value("miter"),
                      @bridge.value("round"),
                      @bridge.value("bevel"),
                    ]),
                    @bridge.text(
                      @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                    ),
                  ),
                )
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("M")) {
                @bridge.put(
                  v_ctx,
                  "miterLimit",
                  @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                )
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("w")) {
                @bridge.put(
                  v_ctx,
                  "lineWidth",
                  @bridge.alternative(
                    @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                    () => {
                      @bridge.value(
                        @bridge.number(@bridge.value(1)) /
                        @bridge.number(v_scale),
                      )
                    },
                  ),
                )
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("stroke")) {
                @bridge.put(
                  v_ctx,
                  "strokeStyle",
                  @bridge.checked_invoke(v_color.val, [
                    @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                  ]),
                )
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("fill")) {
                @bridge.put(
                  v_ctx,
                  "fillStyle",
                  @bridge.checked_invoke(v_color.val, [
                    @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                  ]),
                )
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("alpha")) {
                @bridge.put(
                  v_state,
                  "stroke",
                  @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                )
                |> ignore
                @bridge.put(
                  v_state,
                  "fill",
                  @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                )
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("font")) {
                @bridge.put(
                  v_state,
                  "font",
                  @bridge.checked_invoke(v_font.val, [
                    @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                  ]),
                )
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("text")) {
                if @bridge.truth(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_p, @bridge.text(@bridge.value(3))),
                        @bridge.value(4),
                        ">=",
                      ),
                    ),
                  ) {
                  ({
                    v_text_clip = @bridge.or_else(v_text_clip, () => {
                      @bridge.checked_construct(@bridge.global("Path2D"), [])
                    })
                    v_text_clip
                  })
                  |> ignore
                }
                @bridge.checked_invoke(v_glyphs.val, [
                  v_ctx,
                  v_p,
                  v_state,
                  @bridge.get(v_page, "paths"),
                  v_outlines,
                  v_text_clip,
                ])
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("clipText")) {
                let v_transform : @bridge.V = @bridge.checked_call(
                  v_ctx,
                  "getTransform",
                  [],
                )
                @bridge.checked_call(v_ctx, "resetTransform", []) |> ignore
                @bridge.checked_call(v_ctx, "clip", [v_text_clip]) |> ignore
                @bridge.checked_call(v_ctx, "setTransform", [v_transform])
                |> ignore
                ({
                  v_text_clip = @bridge.null_value
                  v_text_clip
                })
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("shading")) {
                @bridge.checked_invoke(v_gradient.val, [
                  v_ctx,
                  v_p,
                  @bridge.get(v_state, "fill"),
                ])
                |> ignore
              } else if @bridge.equal(checked_6302, @bridge.value("image")) {
                let v_source : @bridge.V = @bridge.get(
                  @bridge.get(v_page, "images"),
                  @bridge.text(@bridge.get(v_p, @bridge.text(@bridge.value(0)))),
                )
                let v_image : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_picture.val, [
                    v_source,
                    @bridge.get(v_ctx, "fillStyle"),
                  ]),
                )
                @bridge.checked_call(v_signal, "throwIfAborted", []) |> ignore
                @bridge.checked_call(v_ctx, "save", []) |> ignore
                @bridge.put(v_ctx, "globalAlpha", @bridge.get(v_state, "fill"))
                |> ignore
                let v_matrix : @bridge.V = @bridge.checked_call(
                  v_ctx,
                  "getTransform",
                  [],
                )
                let v_downsample : @bridge.V = @bridge.alternative(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(@bridge.global("Math"), "hypot", [
                        @bridge.get(v_matrix, "a"),
                        @bridge.get(v_matrix, "b"),
                      ]),
                      @bridge.get(v_source, "width"),
                      "<",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_call(@bridge.global("Math"), "hypot", [
                          @bridge.get(v_matrix, "c"),
                          @bridge.get(v_matrix, "d"),
                        ]),
                        @bridge.get(v_source, "height"),
                        "<",
                      ),
                    )
                  },
                )
                @bridge.put(
                  v_ctx,
                  "imageSmoothingEnabled",
                  @bridge.alternative(@bridge.get(v_source, "interpolate"), () =>
                    v_downsample),
                )
                |> ignore
                @bridge.checked_call(v_ctx, "transform", [
                  @bridge.value(1),
                  @bridge.value(0),
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                  @bridge.value(0),
                  @bridge.value(1),
                ])
                |> ignore
                @bridge.checked_call(v_ctx, "drawImage", [
                  v_image,
                  @bridge.value(0),
                  @bridge.value(0),
                  @bridge.value(1),
                  @bridge.value(1),
                ])
                |> ignore
                @bridge.checked_call(v_ctx, "restore", []) |> ignore
              } else {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_invoke(@bridge.global("Error"), [
                      @bridge.value("Unsupported paint operation"),
                    ]),
                  ),
                )
              }
            }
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
  @bridge.object([("paintPage", v_paint_page.val)])
}
