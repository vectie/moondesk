///|
/// ui/rabbita-desk/bundle-split.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_assets_root : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_asset_named : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stat_size : Ref[@bridge.V] = Ref(@bridge.missing)
  v_asset_named.val = @bridge.value((v_prefix : @bridge.V) => {
    let v_match : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.get(bindings, "readdirSync"), [v_assets_root.val]),
      "filter",
      [
        @bridge.value((v_name : @bridge.V) => {
          @bridge.and_then(@bridge.call(v_name, "startsWith", [v_prefix]), () => {
            @bridge.call(v_name, "endsWith", [@bridge.value(".js")])
          })
        }),
      ],
    )
    @bridge.call(@bridge.get(bindings, "assert"), "equal", [
      @bridge.get(v_match, "length"),
      @bridge.value(1),
      @bridge.value(
        "expected one " +
        @bridge.text(v_prefix) +
        " asset, found " +
        @bridge.text(@bridge.get(v_match, "length")) +
        "",
      ),
    ])
    |> ignore
    return @bridge.get(v_match, @bridge.text(@bridge.value(0)))
  })
  v_stat_size.val = @bridge.value((v_name : @bridge.V) => {
    return @bridge.get(
      @bridge.invoke(@bridge.get(bindings, "statSync"), [
        @bridge.call(@bridge.get(bindings, "path"), "join", [
          v_assets_root.val,
          v_name,
        ]),
      ]),
      "size",
    )
  })
  let v_dist_root : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "fileURLToPath"),
    [
      @bridge.construct(@bridge.global("URL"), [
        @bridge.value("./dist/"),
        @bridge.get(@bridge.get(bindings, "meta"), "url"),
      ]),
    ],
  )
  v_assets_root.val = @bridge.call(@bridge.get(bindings, "path"), "join", [
    v_dist_root,
    @bridge.value("assets"),
  ])
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "production UI keeps route runtimes and the Rabbita app in lazy chunks",
    ),
    @bridge.value(() => {
      let v_initial : @bridge.V = @bridge.invoke(v_asset_named.val, [
        @bridge.value("index-"),
      ])
      let v_shell : @bridge.V = @bridge.invoke(v_asset_named.val, [
        @bridge.value("shell-runtime-"),
      ])
      let v_editor : @bridge.V = @bridge.invoke(v_asset_named.val, [
        @bridge.value("source-editor-runtime-"),
      ])
      let v_markdown : @bridge.V = @bridge.invoke(v_asset_named.val, [
        @bridge.value("mooncode-markdown-runtime-"),
      ])
      let v_devtools : @bridge.V = @bridge.invoke(v_asset_named.val, [
        @bridge.value("mooncode-developer-tools-runtime-"),
      ])
      let v_compare : @bridge.V = @bridge.invoke(v_asset_named.val, [
        @bridge.value("mooncode-compare-runtime-"),
      ])
      let v_app : @bridge.V = @bridge.invoke(v_asset_named.val, [
        @bridge.value("_rabbita_main-entry-"),
      ])
      let v_initial_source : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "readFileSync"),
        [
          @bridge.call(@bridge.get(bindings, "path"), "join", [
            v_assets_root.val,
            v_initial,
          ]),
          @bridge.value("utf8"),
        ],
      )
      let v_shell_source : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "readFileSync"),
        [
          @bridge.call(@bridge.get(bindings, "path"), "join", [
            v_assets_root.val,
            v_shell,
          ]),
          @bridge.value("utf8"),
        ],
      )
      let v_html : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "readFileSync"),
        [
          @bridge.call(@bridge.get(bindings, "path"), "join", [
            v_dist_root,
            @bridge.value("index.html"),
          ]),
          @bridge.value("utf8"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_html,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "/assets/" +
            @bridge.text(
              @bridge.call(v_initial, "replace", [
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("[.*+?^${}()|[\\]\\\\]"),
                  @bridge.value("g"),
                ]),
                @bridge.value("\\$&"),
              ]),
            ) +
            "",
          ),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        v_html,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("_rabbita_main-entry"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_initial_source,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("shell-runtime-"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_initial_source,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("_rabbita_main-entry-"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_shell_source,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("source-editor-runtime-"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_shell_source,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("mooncode-markdown-runtime-"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        v_initial_source,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("source-editor-runtime-"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        v_initial_source,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("mooncode-markdown-runtime-"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      for
        item_1876 in @bridge.entries(
          @bridge.list([
            v_initial, v_shell, v_editor, v_markdown, v_devtools, v_compare, v_app,
          ]),
        ) {
        let v_asset : @bridge.V = item_1876
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.invoke(v_stat_size.val, [v_asset]),
              @bridge.value(0),
              ">",
            ),
          ),
          @bridge.value("" + @bridge.text(v_asset) + " should not be empty"),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("production UI reports non-blocking bundle sizes"),
    @bridge.value((v_t : @bridge.V) => {
      let v_initial : @bridge.V = @bridge.invoke(v_asset_named.val, [
        @bridge.value("index-"),
      ])
      let v_shell : @bridge.V = @bridge.invoke(v_asset_named.val, [
        @bridge.value("shell-runtime-"),
      ])
      let v_editor : @bridge.V = @bridge.invoke(v_asset_named.val, [
        @bridge.value("source-editor-runtime-"),
      ])
      let v_markdown : @bridge.V = @bridge.invoke(v_asset_named.val, [
        @bridge.value("mooncode-markdown-runtime-"),
      ])
      let v_devtools : @bridge.V = @bridge.invoke(v_asset_named.val, [
        @bridge.value("mooncode-developer-tools-runtime-"),
      ])
      let v_compare : @bridge.V = @bridge.invoke(v_asset_named.val, [
        @bridge.value("mooncode-compare-runtime-"),
      ])
      let v_app : @bridge.V = @bridge.invoke(v_asset_named.val, [
        @bridge.value("_rabbita_main-entry-"),
      ])
      let v_gzip_size : @bridge.V = @bridge.value((v_name : @bridge.V) => {
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "gzipSync"), [
            @bridge.invoke(@bridge.get(bindings, "readFileSync"), [
              @bridge.call(@bridge.get(bindings, "path"), "join", [
                v_assets_root.val,
                v_name,
              ]),
            ]),
          ]),
          "byteLength",
        )
      })
      for
        item_2561 in @bridge.entries(
          @bridge.list([
            v_initial, v_shell, v_editor, v_markdown, v_devtools, v_compare, v_app,
          ]),
        ) {
        let v_asset : @bridge.V = item_2561
        @bridge.call(v_t, "diagnostic", [
          @bridge.value(
            "" +
            @bridge.text(v_asset) +
            ": " +
            @bridge.text(@bridge.invoke(v_stat_size.val, [v_asset])) +
            " raw bytes, " +
            @bridge.text(@bridge.invoke(v_gzip_size, [v_asset])) +
            " gzip bytes",
          ),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "packaged MoonLeaf workers accept document bytes and return current display contracts",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_stale : @bridge.V = @bridge.checked_call(
          @bridge.checked_invoke(@bridge.get(bindings, "readdirSync"), [
            v_assets_root.val,
          ]),
          "filter",
          [
            @bridge.value((v_name : @bridge.V) => {
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^(docx-preview-|jszip\\.min-|pdf\\.worker\\.)"),
                  @bridge.value(""),
                ]),
                "test",
                [v_name],
              )
            }),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_stale,
          @bridge.list([]),
        ])
        |> ignore
        let v_fixture : @bridge.V = @bridge.value((v_suffix : @bridge.V) => {
          @bridge.construct(@bridge.global("Uint8Array"), [
            @bridge.invoke(@bridge.get(bindings, "readFileSync"), [
              @bridge.construct(@bridge.global("URL"), [
                @bridge.add(
                  @bridge.value("./fixtures/moonleaf/sample."),
                  v_suffix,
                ),
                @bridge.get(@bridge.get(bindings, "meta"), "url"),
              ]),
            ]),
          ])
        })
        let v_handlers : @bridge.V = @bridge.checked_construct(
          @bridge.global("Map"),
          [],
        )
        let v_original_worker : @bridge.V = @bridge.checked_call(
          @bridge.global("Object"),
          "getOwnPropertyDescriptor",
          [@bridge.global("globalThis"), @bridge.value("Worker")],
        )
        let v_original_self : @bridge.V = @bridge.checked_call(
          @bridge.global("Object"),
          "getOwnPropertyDescriptor",
          [@bridge.global("globalThis"), @bridge.value("self")],
        )
        let mut v_task : @bridge.V = @bridge.missing
        {
          let outcome = @bridge.attempt_async(() => {
            for
              item_3398 in @bridge.entries(
                @bridge.list([
                  @bridge.value("moonleaf-pdf-worker"),
                  @bridge.value("moonleaf-word-worker"),
                ]),
              ) {
              let v_name : @bridge.V = item_3398
              @bridge.put(
                @bridge.global("globalThis"),
                "self",
                @bridge.object([]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.invoke(@bridge.get(bindings, "load"), [
                  @bridge.add(
                    @bridge.value("./dist/assets/"),
                    @bridge.checked_invoke(v_asset_named.val, [
                      @bridge.add(v_name, @bridge.value("-")),
                    ]),
                  ),
                ]),
              )
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.value(
                  @bridge.kind(@bridge.get(@bridge.global("self"), "onmessage")),
                ),
                @bridge.value("function"),
              ])
              |> ignore
              @bridge.checked_call(v_handlers, "set", [
                @bridge.add(v_name, @bridge.value(".js")),
                @bridge.global("self"),
              ])
              |> ignore
            }
            @bridge.put(
              @bridge.global("globalThis"),
              "Worker",
              @bridge.factory(arguments => {
                let instance_3673 = @bridge.call(
                  @bridge.global("Object"),
                  "create",
                  [@bridge.get(@bridge.global("Object"), "prototype")],
                )
                @bridge.put(
                  instance_3673,
                  "postMessage",
                  @bridge.value((v_data : @bridge.V, v_transfer : @bridge.V) => {
                    let v_scope : Ref[@bridge.V] = Ref(@bridge.missing)
                    v_scope.val = @bridge.put(
                      @bridge.global("globalThis"),
                      "self",
                      @bridge.get(instance_3673, "scope"),
                    )
                    @bridge.put(
                      v_scope.val,
                      "postMessage",
                      @bridge.value((v_data : @bridge.V) => {
                        @bridge.call(instance_3673, "onmessage", [
                          @bridge.object([("data", v_data)]),
                        ])
                      }),
                    )
                    |> ignore
                    @bridge.call(v_scope.val, "onmessage", [
                      @bridge.invoke(@bridge.global("structuredClone"), [
                        @bridge.object([
                          ("data", v_data),
                          (
                            "ports",
                            @bridge.call(v_transfer, "filter", [
                              @bridge.value((v_x : @bridge.V) => {
                                @bridge.call(
                                  @bridge.get(
                                    @bridge.global("MessagePort"),
                                    "prototype",
                                  ),
                                  "isPrototypeOf",
                                  [v_x],
                                )
                              }),
                            ]),
                          ),
                        ]),
                        @bridge.object([("transfer", v_transfer)]),
                      ]),
                    ])
                    |> ignore
                    @bridge.missing
                  }),
                )
                |> ignore
                @bridge.put(
                  instance_3673,
                  "terminate",
                  @bridge.value(() => @bridge.missing),
                )
                |> ignore
                @bridge.invoke(
                  @bridge.value((v_url : @bridge.V) => {
                    @bridge.put(
                      instance_3673,
                      "scope",
                      @bridge.call(v_handlers, "get", [
                        @bridge.call(
                          @bridge.call(
                            @bridge.get(v_url, "pathname"),
                            "split",
                            [@bridge.value("/")],
                          ),
                          "at",
                          [@bridge.value(-@bridge.number(@bridge.value(1)))],
                        ),
                      ]),
                    )
                    |> ignore
                    @bridge.call(@bridge.get(bindings, "assert"), "ok", [
                      @bridge.get(instance_3673, "scope"),
                    ])
                    |> ignore
                    @bridge.missing
                  }),
                  arguments,
                )
                |> ignore
                instance_3673
              }),
            )
            |> ignore
            let v_word : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "readWord"), [
                @bridge.get(
                  @bridge.checked_invoke(v_fixture, [@bridge.value("docx")]),
                  "buffer",
                ),
              ]),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_word, "schema"),
              @bridge.value("moonleaf.docx.display.v1"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_word, "blocks"),
                  @bridge.text(@bridge.value(0)),
                ),
                "index",
              ),
              @bridge.value(0),
            ])
            |> ignore
            ({
              v_task = @bridge.checked_invoke(
                @bridge.get(bindings, "loadPdf"),
                [@bridge.checked_invoke(v_fixture, [@bridge.value("pdf")])],
              )
              v_task
            })
            |> ignore
            let v_doc : @bridge.V = @bridge.resolve(
              @bridge.get(v_task, "promise"),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_doc, "numPages"),
              @bridge.value(2),
            ])
            |> ignore
            let v_page : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_doc, "getPage", [@bridge.value(1)]),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_page, "systemFonts"),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                @bridge.compare(
                  @bridge.get(
                    @bridge.checked_call(v_page, "getViewport", [
                      @bridge.object([("scale", @bridge.value(2))]),
                    ]),
                    "width",
                  ),
                  @bridge.value(800),
                  ">",
                ),
              ),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
                @bridge.checked_call(v_doc, "getPage", [@bridge.value(3)]),
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("Invalid page"),
                  @bridge.value(""),
                ]),
              ]),
            )
            |> ignore
            @bridge.resolve(@bridge.checked_call(v_task, "destroy", []))
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
                @bridge.checked_call(v_doc, "getPage", [@bridge.value(2)]),
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("PDF closed"),
                  @bridge.value(""),
                ]),
              ]),
            )
            |> ignore
            None
          })
          @bridge.resolve(@bridge.checked_method_if(v_task, "destroy", []))
          |> ignore
          if @bridge.truth(v_original_worker) {
            @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
              @bridge.global("globalThis"),
              @bridge.value("Worker"),
              v_original_worker,
            ])
            |> ignore
          } else {
            @bridge.remove(@bridge.global("globalThis"), "Worker") |> ignore
          }
          if @bridge.truth(v_original_self) {
            @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
              @bridge.global("globalThis"),
              @bridge.value("self"),
              v_original_self,
            ])
            |> ignore
          } else {
            @bridge.remove(@bridge.global("globalThis"), "self") |> ignore
          }
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("production minification preserves JSON boolean contracts"),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_4985 : @bridge.V = @bridge.resolve(
          @bridge.invoke(@bridge.get(bindings, "load:terser"), []),
        )
        let v_minify : @bridge.V = @bridge.get(group_4985, "minify")
        let group_5029 : @bridge.V = @bridge.resolve(
          @bridge.invoke(@bridge.get(bindings, "load:./vite.config.js"), []),
        )
        let v_config : @bridge.V = @bridge.get(group_5029, "default")
        // Vite consumes maxWorkers before calling the minifier.
        let options = @bridge.call(@bridge.global("Object"), "assign", [
          @bridge.object([]),
          @bridge.get(@bridge.get(v_config, "build"), "terserOptions"),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(options, "maxWorkers"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.remove(options, "maxWorkers") |> ignore
        let v_result : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_minify, [
            @bridge.checked_invoke(@bridge.get(bindings, "readFileSync"), [
              @bridge.checked_construct(@bridge.global("URL"), [
                @bridge.value("./fixtures/boolean.js"),
                @bridge.get(@bridge.get(bindings, "meta"), "url"),
              ]),
              @bridge.value("utf8"),
            ]),
            options,
          ]),
        )
        let v_vm : @bridge.V = @bridge.resolve(
          @bridge.invoke(@bridge.get(bindings, "load:node:vm"), []),
        )
        let v_context : @bridge.V = @bridge.object([])
        @bridge.checked_call(v_vm, "runInNewContext", [
          @bridge.get(v_result, "code"),
          v_context,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(@bridge.global("JSON"), "parse", [
            @bridge.get(v_context, "__moondeskBooleanProbe"),
          ]),
          @bridge.object([
            ("ok", @bridge.value(true)),
            ("running", @bridge.value(false)),
            ("files", @bridge.list([])),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
