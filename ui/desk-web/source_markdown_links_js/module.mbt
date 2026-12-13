///|
/// ui/rabbita-desk/source-markdown-links.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v__m_a_r_k_d_o_w_n__l_i_n_k__l_i_m_i_t_s : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_plans : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_escaped_length : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_destination : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_inline_link : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_excluded_source : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_markdown_links : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prepare_markdown_link_replacement : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_apply_markdown_link_replacement : Ref[@bridge.V] = Ref(@bridge.missing)
  // Parse a destination token, retaining angle brackets and backslash spelling.
  v_destination.val = @bridge.value((v_text : @bridge.V, v_start : @bridge.V) => {
    let mut v_index : @bridge.V = v_start
    let mut v_depth : @bridge.V = @bridge.value(0)
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_text, @bridge.text(v_index)),
            @bridge.value("<"),
          ),
        ),
      ) {
      ({
        v_index = @bridge.add(v_index, @bridge.value(1))
        v_index
      })
      |> ignore
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(v_index, @bridge.get(v_text, "length"), "<"),
              ),
            ) {
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.invoke(v_escaped_length.val, [v_text, v_index]),
                @bridge.value(2),
              ),
            ),
          ) {
          ({
            v_index = @bridge.add(v_index, @bridge.value(2))
            v_index
          })
          |> ignore
          continue
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_text, @bridge.text(v_index)),
                @bridge.value(">"),
              ),
            ),
          ) {
          return @bridge.object([
            ("start", v_start),
            ("end", @bridge.add(v_index, @bridge.value(1))),
          ])
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_text, @bridge.text(v_index)),
                  @bridge.value("<"),
                ),
              ),
              () => {
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("[\\r\\n\\u0000-\\u001f\\u007f]"),
                    @bridge.value(""),
                  ]),
                  "test",
                  [@bridge.get(v_text, @bridge.text(v_index))],
                )
              },
            ),
          ) {
          return @bridge.null_value
        }
        ({
          v_index = @bridge.add(v_index, @bridge.value(1))
          v_index
        })
        |> ignore
      }
      return @bridge.null_value
    }
    while @bridge.truth(
            @bridge.value(
              @bridge.compare(v_index, @bridge.get(v_text, "length"), "<"),
            ),
          ) {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.invoke(v_escaped_length.val, [v_text, v_index]),
              @bridge.value(2),
            ),
          ),
        ) {
        ({
          v_index = @bridge.add(v_index, @bridge.value(2))
          v_index
        })
        |> ignore
        continue
      }
      let v_char : @bridge.V = @bridge.get(v_text, @bridge.text(v_index))
      if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("[\\s<>\\u0000-\\u001f\\u007f]"),
              @bridge.value("u"),
            ]),
            "test",
            [v_char],
          ),
        ) {
        break
      }
      if @bridge.truth(@bridge.value(@bridge.equal(v_char, @bridge.value("(")))) {
        ({
          v_depth = @bridge.add(v_depth, @bridge.value(1))
          v_depth
        })
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                v_depth,
                @bridge.get(
                  v__m_a_r_k_d_o_w_n__l_i_n_k__l_i_m_i_t_s.val,
                  "depth",
                ),
                ">",
              ),
            ),
          ) {
          return @bridge.null_value
        }
      }
      if @bridge.truth(@bridge.value(@bridge.equal(v_char, @bridge.value(")")))) {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_depth))) {
          break
        }
        ({
          v_depth = @bridge.value(
            @bridge.number(v_depth) - @bridge.number(@bridge.value(1)),
          )
          v_depth
        })
        |> ignore
      }
      ({
        v_index = @bridge.add(v_index, @bridge.value(1))
        v_index
      })
      |> ignore
    }
    return if @bridge.truth(v_depth) {
      @bridge.null_value
    } else {
      @bridge.object([("start", v_start), ("end", v_index)])
    }
  })
  v_inline_link.val = @bridge.value((
    v_text : @bridge.V,
    v_start : @bridge.V,
    v_mask : @bridge.V,
  ) => {
    let v_image : @bridge.V = @bridge.value(
      @bridge.equal(
        @bridge.get(v_text, @bridge.text(v_start)),
        @bridge.value("!"),
      ),
    )
    let v_bracket : @bridge.V = @bridge.add(
      v_start,
      if @bridge.truth(v_image) {
        @bridge.value(1)
      } else {
        @bridge.value(0)
      },
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_text, @bridge.text(v_bracket)),
            @bridge.value("["),
          ),
        ),
      ) {
      return @bridge.null_value
    }
    let mut v_index : @bridge.V = @bridge.add(v_bracket, @bridge.value(1))
    let mut v_depth : @bridge.V = @bridge.value(1)
    while @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(v_index, @bridge.get(v_text, "length"), "<"),
              ),
              () => v_depth,
            ),
          ) {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(@bridge.get(v_mask, @bridge.text(v_index)), () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_text, @bridge.text(v_index)),
                  @bridge.value("\n"),
                ),
              )
            }),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_text, @bridge.text(v_index)),
                  @bridge.value("\r"),
                ),
              )
            },
          ),
        ) {
        return @bridge.null_value
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.invoke(v_escaped_length.val, [v_text, v_index]),
              @bridge.value(2),
            ),
          ),
        ) {
        ({
          v_index = @bridge.add(v_index, @bridge.value(2))
          v_index
        })
        |> ignore
        continue
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_text, @bridge.text(v_index)),
              @bridge.value("["),
            ),
          ),
        ) {
        ({
          v_depth = @bridge.add(v_depth, @bridge.value(1))
          v_depth
        })
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                v_depth,
                @bridge.get(
                  v__m_a_r_k_d_o_w_n__l_i_n_k__l_i_m_i_t_s.val,
                  "depth",
                ),
                ">",
              ),
            ),
          ) {
          return @bridge.null_value
        }
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_text, @bridge.text(v_index)),
              @bridge.value("]"),
            ),
          ),
        ) {
        ({
          v_depth = @bridge.value(
            @bridge.number(v_depth) - @bridge.number(@bridge.value(1)),
          )
          v_depth
        })
        |> ignore
      }
      ({
        v_index = @bridge.add(v_index, @bridge.value(1))
        v_index
      })
      |> ignore
    }
    if @bridge.truth(
        @bridge.alternative(v_depth, () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_text, @bridge.text(v_index)),
              @bridge.value("("),
            ),
          )
        }),
      ) {
      return @bridge.null_value
    }
    let v_label : @bridge.V = @bridge.call(v_text, "slice", [
      @bridge.add(v_bracket, @bridge.value(1)),
      @bridge.value(@bridge.number(v_index) - @bridge.number(@bridge.value(1))),
    ])
    if @bridge.truth(
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("\\]\\("),
            @bridge.value(""),
          ]),
          "test",
          [v_label],
        ),
      ) {
      return @bridge.null_value
    }
    ({
      v_index = @bridge.add(v_index, @bridge.value(1))
      v_index
    })
    |> ignore
    while @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_text, @bridge.text(v_index)),
                  @bridge.value(" "),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_text, @bridge.text(v_index)),
                    @bridge.value("\t"),
                  ),
                )
              },
            ),
          ) {
      ({
        v_index = @bridge.add(v_index, @bridge.value(1))
        v_index
      })
      |> ignore
    }
    let v_token : @bridge.V = @bridge.invoke(v_destination.val, [
      v_text, v_index,
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_token))) {
      return @bridge.null_value
    }
    ({
      v_index = @bridge.get(v_token, "end")
      v_index
    })
    |> ignore
    let v_spaced : @bridge.V = @bridge.alternative(
      @bridge.value(
        @bridge.equal(
          @bridge.get(v_text, @bridge.text(v_index)),
          @bridge.value(" "),
        ),
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_text, @bridge.text(v_index)),
            @bridge.value("\t"),
          ),
        )
      },
    )
    while @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_text, @bridge.text(v_index)),
                  @bridge.value(" "),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_text, @bridge.text(v_index)),
                    @bridge.value("\t"),
                  ),
                )
              },
            ),
          ) {
      ({
        v_index = @bridge.add(v_index, @bridge.value(1))
        v_index
      })
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(v_spaced, () => {
          @bridge.call(
            @bridge.list([
              @bridge.value("\""),
              @bridge.value("'"),
              @bridge.value("("),
            ]),
            "includes",
            [@bridge.get(v_text, @bridge.text(v_index))],
          )
        }),
      ) {
      let v_close : @bridge.V = if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_text, @bridge.text(v_index)),
              @bridge.value("("),
            ),
          ),
        ) {
        @bridge.value(")")
      } else {
        @bridge.get(v_text, @bridge.text(v_index))
      }
      ({
        v_index = @bridge.add(v_index, @bridge.value(1))
        v_index
      })
      |> ignore
      while @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(v_index, @bridge.get(v_text, "length"), "<"),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_text, @bridge.text(v_index)),
                      v_close,
                    ),
                  )
                },
              ),
            ) {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_text, @bridge.text(v_index)),
                  @bridge.value("\n"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_text, @bridge.text(v_index)),
                    @bridge.value("\r"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.null_value
        }
        ({
          v_index = @bridge.add(
            v_index,
            @bridge.invoke(v_escaped_length.val, [v_text, v_index]),
          )
          v_index
        })
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(@bridge.get(v_text, @bridge.text(v_index)), v_close),
          ),
        ) {
        return @bridge.null_value
      }
      ({
        v_index = @bridge.add(v_index, @bridge.value(1))
        v_index
      })
      |> ignore
      while @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_text, @bridge.text(v_index)),
                    @bridge.value(" "),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_text, @bridge.text(v_index)),
                      @bridge.value("\t"),
                    ),
                  )
                },
              ),
            ) {
        ({
          v_index = @bridge.add(v_index, @bridge.value(1))
          v_index
        })
        |> ignore
      }
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_text, @bridge.text(v_index)),
            @bridge.value(")"),
          ),
        ),
      ) {
      return @bridge.null_value
    }
    {
      let mut v_pos : @bridge.V = v_bracket
      while @bridge.truth(@bridge.value(@bridge.compare(v_pos, v_index, "<="))) {
        if @bridge.truth(@bridge.get(v_mask, @bridge.text(v_pos))) {
          return @bridge.null_value
        }
        ({
          v_pos = @bridge.add(v_pos, @bridge.value(1))
          v_pos
        })
        |> ignore
      }
    }
    return @bridge.object([
      (
        "kind",
        if @bridge.truth(v_image) {
          @bridge.value("image")
        } else {
          @bridge.value("link")
        },
      ),
      ("label", v_label),
      ("start", v_start),
      ("end", @bridge.add(v_index, @bridge.value(1))),
      ("destinationStart", @bridge.get(v_token, "start")),
      ("destinationEnd", @bridge.get(v_token, "end")),
      (
        "destination",
        @bridge.call(v_text, "slice", [
          @bridge.get(v_token, "start"),
          @bridge.get(v_token, "end"),
        ]),
      ),
    ])
  })
  v_excluded_source.val = @bridge.value((v_text : @bridge.V) => {
    let v_mask : @bridge.V = @bridge.construct(@bridge.global("Uint8Array"), [
      @bridge.get(v_text, "length"),
    ])
    let mut v_offset : @bridge.V = @bridge.value(0)
    let mut v_fence : @bridge.V = @bridge.null_value
    let mut v_front_matter : @bridge.V = @bridge.value(false)
    let mut v_html : @bridge.V = @bridge.value(false)
    let mut v_reference : @bridge.V = @bridge.value(false)
    let v_lines : @bridge.V = @bridge.call(v_text, "split", [
      @bridge.value("\n"),
    ])
    {
      let mut v_number : @bridge.V = @bridge.value(0)
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(v_number, @bridge.get(v_lines, "length"), "<"),
              ),
            ) {
        let v_raw : @bridge.V = @bridge.get(v_lines, @bridge.text(v_number))
        let v_line : @bridge.V = @bridge.call(v_raw, "replace", [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("\\r$"),
            @bridge.value(""),
          ]),
          @bridge.value(""),
        ])
        let v_end : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
          @bridge.get(v_text, "length"),
          @bridge.add(
            @bridge.add(v_offset, @bridge.get(v_raw, "length")),
            @bridge.value(1),
          ),
        ])
        let mut v_excluded : @bridge.V = @bridge.value(false)
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.call(v_line, "trim", []))),
          ) {
          ({
            v_reference = @bridge.value(false)
            v_reference
          })
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(@bridge.value(!@bridge.truth(v_fence)), () => {
                @bridge.value(!@bridge.truth(v_html))
              }),
              () => {
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("^ {0,3}\\[(?:\\\\.|[^\\]\\\\])+\\]:"),
                    @bridge.value(""),
                  ]),
                  "test",
                  [v_line],
                )
              },
            ),
          ) {
          ({
            v_reference = @bridge.value(true)
            v_reference
          })
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(@bridge.equal(v_number, @bridge.value(0))),
              () => {
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("^(---|\\+\\+\\+)$"),
                    @bridge.value(""),
                  ]),
                  "test",
                  [v_line],
                )
              },
            ),
          ) {
          ({
            v_front_matter = v_line
            v_front_matter
          })
          |> ignore
        }
        if @bridge.truth(v_front_matter) {
          ({
            v_excluded = @bridge.value(true)
            v_excluded
          })
          |> ignore
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(@bridge.compare(v_number, @bridge.value(0), ">")),
                () => {
                  @bridge.alternative(
                    @bridge.value(@bridge.equal(v_line, v_front_matter)),
                    () => {
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(v_front_matter, @bridge.value("---")),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(v_line, @bridge.value("...")),
                          )
                        },
                      )
                    },
                  )
                },
              ),
            ) {
            ({
              v_front_matter = @bridge.value(false)
              v_front_matter
            })
            |> ignore
          }
        } else {
          let v_content : @bridge.V = @bridge.call(v_line, "replace", [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^(?: {0,3}> ?)* {0,3}(?:(?:[-+*]|\\d+[.)])\\s+)?"),
              @bridge.value(""),
            ]),
            @bridge.value(""),
          ])
          let v_marker : @bridge.V = @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^(`{3,}|~{3,})(.*)$"),
              @bridge.value(""),
            ]),
            "exec",
            [v_content],
          )
          if @bridge.truth(v_fence) {
            ({
              v_excluded = @bridge.value(true)
              v_excluded
            })
            |> ignore
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(v_marker, () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            @bridge.get(
                              v_marker,
                              @bridge.text(@bridge.value(1)),
                            ),
                            @bridge.text(@bridge.value(0)),
                          ),
                          @bridge.get(v_fence, @bridge.text(@bridge.value(0))),
                        ),
                      )
                    }),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(
                            @bridge.get(
                              v_marker,
                              @bridge.text(@bridge.value(1)),
                            ),
                            "length",
                          ),
                          @bridge.get(v_fence, "length"),
                          ">=",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(
                          @bridge.get(v_marker, @bridge.text(@bridge.value(2))),
                          "trim",
                          [],
                        ),
                      ),
                    )
                  },
                ),
              ) {
              ({
                v_fence = @bridge.null_value
                v_fence
              })
              |> ignore
            }
          } else if @bridge.truth(
              @bridge.and_then(v_marker, () => {
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.get(v_marker, @bridge.text(@bridge.value(1))),
                        @bridge.text(@bridge.value(0)),
                      ),
                      @bridge.value("`"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(
                          @bridge.get(v_marker, @bridge.text(@bridge.value(2))),
                          "includes",
                          [@bridge.value("`")],
                        ),
                      ),
                    )
                  },
                )
              }),
            ) {
            ({
              v_fence = @bridge.get(v_marker, @bridge.text(@bridge.value(1)))
              v_fence
            })
            |> ignore
            ({
              v_excluded = @bridge.value(true)
              v_excluded
            })
            |> ignore
          } else {
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.call(v_line, "trim", []))),
              ) {
              ({
                v_html = @bridge.value(false)
                v_html
              })
              |> ignore
            }
            if @bridge.truth(
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value(
                      "<(?:!--|\\?|!\\[CDATA\\[|\\/?[A-Za-z][A-Za-z0-9-]*(?:\\s|>|\\/>))",
                    ),
                    @bridge.value(""),
                  ]),
                  "test",
                  [
                    @bridge.call(v_line, "replace", [
                      @bridge.construct(@bridge.global("RegExp"), [
                        @bridge.value("\\]\\([ \\t]*<[^<>\\r\\n]*>"),
                        @bridge.value("g"),
                      ]),
                      @bridge.value("](__destination__"),
                    ]),
                  ],
                ),
              ) {
              ({
                v_html = @bridge.value(true)
                v_html
              })
              |> ignore
            }
            ({
              v_excluded = @bridge.alternative(v_html, () => {
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("^(?: {4}|\\t| {0,3}>)"),
                    @bridge.value(""),
                  ]),
                  "test",
                  [v_line],
                )
              })
              v_excluded
            })
            |> ignore
          }
        }
        if @bridge.truth(@bridge.alternative(v_excluded, () => v_reference)) {
          @bridge.call(v_mask, "fill", [@bridge.value(1), v_offset, v_end])
          |> ignore
        }
        ({
          v_offset = v_end
          v_offset
        })
        |> ignore
        ({
          v_number = @bridge.add(v_number, @bridge.value(1))
          v_number
        })
        |> ignore
      }
    }
    let mut v_ticks : @bridge.V = @bridge.value(0)
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(v_index, @bridge.get(v_text, "length"), "<"),
              ),
            ) {
        if @bridge.truth(@bridge.get(v_mask, @bridge.text(v_index))) {
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
          continue
        }
        if @bridge.truth(
            @bridge.and_then(@bridge.value(!@bridge.truth(v_ticks)), () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.invoke(v_escaped_length.val, [v_text, v_index]),
                  @bridge.value(2),
                ),
              )
            }),
          ) {
          ({
            v_index = @bridge.add(v_index, @bridge.value(2))
            v_index
          })
          |> ignore
          continue
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_text, @bridge.text(v_index)),
                @bridge.value("`"),
              ),
            ),
          ) {
          let mut v_end : @bridge.V = @bridge.add(v_index, @bridge.value(1))
          while @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_text, @bridge.text(v_end)),
                        @bridge.value("`"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_mask, @bridge.text(v_end))),
                      )
                    },
                  ),
                ) {
            ({
              v_end = @bridge.add(v_end, @bridge.value(1))
              v_end
            })
            |> ignore
          }
          let v_count : @bridge.V = @bridge.value(
            @bridge.number(v_end) - @bridge.number(v_index),
          )
          @bridge.call(v_mask, "fill", [@bridge.value(1), v_index, v_end])
          |> ignore
          if @bridge.truth(@bridge.value(!@bridge.truth(v_ticks))) {
            ({
              v_ticks = v_count
              v_ticks
            })
            |> ignore
          } else if @bridge.truth(
              @bridge.value(@bridge.equal(v_ticks, v_count)),
            ) {
            ({
              v_ticks = @bridge.value(0)
              v_ticks
            })
            |> ignore
          }
          ({
            v_index = v_end
            v_index
          })
          |> ignore
        } else {
          if @bridge.truth(v_ticks) {
            @bridge.put(v_mask, @bridge.text(v_index), @bridge.value(1))
            |> ignore
          }
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
        }
      }
    }
    return v_mask
  })
  v_markdown_links.val = @bridge.value((v_text : @bridge.V) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.value(@bridge.kind(v_text)),
              @bridge.value("string"),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_text, "length"),
                @bridge.get(
                  v__m_a_r_k_d_o_w_n__l_i_n_k__l_i_m_i_t_s.val,
                  "characters",
                ),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Markdown link inspection requires at most 120,000 UTF-16 units.",
          ),
        ]),
      )
    }
    let v_mask : @bridge.V = @bridge.invoke(v_excluded_source.val, [v_text])
    let v_links : @bridge.V = @bridge.list([])
    let mut v_line : @bridge.V = @bridge.value(1)
    let mut v_line_start : @bridge.V = @bridge.value(0)
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(v_index, @bridge.get(v_text, "length"), "<"),
              ),
            ) {
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_text, @bridge.text(v_index)),
                @bridge.value("\n"),
              ),
            ),
          ) {
          ({
            v_line = @bridge.add(v_line, @bridge.value(1))
            v_line
          })
          |> ignore
          ({
            v_line_start = @bridge.add(v_index, @bridge.value(1))
            v_line_start
          })
          |> ignore
        }
        if @bridge.truth(@bridge.get(v_mask, @bridge.text(v_index))) {
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
          continue
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.invoke(v_escaped_length.val, [v_text, v_index]),
                @bridge.value(2),
              ),
            ),
          ) {
          ({
            v_index = @bridge.add(v_index, @bridge.value(2))
            v_index
          })
          |> ignore
          continue
        }
        let v_link : @bridge.V = if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_text, @bridge.text(v_index)),
                  @bridge.value("["),
                ),
              ),
              () => {
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_text, @bridge.text(v_index)),
                      @bridge.value("!"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          v_text,
                          @bridge.text(@bridge.add(v_index, @bridge.value(1))),
                        ),
                        @bridge.value("["),
                      ),
                    )
                  },
                )
              },
            ),
          ) {
          @bridge.invoke(v_inline_link.val, [v_text, v_index, v_mask])
        } else {
          @bridge.null_value
        }
        if @bridge.truth(v_link) {
          @bridge.call(v_links, "push", [
            @bridge.call(@bridge.global("Object"), "freeze", [
              {
                let object_5985 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_5985, v_link,
                ])
                |> ignore
                @bridge.put(object_5985, "line", v_line) |> ignore
                @bridge.put(
                  object_5985,
                  "column",
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_link, "destinationStart")) -
                      @bridge.number(v_line_start),
                    ),
                    @bridge.value(1),
                  ),
                )
                |> ignore
                object_5985
              },
            ]),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_links, "length"),
                  @bridge.get(
                    v__m_a_r_k_d_o_w_n__l_i_n_k__l_i_m_i_t_s.val,
                    "links",
                  ),
                  ">",
                ),
              ),
            ) {
            return @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value(
                  "Markdown link inspection is limited to 1,000 supported links; no partial replacement is available.",
                ),
              ]),
            )
          }
          ({
            v_index = @bridge.get(v_link, "end")
            v_index
          })
          |> ignore
        } else {
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
        }
      }
    }
    return @bridge.call(@bridge.global("Object"), "freeze", [v_links])
  })
  v_prepare_markdown_link_replacement.val = @bridge.value((
    v_text : @bridge.V,
    v_destination_start : @bridge.V,
    v_replacement : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_scope : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value("one")
    })
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.list([@bridge.value("one"), @bridge.value("matching")]),
              "includes",
              [v_scope],
            ),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Choose one occurrence or all exact matching destinations.",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.value(@bridge.kind(v_replacement)),
              @bridge.value("string"),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_replacement, "length"),
                @bridge.get(
                  v__m_a_r_k_d_o_w_n__l_i_n_k__l_i_m_i_t_s.val,
                  "characters",
                ),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Replacement destination is too large."),
        ]),
      )
    }
    let v_parsed : @bridge.V = @bridge.invoke(v_inline_link.val, [
      @bridge.value("[link](" + @bridge.text(v_replacement) + ")"),
      @bridge.value(0),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_parsed)), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_parsed, "destination"),
                v_replacement,
              ),
            )
          }),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_parsed, "end"),
                @bridge.add(
                  @bridge.get(v_replacement, "length"),
                  @bridge.value(8),
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Enter one Markdown destination token: docs/guide.md or <docs/user guide.md>. Escape parentheses or balance them. Do not include a title.",
          ),
        ]),
      )
    }
    let v_links : @bridge.V = @bridge.invoke(v_markdown_links.val, [v_text])
    let v_selected : @bridge.V = @bridge.call(v_links, "find", [
      @bridge.value((v_link : @bridge.V) => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_link, "destinationStart"),
            v_destination_start,
          ),
        )
      }),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_selected))) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "The selected link is no longer available. Inspect the current draft again.",
          ),
        ]),
      )
    }
    let v_matches : @bridge.V = @bridge.call(v_links, "filter", [
      @bridge.value((v_link : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_scope, @bridge.value("one"))),
          ) {
          @bridge.value(@bridge.equal(v_link, v_selected))
        } else {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_link, "destination"),
              @bridge.get(v_selected, "destination"),
            ),
          )
        }
      }),
    ])
    let mut v_output : @bridge.V = v_text
    for
      item_7360 in @bridge.entries(
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_matches]),
            ]),
          ),
          "reverse",
          [],
        ),
      ) {
      let v_match : @bridge.V = item_7360
      ({
        v_output = @bridge.add(
          @bridge.add(
            @bridge.call(v_output, "slice", [
              @bridge.value(0),
              @bridge.get(v_match, "destinationStart"),
            ]),
            v_replacement,
          ),
          @bridge.call(v_output, "slice", [
            @bridge.get(v_match, "destinationEnd"),
          ]),
        )
        v_output
      })
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_output, "length"),
            @bridge.get(
              v__m_a_r_k_d_o_w_n__l_i_n_k__l_i_m_i_t_s.val,
              "characters",
            ),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Result exceeds the 120,000 UTF-16-unit inspection limit.",
          ),
        ]),
      )
    }
    let v_updated : @bridge.V = @bridge.invoke(v_markdown_links.val, [v_output])
    let mut v_delta : @bridge.V = @bridge.value(0)
    let v_same_structure : @bridge.V = @bridge.and_then(
      @bridge.value(
        @bridge.equal(
          @bridge.get(v_updated, "length"),
          @bridge.get(v_links, "length"),
        ),
      ),
      () => {
        @bridge.call(v_links, "every", [
          @bridge.value((v_link : @bridge.V, v_index : @bridge.V) => {
            let v_changed : @bridge.V = @bridge.call(v_matches, "includes", [
              v_link,
            ])
            let v_current : @bridge.V = @bridge.get(
              v_updated,
              @bridge.text(v_index),
            )
            let v_same : @bridge.V = @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_current, "destinationStart"),
                      @bridge.add(
                        @bridge.get(v_link, "destinationStart"),
                        v_delta,
                      ),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_current, "kind"),
                        @bridge.get(v_link, "kind"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_current, "label"),
                      @bridge.get(v_link, "label"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_current, "destination"),
                    if @bridge.truth(v_changed) {
                      v_replacement
                    } else {
                      @bridge.get(v_link, "destination")
                    },
                  ),
                )
              },
            )
            if @bridge.truth(v_changed) {
              ({
                v_delta = @bridge.add(
                  v_delta,
                  @bridge.value(
                    @bridge.number(@bridge.get(v_replacement, "length")) -
                    @bridge.number(
                      @bridge.get(@bridge.get(v_link, "destination"), "length"),
                    ),
                  ),
                )
                v_delta
              })
              |> ignore
            }
            return v_same
          }),
        ])
      },
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_same_structure))) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Destination would change Markdown inspection structure. Use a different destination token; use <> for an empty destination with a title.",
          ),
        ]),
      )
    }
    let v_plan : @bridge.V = @bridge.call(@bridge.global("Object"), "freeze", [
      @bridge.object([
        ("text", v_text),
        ("destinationStart", v_destination_start),
        ("replacement", v_replacement),
        ("scope", v_scope),
        ("before", @bridge.get(v_selected, "destination")),
        (
          "matches",
          @bridge.call(@bridge.global("Object"), "freeze", [v_matches]),
        ),
        ("output", v_output),
        (
          "changed",
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_selected, "destination"),
              v_replacement,
            ),
          ),
        ),
      ]),
    ])
    @bridge.call(v_plans.val, "add", [v_plan]) |> ignore
    return v_plan
  })
  v_apply_markdown_link_replacement.val = @bridge.value((
    v_plan : @bridge.V,
    v_text : @bridge.V,
    v_destination_start : @bridge.V,
    v_replacement : @bridge.V,
    v_scope : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_plan)), () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.call(v_plans.val, "has", [v_plan])),
                  )
                }),
                () => {
                  @bridge.value(
                    !@bridge.equal(@bridge.get(v_plan, "text"), v_text),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_plan, "destinationStart"),
                    v_destination_start,
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_plan, "replacement"),
                  v_replacement,
                ),
              )
            },
          ),
          () => {
            @bridge.value(!@bridge.equal(@bridge.get(v_plan, "scope"), v_scope))
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Draft, selected link, replacement or scope changed. Preview the link replacement again.",
          ),
        ]),
      )
    }
    return @bridge.get(v_plan, "output")
  })
  v__m_a_r_k_d_o_w_n__l_i_n_k__l_i_m_i_t_s.val = @bridge.call(
    @bridge.global("Object"),
    "freeze",
    [
      @bridge.object([
        ("characters", @bridge.value(120000)),
        ("links", @bridge.value(1000)),
        ("depth", @bridge.value(32)),
      ]),
    ],
  )
  v_plans.val = @bridge.construct(@bridge.global("WeakSet"), [])
  let v_punctuation : @bridge.V = @bridge.construct(@bridge.global("RegExp"), [
    @bridge.value("[!\"#$%&'()*+,\\-./:;<=>?@[\\\\\\]^_`{|}~]"),
    @bridge.value(""),
  ])
  v_escaped_length.val = @bridge.value((v_text : @bridge.V, v_index : @bridge.V) => {
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_text, @bridge.text(v_index)),
              @bridge.value("\\"),
            ),
          ),
          () => {
            @bridge.call(v_punctuation, "test", [
              @bridge.alternative(
                @bridge.get(
                  v_text,
                  @bridge.text(@bridge.add(v_index, @bridge.value(1))),
                ),
                () => @bridge.value(""),
              ),
            ])
          },
        ),
      ) {
      @bridge.value(2)
    } else {
      @bridge.value(1)
    }
  })
  @bridge.object([
    ("MARKDOWN_LINK_LIMITS", v__m_a_r_k_d_o_w_n__l_i_n_k__l_i_m_i_t_s.val),
    ("markdownLinks", v_markdown_links.val),
    ("prepareMarkdownLinkReplacement", v_prepare_markdown_link_replacement.val),
    ("applyMarkdownLinkReplacement", v_apply_markdown_link_replacement.val),
  ])
}
