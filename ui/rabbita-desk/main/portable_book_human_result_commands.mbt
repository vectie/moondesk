///|
/// A file picker reads local bytes only. No network call or workspace path is
/// involved until the user explicitly prepares the local package.
#cfg(target="js")
fn browser_pick_accepted_human_result() -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_input : @bridge.V = @bridge.checked_call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("input")],
        )
        @bridge.put(v_input, "type", @bridge.value("file")) |> ignore
        @bridge.put(v_input, "accept", @bridge.value(".json,application/json"))
        |> ignore
        @bridge.put(v_input, "hidden", @bridge.value(true)) |> ignore
        @bridge.checked_call(
          @bridge.get(@bridge.global("document"), "body"),
          "appendChild",
          [v_input],
        )
        |> ignore
        let mut v_focus_listener : @bridge.V = @bridge.missing
        let mut v_timer : @bridge.V = @bridge.missing
        {
          defer {
            @bridge.checked_invoke(@bridge.global("clearTimeout"), [v_timer])
            |> ignore
            if @bridge.truth(v_focus_listener) {
              @bridge.checked_call(
                @bridge.global("window"),
                "removeEventListener",
                [@bridge.value("focus"), v_focus_listener],
              )
              |> ignore
            }
            @bridge.checked_call(v_input, "remove", []) |> ignore
          }
          match
            @bridge.attempt_async(() => {
              let v_files : Ref[@bridge.V] = Ref(@bridge.missing)
              v_files.val = @bridge.resolve(
                @bridge.checked_construct(@bridge.global("Promise"), [
                  @bridge.value((v_resolve : @bridge.V, v_reject : @bridge.V) => {
                    let mut v_settled : @bridge.V = @bridge.value(false)
                    let v_finish : @bridge.V = @bridge.value((
                      v_value : @bridge.V,
                    ) => {
                      if @bridge.truth(@bridge.value(!@bridge.truth(v_settled))) {
                        ({
                          v_settled = @bridge.value(true)
                          v_settled
                        })
                        |> ignore
                        @bridge.invoke(v_resolve, [v_value]) |> ignore
                      }
                      @bridge.missing
                    })
                    @bridge.put(
                      v_input,
                      "onchange",
                      @bridge.value(() => {
                        @bridge.invoke(v_finish, [
                          @bridge.call(@bridge.global("Array"), "from", [
                            @bridge.alternative(@bridge.get(v_input, "files"), () => {
                              @bridge.list([])
                            }),
                          ]),
                        ])
                      }),
                    )
                    |> ignore
                    @bridge.put(
                      v_input,
                      "oncancel",
                      @bridge.value(() => {
                        @bridge.invoke(v_finish, [@bridge.list([])])
                      }),
                    )
                    |> ignore
                    ({
                      v_focus_listener = @bridge.value(() => {
                        @bridge.invoke(@bridge.global("setTimeout"), [
                          @bridge.value(() => {
                            @bridge.invoke(v_finish, [
                              @bridge.call(@bridge.global("Array"), "from", [
                                @bridge.alternative(
                                  @bridge.get(v_input, "files"),
                                  () => @bridge.list([]),
                                ),
                              ]),
                            ])
                          }),
                          @bridge.value(300),
                        ])
                      })
                      v_focus_listener
                    })
                    |> ignore
                    @bridge.call(@bridge.global("window"), "addEventListener", [
                      @bridge.value("focus"),
                      v_focus_listener,
                      @bridge.object([("once", @bridge.value(true))]),
                    ])
                    |> ignore
                    ({
                      v_timer = @bridge.invoke(@bridge.global("setTimeout"), [
                        @bridge.value(() => {
                          if @bridge.truth(
                              @bridge.value(!@bridge.truth(v_settled)),
                            ) {
                            ({
                              v_settled = @bridge.value(true)
                              v_settled
                            })
                            |> ignore
                            @bridge.invoke(v_reject, [
                              @bridge.construct(@bridge.global("Error"), [
                                @bridge.value(
                                  "File selection timed out. Choose the file again.",
                                ),
                              ]),
                            ])
                            |> ignore
                          }
                          @bridge.missing
                        }),
                        @bridge.value(30000),
                      ])
                      v_timer
                    })
                    |> ignore
                    @bridge.call(v_input, "click", []) |> ignore
                    @bridge.missing
                  }),
                ]),
              )
              let v_file : @bridge.V = @bridge.get(
                v_files.val,
                @bridge.text(@bridge.value(0)),
              )
              if @bridge.truth(@bridge.value(!@bridge.truth(v_file))) {
                return Some(
                  @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                    @bridge.object([
                      ("ok", @bridge.value(true)),
                      ("cancelled", @bridge.value(true)),
                    ]),
                  ]),
                )
              }
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_files.val, "length"),
                          @bridge.value(1),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_file, "size"),
                            @bridge.value(1),
                            "<",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_file, "size"),
                          @bridge.value(
                            @bridge.number(@bridge.value(512)) *
                            @bridge.number(@bridge.value(1024)),
                          ),
                          ">",
                        ),
                      )
                    },
                  ),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_construct(@bridge.global("Error"), [
                      @bridge.value(
                        "Choose one JSON file between 1 byte and 512 KiB.",
                      ),
                    ]),
                  ),
                )
              }
              @bridge.checked_invoke(@bridge.global("clearTimeout"), [v_timer])
              |> ignore
              let v_bytes : @bridge.V = @bridge.checked_construct(
                @bridge.global("Uint8Array"),
                [
                  @bridge.resolve(
                    @bridge.checked_call(@bridge.global("Promise"), "race", [
                      @bridge.list([
                        @bridge.checked_call(v_file, "arrayBuffer", []),
                        @bridge.checked_construct(@bridge.global("Promise"), [
                          @bridge.value((_v__ : @bridge.V, v_reject : @bridge.V) => {
                            ({
                              v_timer = @bridge.invoke(
                                @bridge.global("setTimeout"),
                                [
                                  @bridge.value(() => {
                                    @bridge.invoke(v_reject, [
                                      @bridge.construct(
                                        @bridge.global("Error"),
                                        [
                                          @bridge.value(
                                            "File reading timed out. Choose the file again.",
                                          ),
                                        ],
                                      ),
                                    ])
                                  }),
                                  @bridge.value(30000),
                                ],
                              )
                              v_timer
                            })
                            |> ignore
                            @bridge.missing
                          }),
                        ]),
                      ]),
                    ]),
                  ),
                ],
              )
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_bytes, "length"),
                        @bridge.get(v_file, "size"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_bytes, "length"),
                          @bridge.value(
                            @bridge.number(@bridge.value(512)) *
                            @bridge.number(@bridge.value(1024)),
                          ),
                          ">",
                        ),
                      )
                    },
                  ),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_construct(@bridge.global("Error"), [
                      @bridge.value("The source file changed while reading."),
                    ]),
                  ),
                )
              }
              let mut v_binary : @bridge.V = @bridge.value("")
              {
                let mut v_i : @bridge.V = @bridge.value(0)
                while @bridge.truth(
                        @bridge.value(
                          @bridge.compare(
                            v_i,
                            @bridge.get(v_bytes, "length"),
                            "<",
                          ),
                        ),
                      ) {
                  ({
                    v_binary = @bridge.add(
                      v_binary,
                      @bridge.checked_call(
                        @bridge.global("String"),
                        "fromCharCode",
                        @bridge.spread([
                          @bridge.call(@bridge.global("Array"), "from", [
                            @bridge.checked_call(v_bytes, "subarray", [
                              v_i,
                              @bridge.add(v_i, @bridge.value(8192)),
                            ]),
                          ]),
                        ]),
                      ),
                    )
                    v_binary
                  })
                  |> ignore
                  ({
                    v_i = @bridge.add(v_i, @bridge.value(8192))
                    v_i
                  })
                  |> ignore
                }
              }
              return Some(
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  @bridge.object([
                    ("ok", @bridge.value(true)),
                    ("filename", @bridge.get(v_file, "name")),
                    (
                      "raw_base64",
                      @bridge.checked_invoke(@bridge.global("btoa"), [v_binary]),
                    ),
                  ]),
                ]),
              )
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  ("ok", @bridge.value(false)),
                  (
                    "error",
                    @bridge.checked_invoke(@bridge.global("String"), [
                      @bridge.alternative(@bridge.get(v_error, "message"), () =>
                        v_error),
                    ]),
                  ),
                ]),
              ])
            }
          }
        }
        @bridge.missing
      })
    }),
    [],
  ).cast()
}

