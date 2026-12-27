///|
/// ui/rabbita-desk/vite.config.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_moondesk_rabbita : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_moondesk_moonbit_browser_shim : Ref[@bridge.V] = Ref(@bridge.missing)
  v_moondesk_rabbita.val = @bridge.value(() => {
    let v_plugin : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "rabbita"),
      [@bridge.object([("mainPkgDir", @bridge.value("main"))])],
    )
    let v_resolve_entry : @bridge.V = @bridge.get(v_plugin, "resolveId")
    @bridge.put(
      v_plugin,
      "resolveId",
      @bridge.bind_method(context_404 => {
        @bridge.variadic(
          @bridge.value((all_args : @bridge.V) => {
            let v_source : @bridge.V = @bridge.get(all_args, "0")
            let v_args : @bridge.V = @bridge.call(all_args, "slice", [
              @bridge.value(1),
            ])
            let v_clean : @bridge.V = @bridge.get(
              @bridge.call(v_source, "split", [
                @bridge.value("?"),
                @bridge.value(1),
              ]),
              @bridge.text(@bridge.value(0)),
            )
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.equal(v_clean, @bridge.value("/main.js")),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(v_clean, @bridge.value("main.js")),
                    )
                  },
                ),
              ) {
              return @bridge.null_value
            }
            return @bridge.call(
              v_resolve_entry,
              "call",
              @bridge.spread([
                @bridge.list([context_404]),
                @bridge.list([v_source]),
                @bridge.call(@bridge.global("Array"), "from", [v_args]),
              ]),
            )
          }),
        )
      }),
    )
    |> ignore
    return v_plugin
  })
  v_moondesk_moonbit_browser_shim.val = @bridge.value(() => {
    return @bridge.object([
      ("name", @bridge.value("moondesk-moonbit-browser-shim")),
      ("enforce", @bridge.value("post")),
      (
        "transform",
        @bridge.value((v_code : @bridge.V, v_id : @bridge.V) => {
          let v_main : @bridge.V = @bridge.value(
            @bridge.equal(v_id, @bridge.value("\u{0000}rabbita:main-entry")),
          )
          if @bridge.truth(
              @bridge.and_then(@bridge.value(!@bridge.truth(v_main)), () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(v_code, "includes", [
                      @bridge.value("require(\"process\")"),
                    ]),
                  ),
                )
              }),
            ) {
            return @bridge.null_value
          }
          let mut v_next : @bridge.V = @bridge.call(
            @bridge.call(v_code, "replaceAll", [
              @bridge.value(
                "let process = require(\"process\");\n  return process.platform === \"win32\";",
              ),
              @bridge.value("return moonDeskBrowserWindows()"),
            ]),
            "replaceAll",
            [
              @bridge.value("return require(\"process\").platform===\"win32\""),
              @bridge.value("return moonDeskBrowserWindows()"),
            ],
          )
          if !@bridge.equal(v_next, v_code) {
            v_next = @bridge.add(
              @bridge.value(
                "import { moonDeskBrowserWindows } from '/browser-platform.js'\n",
              ),
              v_next,
            )
          }
          if @bridge.truth(v_main) {
            let v_binding : @bridge.V = @bridge.construct(
              @bridge.global("RegExp"),
              [
                @bridge.value(
                  "\\(self,\\s*f\\)\\s*=>\\s*self\\.requestAnimationFrame\\(f\\)",
                ),
                @bridge.value("g"),
              ],
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      @bridge.call(v_next, "match", [v_binding]),
                      "length",
                    ),
                    @bridge.value(1),
                  ),
                ),
              ) {
              return @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  @bridge.value(
                    "Check the Rabbita frame binding after upgrading the UI runtime",
                  ),
                ]),
              )
            }
            ({
              v_next = @bridge.add(
                @bridge.value(
                  "import { requestWorkspaceFrame } from '/workspace-frame.js'\n",
                ),
                @bridge.call(v_next, "replace", [
                  v_binding,
                  @bridge.value("requestWorkspaceFrame"),
                ]),
              )
              v_next
            })
            |> ignore
          }
          return if @bridge.truth(@bridge.value(@bridge.equal(v_next, v_code))) {
            @bridge.null_value
          } else {
            @bridge.object([("code", v_next), ("map", @bridge.null_value)])
          }
        }),
      ),
    ])
  })
  let v_default_export : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "defineConfig"),
    [
      @bridge.object([
        (
          "resolve",
          @bridge.object([
            (
              "alias",
              @bridge.object([
                (
                  "@moonleaf-view",
                  @bridge.call(
                    @bridge.invoke(@bridge.get(bindings, "fileURLToPath"), [
                      @bridge.construct(@bridge.global("URL"), [
                        @bridge.value(
                          "./_build/js/" +
                          @bridge.text(
                            if @bridge.truth(
                                @bridge.value(
                                  @bridge.equal(
                                    @bridge.get(
                                      @bridge.get(
                                        @bridge.global("process"),
                                        "env",
                                      ),
                                      "NODE_ENV",
                                    ),
                                    @bridge.value("production"),
                                  ),
                                ),
                              ) {
                              @bridge.value("release")
                            } else {
                              @bridge.value("debug")
                            },
                          ) +
                          "/build/vectie/moondesk-rabbita/",
                        ),
                        @bridge.get(@bridge.get(bindings, "meta"), "url"),
                      ]),
                    ]),
                    "replace",
                    [
                      @bridge.construct(@bridge.global("RegExp"), [
                        @bridge.value("\\/$"),
                        @bridge.value(""),
                      ]),
                      @bridge.value(""),
                    ],
                  ),
                ),
              ]),
            ),
          ]),
        ),
        (
          "base",
          @bridge.alternative(
            @bridge.get(
              @bridge.get(@bridge.global("process"), "env"),
              "MOONDESK_BASE_PATH",
            ),
            () => @bridge.value("/"),
          ),
        ),
        (
          "build",
          @bridge.object([
            ("minify", @bridge.value("terser")),
            (
              "terserOptions",
              @bridge.object([
                // The main app, language service and editor are multi-MB
                // chunks. Avoid keeping three large Terser ASTs live at once.
                ("maxWorkers", @bridge.value(1)),
                (
                  "compress",
                  @bridge.object([
                    ("passes", @bridge.value(4)),
                    ("toplevel", @bridge.value(true)),
                    ("unsafe_arrows", @bridge.value(true)),
                    ("booleans_as_integers", @bridge.value(false)),
                  ]),
                ),
                ("mangle", @bridge.object([("toplevel", @bridge.value(true))])),
                ("format", @bridge.object([("comments", @bridge.value(false))])),
              ]),
            ),
            (
              "chunkSizeWarningLimit",
              @bridge.get(@bridge.global("Number"), "MAX_SAFE_INTEGER"),
            ),
          ]),
        ),
        (
          "server",
          @bridge.object([
            (
              "proxy",
              @bridge.object([
                (
                  "/api",
                  @bridge.alternative(
                    @bridge.get(
                      @bridge.get(@bridge.global("process"), "env"),
                      "MOONDESK_API_ORIGIN",
                    ),
                    () => @bridge.value("http://127.0.0.1:4321"),
                  ),
                ),
              ]),
            ),
          ]),
        ),
        (
          "preview",
          @bridge.object([
            (
              "proxy",
              @bridge.object([
                (
                  "/api",
                  @bridge.alternative(
                    @bridge.get(
                      @bridge.get(@bridge.global("process"), "env"),
                      "MOONDESK_API_ORIGIN",
                    ),
                    () => @bridge.value("http://127.0.0.1:4321"),
                  ),
                ),
              ]),
            ),
          ]),
        ),
        (
          "plugins",
          @bridge.list([
            @bridge.invoke(v_moondesk_rabbita.val, []),
            @bridge.invoke(v_moondesk_moonbit_browser_shim.val, []),
          ]),
        ),
      ]),
    ],
  )
  @bridge.object([("default", v_default_export)])
}
