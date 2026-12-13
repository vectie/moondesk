///|
pub fn browser_pick_agent_binding(realm : @bridge.V) -> @bridge.V {
  let bindings = @bridge.object([("realm", realm)])
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_input : @bridge.V = @bridge.checked_call(
          @bridge.environment(bindings, "document"),
          "createElement",
          [@bridge.value("input")],
        )
        @bridge.put(v_input, "type", @bridge.value("file")) |> ignore
        @bridge.put(v_input, "accept", @bridge.value(".json,application/json"))
        |> ignore
        @bridge.put(v_input, "hidden", @bridge.value(true)) |> ignore
        @bridge.checked_call(
          @bridge.get(@bridge.environment(bindings, "document"), "body"),
          "appendChild",
          [v_input],
        )
        |> ignore
        let mut v_focus_listener : @bridge.V = @bridge.missing
        {
          defer {
            if @bridge.truth(v_focus_listener) {
              @bridge.checked_call(
                @bridge.environment(bindings, "window"),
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
                @bridge.checked_construct(
                  @bridge.environment(bindings, "Promise"),
                  [
                    @bridge.value((v_resolve : @bridge.V) => {
                      let mut v_settled : @bridge.V = @bridge.value(false)
                      let v_finish : @bridge.V = @bridge.value((
                        v_value : @bridge.V,
                      ) => {
                        if @bridge.truth(
                            @bridge.value(!@bridge.truth(v_settled)),
                          ) {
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
                            @bridge.call(
                              @bridge.environment(bindings, "Array"),
                              "from",
                              [
                                @bridge.alternative(
                                  @bridge.get(v_input, "files"),
                                  () => @bridge.list([]),
                                ),
                              ],
                            ),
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
                          @bridge.invoke(
                            @bridge.environment(bindings, "setTimeout"),
                            [
                              @bridge.value(() => {
                                @bridge.invoke(v_finish, [
                                  @bridge.call(
                                    @bridge.environment(bindings, "Array"),
                                    "from",
                                    [
                                      @bridge.alternative(
                                        @bridge.get(v_input, "files"),
                                        () => @bridge.list([]),
                                      ),
                                    ],
                                  ),
                                ])
                              }),
                              @bridge.value(300),
                            ],
                          )
                        })
                        v_focus_listener
                      })
                      |> ignore
                      @bridge.call(
                        @bridge.environment(bindings, "window"),
                        "addEventListener",
                        [
                          @bridge.value("focus"),
                          v_focus_listener,
                          @bridge.object([("once", @bridge.value(true))]),
                        ],
                      )
                      |> ignore
                      @bridge.call(v_input, "click", []) |> ignore
                      @bridge.missing
                    }),
                  ],
                ),
              )
              let v_file : @bridge.V = @bridge.get(
                v_files.val,
                @bridge.text(@bridge.value(0)),
              )
              if @bridge.truth(@bridge.value(!@bridge.truth(v_file))) {
                return Some(
                  @bridge.checked_call(
                    @bridge.environment(bindings, "JSON"),
                    "stringify",
                    [
                      @bridge.object([
                        ("ok", @bridge.value(true)),
                        ("files", @bridge.list([])),
                      ]),
                    ],
                  ),
                )
              }
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_call(
                        @bridge.get(v_file, "name"),
                        "endsWith",
                        [@bridge.value(".json")],
                      ),
                    ),
                  ),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_construct(
                      @bridge.environment(bindings, "Error"),
                      [
                        @bridge.value(
                          "Choose the Town binding JSON file received with your package.",
                        ),
                      ],
                    ),
                  ),
                )
              }
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_file, "size"),
                        @bridge.value(0),
                        "<=",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_file, "size"),
                          @bridge.value(
                            @bridge.number(@bridge.value(128)) *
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
                    @bridge.checked_construct(
                      @bridge.environment(bindings, "Error"),
                      [
                        @bridge.value(
                          "The binding file must be between 1 byte and 128 KiB.",
                        ),
                      ],
                    ),
                  ),
                )
              }
              let v_content : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_file, "text", []),
              )
              return Some(
                @bridge.checked_call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [
                    @bridge.object([
                      ("ok", @bridge.value(true)),
                      (
                        "files",
                        @bridge.list([
                          @bridge.object([
                            (
                              "id",
                              @bridge.value(
                                "agent-binding:" +
                                @bridge.text(@bridge.get(v_file, "name")) +
                                ":" +
                                @bridge.text(@bridge.get(v_file, "size")) +
                                ":" +
                                @bridge.text(
                                  @bridge.get(v_file, "lastModified"),
                                ) +
                                "",
                              ),
                            ),
                            ("name", @bridge.get(v_file, "name")),
                            ("relative_path", @bridge.value("")),
                            ("media_type", @bridge.value("application/json")),
                            ("content", v_content),
                            ("source", @bridge.value("agent-binding-picker")),
                          ]),
                        ]),
                      ),
                    ]),
                  ],
                ),
              )
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.checked_call(
                @bridge.environment(bindings, "JSON"),
                "stringify",
                [
                  @bridge.object([
                    ("ok", @bridge.value(false)),
                    ("files", @bridge.list([])),
                    (
                      "error",
                      @bridge.checked_invoke(
                        @bridge.environment(bindings, "String"),
                        [
                          @bridge.alternative(@bridge.get(v_error, "message"), () =>
                            v_error),
                        ],
                      ),
                    ),
                  ]),
                ],
              )
            }
          }
        }
        @bridge.missing
      })
    }),
    [],
  )
}