///|
/// This is a local preview integrity check, never an authenticity check. The
/// host independently validates the untouched source JSON bytes on Prepare.
#cfg(target="js")
fn browser_validate_accepted_human_result(
  raw_base64 : String,
  filename : String,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((v_raw_base64 : @bridge.V, v_filename : @bridge.V) => {
      @bridge.promise(() => {
        match
          @bridge.attempt_async(() => {
            let v_revision : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_content : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_digest : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_exact : @bridge.V = @bridge.value((
              v_value : @bridge.V,
              v_keys : @bridge.V,
            ) => {
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(v_value, () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.value(@bridge.kind(v_value)),
                        @bridge.value("object"),
                      ),
                    )
                  }),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(@bridge.global("Array"), "isArray", [
                          v_value,
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.call(
                        @bridge.call(
                          @bridge.call(@bridge.global("Object"), "keys", [
                            v_value,
                          ]),
                          "sort",
                          [],
                        ),
                        "join",
                        [@bridge.value("|")],
                      ),
                      @bridge.call(
                        @bridge.call(
                          @bridge.call(v_keys, "slice", []),
                          "sort",
                          [],
                        ),
                        "join",
                        [@bridge.value("|")],
                      ),
                    ),
                  )
                },
              )
            })
            let v_decode64 : @bridge.V = @bridge.value((
              v_value : @bridge.V,
              v_limit : @bridge.V,
            ) => {
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.value(@bridge.kind(v_value)),
                            @bridge.value("string"),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(v_value, "length"),
                              @bridge.value(
                                @bridge.number(
                                  @bridge.call(@bridge.global("Math"), "ceil", [
                                    @bridge.value(
                                      @bridge.number(v_limit) /
                                      @bridge.number(@bridge.value(3)),
                                    ),
                                  ]),
                                ) *
                                @bridge.number(@bridge.value(4)),
                              ),
                              ">",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.value(
                              @bridge.number(@bridge.get(v_value, "length")) %
                              @bridge.number(@bridge.value(4)),
                            ),
                            @bridge.value(0),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.call(
                            @bridge.construct(@bridge.global("RegExp"), [
                              @bridge.value("^[A-Za-z0-9+/]*={0,2}$"),
                              @bridge.value(""),
                            ]),
                            "test",
                            [v_value],
                          ),
                        ),
                      )
                    },
                  ),
                ) {
                return @bridge.throw_error(
                  @bridge.construct(@bridge.global("Error"), [
                    @bridge.value(
                      "Invalid or oversized canonical base64 content.",
                    ),
                  ]),
                )
              }
              let v_binary : @bridge.V = @bridge.invoke(
                @bridge.global("atob"),
                [v_value],
              )
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_binary, "length"),
                        v_limit,
                        ">",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.invoke(@bridge.global("btoa"), [v_binary]),
                          v_value,
                        ),
                      )
                    },
                  ),
                ) {
                return @bridge.throw_error(
                  @bridge.construct(@bridge.global("Error"), [
                    @bridge.value(
                      "Invalid or oversized canonical base64 content.",
                    ),
                  ]),
                )
              }
              return @bridge.call(@bridge.global("Uint8Array"), "from", [
                v_binary,
                @bridge.value((v_c : @bridge.V) => {
                  @bridge.call(v_c, "charCodeAt", [@bridge.value(0)])
                }),
              ])
            })
            let v_id : @bridge.V = @bridge.value((v_value : @bridge.V) => {
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.value(@bridge.kind(v_value)),
                            @bridge.value("string"),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(v_value, "length"),
                              @bridge.value(1),
                              ">=",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_value, "length"),
                            @bridge.value(128),
                            "<=",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.call(
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("^[A-Za-z0-9_.:-]+$"),
                          @bridge.value(""),
                        ]),
                        "test",
                        [v_value],
                      )
                    },
                  ),
                  () => {
                    @bridge.value(!@bridge.equal(v_value, @bridge.value(".")))
                  },
                ),
                () => {
                  @bridge.value(!@bridge.equal(v_value, @bridge.value("..")))
                },
              )
            })
            let v_sha : @bridge.V = @bridge.value((v_value : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(@bridge.kind(v_value)),
                    @bridge.value("string"),
                  ),
                ),
                () => {
                  @bridge.call(
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("^sha256:[0-9a-f]{64}$"),
                      @bridge.value(""),
                    ]),
                    "test",
                    [v_value],
                  )
                },
              )
            })
            let v_record : @bridge.V = @bridge.value((v_value : @bridge.V) => {
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.invoke(v_exact, [
                          v_value,
                          @bridge.list([
                            @bridge.value("record_id"),
                            @bridge.value("record_version"),
                            @bridge.value("record_digest"),
                          ]),
                        ]),
                        () => {
                          @bridge.invoke(v_id, [
                            @bridge.get(v_value, "record_id"),
                          ])
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.value(
                              @bridge.kind(
                                @bridge.get(v_value, "record_version"),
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
                          @bridge.value("^[1-9][0-9]{0,9}$"),
                          @bridge.value(""),
                        ]),
                        "test",
                        [@bridge.get(v_value, "record_version")],
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.invoke(@bridge.global("Number"), [
                          @bridge.get(v_value, "record_version"),
                        ]),
                        @bridge.value(2147483647),
                        "<=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.invoke(v_sha, [@bridge.get(v_value, "record_digest")])
                },
              )
            })
            let v_evidence : @bridge.V = @bridge.value((v_value : @bridge.V) => {
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.value(@bridge.kind(v_value)),
                              @bridge.value("string"),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(
                                @bridge.get(
                                  @bridge.call(v_value, "trim", []),
                                  "length",
                                ),
                                @bridge.value(0),
                                ">",
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(
                                @bridge.call(
                                  @bridge.construct(
                                    @bridge.global("TextEncoder"),
                                    [],
                                  ),
                                  "encode",
                                  [v_value],
                                ),
                                "length",
                              ),
                              @bridge.value(4096),
                              "<=",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(
                              @bridge.construct(@bridge.global("RegExp"), [
                                @bridge.value("[\\x00-\\x1f\\x7f\\\\]"),
                                @bridge.value(""),
                              ]),
                              "test",
                              [v_value],
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.call(v_value, "startsWith", [
                            @bridge.value("/"),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(
                          @bridge.construct(@bridge.global("RegExp"), [
                            @bridge.value("^file:"),
                            @bridge.value("i"),
                          ]),
                          "test",
                          [v_value],
                        ),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("^[A-Za-z]:\\/"),
                          @bridge.value(""),
                        ]),
                        "test",
                        [v_value],
                      ),
                    ),
                  )
                },
              )
            })
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.value(@bridge.kind(v_filename)),
                        @bridge.value("string"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_filename, "length"),
                          @bridge.value(255),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.checked_call(v_filename, "includes", [
                      @bridge.value("\u{0000}"),
                    ])
                  },
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value("Invalid source filename."),
                  ]),
                ),
              )
            }
            let v_raw : @bridge.V = @bridge.checked_invoke(v_decode64, [
              v_raw_base64,
              @bridge.value(
                @bridge.number(@bridge.value(512)) *
                @bridge.number(@bridge.value(1024)),
              ),
            ])
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_raw, "length"))),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value("The source JSON file is empty."),
                  ]),
                ),
              )
            }
            let v_text : @bridge.V = @bridge.checked_call(
              @bridge.checked_construct(@bridge.global("TextDecoder"), [
                @bridge.value("utf-8"),
                @bridge.object([
                  ("fatal", @bridge.value(true)),
                  ("ignoreBOM", @bridge.value(true)),
                ]),
              ]),
              "decode",
              [v_raw],
            )
            let mut v_colon_count : @bridge.V = @bridge.value(0)
            let mut v_in_string : @bridge.V = @bridge.value(false)
            let mut v_escaped : @bridge.V = @bridge.value(false)
            for item_2039 in @bridge.entries(v_text) {
              let v_char : @bridge.V = item_2039
              if @bridge.truth(v_in_string) {
                if @bridge.truth(v_escaped) {
                  ({
                    v_escaped = @bridge.value(false)
                    v_escaped
                  })
                  |> ignore
                } else if @bridge.truth(
                    @bridge.value(@bridge.equal(v_char, @bridge.value("\\"))),
                  ) {
                  ({
                    v_escaped = @bridge.value(true)
                    v_escaped
                  })
                  |> ignore
                } else if @bridge.truth(
                    @bridge.value(@bridge.equal(v_char, @bridge.value("\""))),
                  ) {
                  ({
                    v_in_string = @bridge.value(false)
                    v_in_string
                  })
                  |> ignore
                }
              } else if @bridge.truth(
                  @bridge.value(@bridge.equal(v_char, @bridge.value("\""))),
                ) {
                ({
                  v_in_string = @bridge.value(true)
                  v_in_string
                })
                |> ignore
              } else if @bridge.truth(
                  @bridge.value(@bridge.equal(v_char, @bridge.value(":"))),
                ) {
                ({
                  let prior = v_colon_count
                  ({
                    v_colon_count = @bridge.add(v_colon_count, @bridge.value(1))
                    v_colon_count
                  })
                  |> ignore
                  prior
                })
                |> ignore
              }
            }
            if @bridge.truth(
                @bridge.value(!@bridge.equal(v_colon_count, @bridge.value(27))),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value(
                      "The source must contain exactly the defined fields without duplicate keys.",
                    ),
                  ]),
                ),
              )
            }
            let v_source : @bridge.V = @bridge.checked_call(
              @bridge.global("JSON"),
              "parse",
              [v_text],
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.checked_invoke(v_exact, [
                                v_source,
                                @bridge.list([
                                  @bridge.value("contract_version"),
                                  @bridge.value("source_product"),
                                  @bridge.value("provenance_scope"),
                                  @bridge.value("authenticity"),
                                  @bridge.value("authorizing"),
                                  @bridge.value("task"),
                                  @bridge.value("report"),
                                  @bridge.value("revision"),
                                  @bridge.value("content"),
                                ]),
                              ]),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.get(v_source, "contract_version"),
                                @bridge.value(
                                  "moonproj.accepted-human-result.v1",
                                ),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_source, "source_product"),
                              @bridge.value("moonproj"),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_source, "provenance_scope"),
                            @bridge.value("captured_accepted_human_revision"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_source, "authenticity"),
                          @bridge.value("unsigned_source_observation"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_source, "authorizing"),
                        @bridge.value(false),
                      ),
                    )
                  },
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value(
                      "Unsupported accepted human result source contract.",
                    ),
                  ]),
                ),
              )
            }
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_invoke(v_record, [
                        @bridge.get(v_source, "task"),
                      ]),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_invoke(v_record, [
                          @bridge.get(v_source, "report"),
                        ]),
                      ),
                    )
                  },
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value("Invalid captured task or report identity."),
                  ]),
                ),
              )
            }
            v_revision.val = @bridge.get(v_source, "revision")
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.checked_invoke(v_exact, [
                                v_revision.val,
                                @bridge.list([
                                  @bridge.value("revision_id"),
                                  @bridge.value("original_run_id"),
                                  @bridge.value("session_id"),
                                  @bridge.value("original_command_id"),
                                  @bridge.value("output_command_id"),
                                  @bridge.value("output_evidence_id"),
                                  @bridge.value("revision_snapshot_digest"),
                                ]),
                              ]),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.value(
                                  @bridge.kind(
                                    @bridge.get(v_revision.val, "revision_id"),
                                  ),
                                ),
                                @bridge.value("string"),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.checked_call(
                                @bridge.construct(@bridge.global("RegExp"), [
                                  @bridge.value("^[A-Za-z0-9_-]{1,128}$"),
                                  @bridge.value(""),
                                ]),
                                "test",
                                [@bridge.get(v_revision.val, "revision_id")],
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.checked_call(
                              @bridge.list([
                                @bridge.value("original_run_id"),
                                @bridge.value("session_id"),
                                @bridge.value("original_command_id"),
                                @bridge.value("output_command_id"),
                              ]),
                              "every",
                              [
                                @bridge.value((v_key : @bridge.V) => {
                                  @bridge.invoke(v_id, [
                                    @bridge.get(
                                      v_revision.val,
                                      @bridge.text(v_key),
                                    ),
                                  ])
                                }),
                              ],
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_invoke(v_evidence, [
                            @bridge.get(v_revision.val, "output_evidence_id"),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_invoke(v_sha, [
                          @bridge.get(
                            v_revision.val,
                            "revision_snapshot_digest",
                          ),
                        ]),
                      ),
                    )
                  },
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value("Invalid captured revision identity."),
                  ]),
                ),
              )
            }
            v_content.val = @bridge.get(v_source, "content")
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.checked_invoke(v_exact, [
                                  v_content.val,
                                  @bridge.list([
                                    @bridge.value("encoding"),
                                    @bridge.value("media_type"),
                                    @bridge.value("size_bytes"),
                                    @bridge.value("sha256"),
                                    @bridge.value("data"),
                                  ]),
                                ]),
                              ),
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.equal(
                                  @bridge.get(v_content.val, "encoding"),
                                  @bridge.value("base64"),
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.get(v_content.val, "media_type"),
                                @bridge.value("text/plain;charset=utf-8"),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.checked_call(
                                @bridge.global("Number"),
                                "isInteger",
                                [@bridge.get(v_content.val, "size_bytes")],
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_content.val, "size_bytes"),
                            @bridge.value(0),
                            "<",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_content.val, "size_bytes"),
                          @bridge.value(
                            @bridge.number(@bridge.value(256)) *
                            @bridge.number(@bridge.value(1024)),
                          ),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_invoke(v_sha, [
                          @bridge.get(v_content.val, "sha256"),
                        ]),
                      ),
                    )
                  },
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value("Invalid captured text metadata."),
                  ]),
                ),
              )
            }
            let v_bytes : @bridge.V = @bridge.checked_invoke(v_decode64, [
              @bridge.get(v_content.val, "data"),
              @bridge.value(
                @bridge.number(@bridge.value(256)) *
                @bridge.number(@bridge.value(1024)),
              ),
            ])
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_bytes, "length"),
                      @bridge.get(v_content.val, "size_bytes"),
                    ),
                  ),
                  () => {
                    @bridge.checked_call(v_bytes, "includes", [@bridge.value(0)])
                  },
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value(
                      "Captured text size does not match or contains NUL bytes.",
                    ),
                  ]),
                ),
              )
            }
            let v_content_text : @bridge.V = @bridge.checked_call(
              @bridge.checked_construct(@bridge.global("TextDecoder"), [
                @bridge.value("utf-8"),
                @bridge.object([
                  ("fatal", @bridge.value(true)),
                  ("ignoreBOM", @bridge.value(true)),
                ]),
              ]),
              "decode",
              [v_bytes],
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(
                      @bridge.get(@bridge.global("globalThis"), "crypto"),
                      "subtle",
                    ),
                  ),
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value(
                      "WebCrypto SHA-256 is required to check this source locally.",
                    ),
                  ]),
                ),
              )
            }
            let v_digest_bytes : @bridge.V = @bridge.checked_construct(
              @bridge.global("Uint8Array"),
              [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.get(
                      @bridge.get(@bridge.global("globalThis"), "crypto"),
                      "subtle",
                    ),
                    "digest",
                    [@bridge.value("SHA-256"), v_bytes],
                  ),
                ),
              ],
            )
            v_digest.val = @bridge.add(
              @bridge.value("sha256:"),
              @bridge.checked_call(
                @bridge.checked_call(@bridge.global("Array"), "from", [
                  v_digest_bytes,
                  @bridge.value((v_b : @bridge.V) => {
                    @bridge.call(
                      @bridge.call(v_b, "toString", [@bridge.value(16)]),
                      "padStart",
                      [@bridge.value(2), @bridge.value("0")],
                    )
                  }),
                ]),
                "join",
                [@bridge.value("")],
              ),
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    v_digest.val,
                    @bridge.get(v_content.val, "sha256"),
                  ),
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value(
                      "Captured text SHA-256 does not match its bytes.",
                    ),
                  ]),
                ),
              )
            }
            let v_raw_digest_bytes : @bridge.V = @bridge.checked_construct(
              @bridge.global("Uint8Array"),
              [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.get(
                      @bridge.get(@bridge.global("globalThis"), "crypto"),
                      "subtle",
                    ),
                    "digest",
                    [@bridge.value("SHA-256"), v_raw],
                  ),
                ),
              ],
            )
            let v_raw_digest : @bridge.V = @bridge.add(
              @bridge.value("sha256:"),
              @bridge.checked_call(
                @bridge.checked_call(@bridge.global("Array"), "from", [
                  v_raw_digest_bytes,
                  @bridge.value((v_b : @bridge.V) => {
                    @bridge.call(
                      @bridge.call(v_b, "toString", [@bridge.value(16)]),
                      "padStart",
                      [@bridge.value(2), @bridge.value("0")],
                    )
                  }),
                ]),
                "join",
                [@bridge.value("")],
              ),
            )
            return Some(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "source",
                    @bridge.object([
                      ("filename", v_filename),
                      ("raw_base64", v_raw_base64),
                      ("raw_size_bytes", @bridge.get(v_raw, "length")),
                      ("raw_sha256", v_raw_digest),
                      ("task", @bridge.get(v_source, "task")),
                      ("report", @bridge.get(v_source, "report")),
                      ("revision", v_revision.val),
                      ("content_text", v_content_text),
                      ("content_size_bytes", @bridge.get(v_bytes, "length")),
                      ("content_sha256", v_digest.val),
                    ]),
                  ),
                ]),
              ]),
            )
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            return @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              @bridge.object([
                ("ok", @bridge.value(false)),
                (
                  "error",
                  @bridge.checked_invoke(@bridge.global("String"), [
                    @bridge.alternative(@bridge.get(v_error, "message"), () =>
                      v_error),
                  ]),
                ),
              ]),
            ])
          }
        }
        @bridge.missing
      })
    }),
    [@bridge.value(raw_base64), @bridge.value(filename)],
  ).cast()
}

