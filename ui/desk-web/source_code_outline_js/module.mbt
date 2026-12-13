///|
/// ui/rabbita-desk/source-code-outline.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_code_outline : Ref[@bridge.V] = Ref(@bridge.missing)
  // A lexical navigation aid over the current draft, never compiler symbol truth.
  v_code_outline.val = @bridge.value((
    v_text : @bridge.V,
    v_language : @bridge.V,
  ) => {
    let v_entries : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.list([
                @bridge.value("MoonBit"),
                @bridge.value("JavaScript"),
                @bridge.value("TypeScript"),
                @bridge.value("Python"),
              ]),
              "includes",
              [v_language],
            ),
          ),
        ),
      ) {
      return @bridge.object([
        ("supported", @bridge.value(false)),
        ("entries", @bridge.list([])),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_text, "length"),
            @bridge.value(120000),
            ">",
          ),
        ),
      ) {
      return @bridge.object([
        ("supported", @bridge.value(true)),
        ("entries", @bridge.list([])),
        (
          "unavailable",
          @bridge.value(
            "Code outline unavailable above 120,000 UTF-16 characters",
          ),
        ),
      ])
    }
    let v_chars : @bridge.V = @bridge.call(v_text, "split", [@bridge.value("")])
    let mut v_quote : @bridge.V = @bridge.value("")
    let mut v_block : @bridge.V = @bridge.value(false)
    let mut v_line_comment : @bridge.V = @bridge.value(false)
    let mut v_last_token : @bridge.V = @bridge.value("")
    let v_javascript : @bridge.V = @bridge.alternative(
      @bridge.value(@bridge.equal(v_language, @bridge.value("JavaScript"))),
      () => {
        @bridge.value(@bridge.equal(v_language, @bridge.value("TypeScript")))
      },
    )
    let v_expression_start : @bridge.V = @bridge.construct(
      @bridge.global("Set"),
      [
        @bridge.list([
          @bridge.value(""),
          @bridge.value("="),
          @bridge.value("("),
          @bridge.value("["),
          @bridge.value("{"),
          @bridge.value(","),
          @bridge.value(":"),
          @bridge.value(";"),
          @bridge.value("!"),
          @bridge.value("?"),
          @bridge.value("&"),
          @bridge.value("|"),
          @bridge.value("+"),
          @bridge.value("-"),
          @bridge.value("*"),
          @bridge.value("%"),
          @bridge.value("^"),
          @bridge.value("~"),
          @bridge.value("<"),
          @bridge.value(">"),
          @bridge.value("return"),
          @bridge.value("throw"),
          @bridge.value("case"),
          @bridge.value("delete"),
          @bridge.value("void"),
          @bridge.value("typeof"),
          @bridge.value("instanceof"),
          @bridge.value("in"),
          @bridge.value("of"),
          @bridge.value("yield"),
          @bridge.value("await"),
        ]),
      ],
    )
    let v_blank : @bridge.V = @bridge.value((v_i : @bridge.V) => {
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_chars, @bridge.text(v_i)),
                @bridge.value("\n"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_chars, @bridge.text(v_i)),
                  @bridge.value("\r"),
                ),
              )
            },
          ),
        ) {
        @bridge.put(v_chars, @bridge.text(v_i), @bridge.value(" ")) |> ignore
      }
      @bridge.missing
    })
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(v_i, @bridge.get(v_text, "length"), "<"),
              ),
            ) {
        let v_c : @bridge.V = @bridge.get(v_text, @bridge.text(v_i))
        let v_next : @bridge.V = @bridge.get(
          v_text,
          @bridge.text(@bridge.add(v_i, @bridge.value(1))),
        )
        if @bridge.truth(v_line_comment) {
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_c, @bridge.value("\n"))),
            ) {
            ({
              v_line_comment = @bridge.value(false)
              v_line_comment
            })
            |> ignore
          } else {
            @bridge.invoke(v_blank, [v_i]) |> ignore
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
          continue
        }
        if @bridge.truth(v_block) {
          @bridge.invoke(v_blank, [v_i]) |> ignore
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_c, @bridge.value("*"))),
                () => @bridge.value(@bridge.equal(v_next, @bridge.value("/"))),
              ),
            ) {
            @bridge.invoke(v_blank, [
              {
                v_i = @bridge.add(v_i, @bridge.value(1))
                v_i
              },
            ])
            |> ignore
            ({
              v_block = @bridge.value(false)
              v_block
            })
            |> ignore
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
          continue
        }
        if @bridge.truth(v_quote) {
          @bridge.invoke(v_blank, [v_i]) |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_c, @bridge.value("\\"))),
            ) {
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.add(v_i, @bridge.value(1)),
                    @bridge.get(v_text, "length"),
                    "<",
                  ),
                ),
              ) {
              @bridge.invoke(v_blank, [
                {
                  v_i = @bridge.add(v_i, @bridge.value(1))
                  v_i
                },
              ])
              |> ignore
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
            continue
          }
          if @bridge.truth(@bridge.call(v_text, "startsWith", [v_quote, v_i])) {
            {
              let mut v_j : @bridge.V = @bridge.value(1)
              while @bridge.truth(
                      @bridge.value(
                        @bridge.compare(
                          v_j,
                          @bridge.get(v_quote, "length"),
                          "<",
                        ),
                      ),
                    ) {
                @bridge.invoke(v_blank, [@bridge.add(v_i, v_j)]) |> ignore
                ({
                  let prior = v_j
                  ({
                    v_j = @bridge.add(v_j, @bridge.value(1))
                    v_j
                  })
                  |> ignore
                  prior
                })
                |> ignore
              }
            }
            ({
              v_i = @bridge.add(
                v_i,
                @bridge.value(
                  @bridge.number(@bridge.get(v_quote, "length")) -
                  @bridge.number(@bridge.value(1)),
                ),
              )
              v_i
            })
            |> ignore
            ({
              v_quote = @bridge.value("")
              v_quote
            })
            |> ignore
            ({
              v_last_token = @bridge.value("literal")
              v_last_token
            })
            |> ignore
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(v_javascript, () => {
                  @bridge.value(@bridge.equal(v_c, @bridge.value("\n")))
                }),
                () => @bridge.value(!@bridge.equal(v_quote, @bridge.value("`"))),
              ),
            ) {
            ({
              v_quote = @bridge.value("")
              v_quote
            })
            |> ignore
            ({
              v_last_token = @bridge.value("")
              v_last_token
            })
            |> ignore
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
          continue
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(v_language, @bridge.value("Python")),
                ),
                () => @bridge.value(@bridge.equal(v_c, @bridge.value("#"))),
              ),
              () => {
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.value(
                      !@bridge.equal(v_language, @bridge.value("Python")),
                    ),
                    () => @bridge.value(@bridge.equal(v_c, @bridge.value("/"))),
                  ),
                  () => @bridge.value(@bridge.equal(v_next, @bridge.value("/"))),
                )
              },
            ),
          ) {
          ({
            v_line_comment = @bridge.value(true)
            v_line_comment
          })
          |> ignore
          @bridge.invoke(v_blank, [v_i]) |> ignore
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
          continue
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  !@bridge.equal(v_language, @bridge.value("Python")),
                ),
                () => @bridge.value(@bridge.equal(v_c, @bridge.value("/"))),
              ),
              () => @bridge.value(@bridge.equal(v_next, @bridge.value("*"))),
            ),
          ) {
          ({
            v_block = @bridge.value(true)
            v_block
          })
          |> ignore
          @bridge.invoke(v_blank, [v_i]) |> ignore
          @bridge.invoke(v_blank, [
            {
              v_i = @bridge.add(v_i, @bridge.value(1))
              v_i
            },
          ])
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
          continue
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(v_javascript, () => {
                @bridge.value(@bridge.equal(v_c, @bridge.value("/")))
              }),
              () => @bridge.call(v_expression_start, "has", [v_last_token]),
            ),
          ) {
          let mut v_end : @bridge.V = @bridge.add(v_i, @bridge.value(1))
          let mut v_character_class : @bridge.V = @bridge.value(false)
          while @bridge.truth(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.compare(
                          v_end,
                          @bridge.get(v_text, "length"),
                          "<",
                        ),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_text, @bridge.text(v_end)),
                            @bridge.value("\n"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_text, @bridge.text(v_end)),
                          @bridge.value("\r"),
                        ),
                      )
                    },
                  ),
                ) {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_text, @bridge.text(v_end)),
                    @bridge.value("\\"),
                  ),
                ),
              ) {
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          v_text,
                          @bridge.text(@bridge.add(v_end, @bridge.value(1))),
                        ),
                        @bridge.value("\n"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(
                            v_text,
                            @bridge.text(@bridge.add(v_end, @bridge.value(1))),
                          ),
                          @bridge.value("\r"),
                        ),
                      )
                    },
                  ),
                ) {
                ({
                  let prior = v_end
                  ({
                    v_end = @bridge.add(v_end, @bridge.value(1))
                    v_end
                  })
                  |> ignore
                  prior
                })
                |> ignore
              }
              ({
                let prior = v_end
                ({
                  v_end = @bridge.add(v_end, @bridge.value(1))
                  v_end
                })
                |> ignore
                prior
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
              continue
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_text, @bridge.text(v_end)),
                    @bridge.value("["),
                  ),
                ),
              ) {
              ({
                v_character_class = @bridge.value(true)
                v_character_class
              })
              |> ignore
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_text, @bridge.text(v_end)),
                    @bridge.value("]"),
                  ),
                ),
              ) {
              ({
                v_character_class = @bridge.value(false)
                v_character_class
              })
              |> ignore
            } else if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_text, @bridge.text(v_end)),
                      @bridge.value("/"),
                    ),
                  ),
                  () => @bridge.value(!@bridge.truth(v_character_class)),
                ),
              ) {
              ({
                let prior = v_end
                ({
                  v_end = @bridge.add(v_end, @bridge.value(1))
                  v_end
                })
                |> ignore
                prior
              })
              |> ignore
              while @bridge.truth(
                      @bridge.call(
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("[A-Za-z]"),
                          @bridge.value(""),
                        ]),
                        "test",
                        [
                          @bridge.alternative(
                            @bridge.get(v_text, @bridge.text(v_end)),
                            () => @bridge.value(""),
                          ),
                        ],
                      ),
                    ) {
                ({
                  let prior = v_end
                  ({
                    v_end = @bridge.add(v_end, @bridge.value(1))
                    v_end
                  })
                  |> ignore
                  prior
                })
                |> ignore
              }
              break
            }
            ({
              let prior = v_end
              ({
                v_end = @bridge.add(v_end, @bridge.value(1))
                v_end
              })
              |> ignore
              prior
            })
            |> ignore
          }
          ({
            v_end = @bridge.call(@bridge.global("Math"), "min", [
              v_end,
              @bridge.get(v_text, "length"),
            ])
            v_end
          })
          |> ignore
          {
            let mut v_j : @bridge.V = v_i
            while @bridge.truth(@bridge.value(@bridge.compare(v_j, v_end, "<"))) {
              @bridge.invoke(v_blank, [v_j]) |> ignore
              ({
                let prior = v_j
                ({
                  v_j = @bridge.add(v_j, @bridge.value(1))
                  v_j
                })
                |> ignore
                prior
              })
              |> ignore
            }
          }
          ({
            v_i = @bridge.value(
              @bridge.number(v_end) - @bridge.number(@bridge.value(1)),
            )
            v_i
          })
          |> ignore
          ({
            v_last_token = @bridge.value("literal")
            v_last_token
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
          continue
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(@bridge.equal(v_c, @bridge.value("\""))),
                () => @bridge.value(@bridge.equal(v_c, @bridge.value("'"))),
              ),
              () => @bridge.value(@bridge.equal(v_c, @bridge.value("`"))),
            ),
          ) {
          ({
            v_quote = if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(v_language, @bridge.value("Python")),
                  ),
                  () => {
                    @bridge.call(v_text, "startsWith", [
                      @bridge.call(v_c, "repeat", [@bridge.value(3)]),
                      v_i,
                    ])
                  },
                ),
              ) {
              @bridge.call(v_c, "repeat", [@bridge.value(3)])
            } else {
              v_c
            }
            v_quote
          })
          |> ignore
          {
            let mut v_j : @bridge.V = @bridge.value(0)
            while @bridge.truth(
                    @bridge.value(
                      @bridge.compare(v_j, @bridge.get(v_quote, "length"), "<"),
                    ),
                  ) {
              @bridge.invoke(v_blank, [@bridge.add(v_i, v_j)]) |> ignore
              ({
                let prior = v_j
                ({
                  v_j = @bridge.add(v_j, @bridge.value(1))
                  v_j
                })
                |> ignore
                prior
              })
              |> ignore
            }
          }
          ({
            v_i = @bridge.add(
              v_i,
              @bridge.value(
                @bridge.number(@bridge.get(v_quote, "length")) -
                @bridge.number(@bridge.value(1)),
              ),
            )
            v_i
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
          continue
        }
        if @bridge.truth(
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("\\s"),
                @bridge.value(""),
              ]),
              "test",
              [v_c],
            ),
          ) {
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
          continue
        }
        if @bridge.truth(
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("[A-Za-z_$0-9]"),
                @bridge.value(""),
              ]),
              "test",
              [v_c],
            ),
          ) {
          let v_start : @bridge.V = v_i
          while @bridge.truth(
                  @bridge.call(
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("[\\w$]"),
                      @bridge.value(""),
                    ]),
                    "test",
                    [
                      @bridge.alternative(
                        @bridge.get(
                          v_text,
                          @bridge.text(@bridge.add(v_i, @bridge.value(1))),
                        ),
                        () => @bridge.value(""),
                      ),
                    ],
                  ),
                ) {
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
          ({
            v_last_token = @bridge.call(v_text, "slice", [
              v_start,
              @bridge.add(v_i, @bridge.value(1)),
            ])
            v_last_token
          })
          |> ignore
        } else if @bridge.truth(
            @bridge.and_then(
              @bridge.alternative(
                @bridge.value(@bridge.equal(v_c, @bridge.value("+"))),
                () => @bridge.value(@bridge.equal(v_c, @bridge.value("-"))),
              ),
              () => @bridge.value(@bridge.equal(v_next, v_c)),
            ),
          ) {
          ({
            v_last_token = @bridge.add(v_c, v_c)
            v_last_token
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
        } else {
          ({
            v_last_token = v_c
            v_last_token
          })
          |> ignore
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
    let v_identifier : @bridge.V = @bridge.value("[A-Za-z_$][\\w$]*")
    let v_pattern : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.equal(v_language, @bridge.value("Python"))),
      ) {
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value(
          "^\\s*(?:async\\s+)?(def|class)\\s+(" +
          @bridge.text(v_identifier) +
          ")",
        ),
      ])
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_language, @bridge.value("MoonBit"))),
      ) {
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value(
          "^\\s*(?:(?:pub(?:\\([^)]*\\))?|priv|async)\\s+)*(fn|struct|enum|trait|type|suberror|let|const)\\s+(" +
          @bridge.text(v_identifier) +
          "(?:::(?:" +
          @bridge.text(v_identifier) +
          "))?)",
        ),
      ])
    } else {
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value(
          "^\\s*(?:(?:export|default|declare|abstract|async)\\s+)*(function|class|interface|enum|type|const|let|var)\\s+(\\*?\\s*" +
          @bridge.text(v_identifier) +
          ")",
        ),
      ])
    }
    v_entries.val = @bridge.list([])
    let mut v_offset : @bridge.V = @bridge.value(0)
    for
      item_3971 in @bridge.entries(
        @bridge.call(
          @bridge.call(
            @bridge.call(v_chars, "join", [@bridge.value("")]),
            "split",
            [@bridge.value("\n")],
          ),
          "entries",
          [],
        ),
      ) {
      let group_3982 : @bridge.V = item_3971
      let v_index : @bridge.V = @bridge.get(group_3982, "0")
      let v_line : @bridge.V = @bridge.get(group_3982, "1")
      let v_match : @bridge.V = @bridge.call(v_pattern, "exec", [v_line])
      if @bridge.truth(v_match) {
        let v_name : @bridge.V = @bridge.call(
          @bridge.get(v_match, @bridge.text(@bridge.value(2))),
          "replace",
          [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^\\*?\\s*"),
              @bridge.value(""),
            ]),
            @bridge.value(""),
          ],
        )
        let v_start : @bridge.V = @bridge.add(
          v_offset,
          @bridge.call(
            @bridge.get(v_match, @bridge.text(@bridge.value(0))),
            "lastIndexOf",
            [v_name],
          ),
        )
        @bridge.call(v_entries.val, "push", [
          @bridge.object([
            ("name", v_name),
            ("kind", @bridge.get(v_match, @bridge.text(@bridge.value(1)))),
            ("line", @bridge.add(v_index, @bridge.value(1))),
            (
              "column",
              @bridge.add(
                @bridge.value(
                  @bridge.number(v_start) - @bridge.number(v_offset),
                ),
                @bridge.value(1),
              ),
            ),
            ("start", v_start),
            ("end", @bridge.add(v_start, @bridge.get(v_name, "length"))),
          ]),
        ])
        |> ignore
      }
      ({
        v_offset = @bridge.add(
          v_offset,
          @bridge.add(@bridge.get(v_line, "length"), @bridge.value(1)),
        )
        v_offset
      })
      |> ignore
    }
    return @bridge.object([
      ("supported", @bridge.value(true)),
      ("entries", v_entries.val),
    ])
  })
  @bridge.object([("codeOutline", v_code_outline.val)])
}