///|
pub fn browser_pick_agent_package(realm : @bridge.V) -> @bridge.V {
  let bindings = @bridge.object([("realm", realm)])
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_input : @bridge.V = @bridge.checked_call(
          @bridge.environment(bindings, "document"),
          "createElement",
          [@bridge.value("input")],
        )
        @bridge.put(v_input, "type", @bridge.value("file")) |> ignore
        @bridge.put(v_input, "accept", @bridge.value(".moonbook-agent"))
        |> ignore
        @bridge.put(v_input, "hidden", @bridge.value(true)) |> ignore
        @bridge.checked_call(
          @bridge.get(@bridge.environment(bindings, "document"), "body"),
          "appendChild",
          [v_input],
        )
        |> ignore
        let mut v_focus_listener : @bridge.V = @bridge.missing
        {
          defer {
            if @bridge.truth(v_focus_listener) {
              @bridge.checked_call(
                @bridge.environment(bindings, "window"),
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
                @bridge.checked_construct(
                  @bridge.environment(bindings, "Promise"),
                  [
                    @bridge.value((v_resolve : @bridge.V) => {
                      let mut v_settled : @bridge.V = @bridge.value(false)
                      let v_finish : @bridge.V = @bridge.value((
                        v_value : @bridge.V,
                      ) => {
                        if @bridge.truth(
                            @bridge.value(!@bridge.truth(v_settled)),
                          ) {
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
                            @bridge.call(
                              @bridge.environment(bindings, "Array"),
                              "from",
                              [
                                @bridge.alternative(
                                  @bridge.get(v_input, "files"),
                                  () => @bridge.list([]),
                                ),
                              ],
                            ),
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
                          @bridge.invoke(
                            @bridge.environment(bindings, "setTimeout"),
                            [
                              @bridge.value(() => {
                                @bridge.invoke(v_finish, [
                                  @bridge.call(
                                    @bridge.environment(bindings, "Array"),
                                    "from",
                                    [
                                      @bridge.alternative(
                                        @bridge.get(v_input, "files"),
                                        () => @bridge.list([]),
                                      ),
                                    ],
                                  ),
                                ])
                              }),
                              @bridge.value(300),
                            ],
                          )
                        })
                        v_focus_listener
                      })
                      |> ignore
                      @bridge.call(
                        @bridge.environment(bindings, "window"),
                        "addEventListener",
                        [
                          @bridge.value("focus"),
                          v_focus_listener,
                          @bridge.object([("once", @bridge.value(true))]),
                        ],
                      )
                      |> ignore
                      @bridge.call(v_input, "click", []) |> ignore
                      @bridge.missing
                    }),
                  ],
                ),
              )
              let v_file : @bridge.V = @bridge.get(
                v_files.val,
                @bridge.text(@bridge.value(0)),
              )
              if @bridge.truth(@bridge.value(!@bridge.truth(v_file))) {
                return Some(
                  @bridge.checked_call(
                    @bridge.environment(bindings, "JSON"),
                    "stringify",
                    [
                      @bridge.object([
                        ("ok", @bridge.value(true)),
                        ("files", @bridge.list([])),
                      ]),
                    ],
                  ),
                )
              }
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_call(
                        @bridge.get(v_file, "name"),
                        "endsWith",
                        [@bridge.value(".moonbook-agent")],
                      ),
                    ),
                  ),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_construct(
                      @bridge.environment(bindings, "Error"),
                      [@bridge.value("Choose a .moonbook-agent package.")],
                    ),
                  ),
                )
              }
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_file, "size"),
                        @bridge.value(0),
                        "<=",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_file, "size"),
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
                return Some(
                  @bridge.invalid(
                    @bridge.checked_construct(
                      @bridge.environment(bindings, "Error"),
                      [
                        @bridge.value(
                          "Package must be between 1 byte and 64 MiB.",
                        ),
                      ],
                    ),
                  ),
                )
              }
              let v_content : @bridge.V = @bridge.resolve(
                @bridge.checked_construct(
                  @bridge.environment(bindings, "Promise"),
                  [
                    @bridge.value((v_resolve : @bridge.V, v_reject : @bridge.V) => {
                      let v_reader : @bridge.V = @bridge.construct(
                        @bridge.environment(bindings, "FileReader"),
                        [],
                      )
                      @bridge.put(
                        v_reader,
                        "onerror",
                        @bridge.value(() => {
                          @bridge.invoke(v_reject, [
                            @bridge.construct(
                              @bridge.environment(bindings, "Error"),
                              [@bridge.value("Could not read the package.")],
                            ),
                          ])
                        }),
                      )
                      |> ignore
                      @bridge.put(
                        v_reader,
                        "onload",
                        @bridge.value(() => {
                          @bridge.invoke(v_resolve, [
                            @bridge.invoke(
                              @bridge.environment(bindings, "String"),
                              [
                                @bridge.alternative(
                                  @bridge.get(v_reader, "result"),
                                  () => @bridge.value(""),
                                ),
                              ],
                            ),
                          ])
                        }),
                      )
                      |> ignore
                      @bridge.call(v_reader, "readAsDataURL", [v_file])
                      |> ignore
                      @bridge.missing
                    }),
                  ],
                ),
              )
              return Some(
                @bridge.checked_call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [
                    @bridge.object([
                      ("ok", @bridge.value(true)),
                      (
                        "files",
                        @bridge.list([
                          @bridge.object([
                            (
                              "id",
                              @bridge.value(
                                "agent-package:" +
                                @bridge.text(@bridge.get(v_file, "name")) +
                                ":" +
                                @bridge.text(@bridge.get(v_file, "size")) +
                                ":" +
                                @bridge.text(
                                  @bridge.get(v_file, "lastModified"),
                                ) +
                                "",
                              ),
                            ),
                            ("name", @bridge.get(v_file, "name")),
                            ("relative_path", @bridge.value("")),
                            (
                              "media_type",
                              @bridge.value("application/octet-stream"),
                            ),
                            ("content", v_content),
                            ("source", @bridge.value("agent-package-picker")),
                          ]),
                        ]),
                      ),
                    ]),
                  ],
                ),
              )
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.checked_call(
                @bridge.environment(bindings, "JSON"),
                "stringify",
                [
                  @bridge.object([
                    ("ok", @bridge.value(false)),
                    ("files", @bridge.list([])),
                    (
                      "error",
                      @bridge.checked_invoke(
                        @bridge.environment(bindings, "String"),
                        [
                          @bridge.alternative(@bridge.get(v_error, "message"), () =>
                            v_error),
                        ],
                      ),
                    ),
                  ]),
                ],
              )
            }
          }
        }
        @bridge.missing
      })
    }),
    [],
  )
}