///|
async fn validate_portable_book_human_result(
  raw_base64 : String,
  filename : String,
) -> Result[PortableBookHumanResult, String] noraise {
  let text : String = browser_validate_accepted_human_result(
      raw_base64, filename,
    )
    .wait()
    .cast() catch {
      _ => return Err("Could not check the accepted human result locally.")
    }
  let json = @json.parse(text) catch {
    _ => return Err("Could not read the local source check result.")
  }
  match json {
    { "ok": True, "source": source, .. } => {
      let decoded : PortableBookHumanResult = @json.from_json(source) catch {
        _ => return Err("Could not read the checked source observation.")
      }
      Ok(decoded)
    }
    { "ok": False, "error": String(error), .. } => Err(error)
    _ => Err("Could not check the accepted human result locally.")
  }
}

///|
async fn pick_portable_book_human_result() -> Result[
  PortableBookHumanResult?,
  String,
] noraise {
  let text : String = browser_pick_accepted_human_result().wait().cast() catch {
      _ => return Err("Could not choose an accepted human result file.")
    }
  let json = @json.parse(text) catch {
    _ => return Err("Could not read the file picker response.")
  }
  match json {
    { "ok": True, "cancelled": True, .. } => Ok(None)
    { "ok": True, "filename": String(filename), "raw_base64": String(raw), .. } =>
      match validate_portable_book_human_result(raw, filename) {
        Ok(source) => Ok(Some(source))
        Err(error) => Err(error)
      }
    { "ok": False, "error": String(error), .. } => Err(error)
    _ => Err("Could not read the chosen source file.")
  }
}
