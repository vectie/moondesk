///|
/// ui/rabbita-desk/source-typescript-service.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_create_open_buffer_type_script_service : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  v_create_open_buffer_type_script_service.val = @bridge.value(() => {
    let v_files : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_options : @bridge.V = @bridge.object([
      (
        "target",
        @bridge.get(
          @bridge.get(@bridge.get(bindings, "ts"), "ScriptTarget"),
          "ESNext",
        ),
      ),
      (
        "module",
        @bridge.get(
          @bridge.get(@bridge.get(bindings, "ts"), "ModuleKind"),
          "ESNext",
        ),
      ),
      ("allowJs", @bridge.value(true)),
      ("checkJs", @bridge.value(true)),
      (
        "jsx",
        @bridge.get(
          @bridge.get(@bridge.get(bindings, "ts"), "JsxEmit"),
          "Preserve",
        ),
      ),
      ("noLib", @bridge.value(true)),
      ("allowNonTsExtensions", @bridge.value(true)),
    ])
    let v_host : @bridge.V = @bridge.object([
      (
        "getScriptFileNames",
        @bridge.value(() => {
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_files, "keys", []),
              ]),
            ]),
          )
        }),
      ),
      (
        "getScriptVersion",
        @bridge.value((v_path : @bridge.V) => {
          @bridge.invoke(@bridge.global("String"), [
            @bridge.alternative(
              @bridge.get(@bridge.call(v_files, "get", [v_path]), "version"),
              () => @bridge.value(0),
            ),
          ])
        }),
      ),
      (
        "getScriptSnapshot",
        @bridge.value((v_path : @bridge.V) => {
          if @bridge.truth(@bridge.call(v_files, "has", [v_path])) {
            @bridge.call(
              @bridge.get(@bridge.get(bindings, "ts"), "ScriptSnapshot"),
              "fromString",
              [@bridge.get(@bridge.call(v_files, "get", [v_path]), "text")],
            )
          } else {
            @bridge.missing
          }
        }),
      ),
      ("getCurrentDirectory", @bridge.value(() => @bridge.value("/"))),
      ("getCompilationSettings", @bridge.value(() => { return v_options })),
      ("getDefaultLibFileName", @bridge.value(() => @bridge.value("/lib.d.ts"))),
      (
        "fileExists",
        @bridge.value((v_path : @bridge.V) => {
          @bridge.call(v_files, "has", [v_path])
        }),
      ),
      (
        "readFile",
        @bridge.value((v_path : @bridge.V) => {
          @bridge.get(@bridge.call(v_files, "get", [v_path]), "text")
        }),
      ),
      (
        "readDirectory",
        @bridge.value(() => {
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_files, "keys", []),
              ]),
            ]),
          )
        }),
      ),
      ("directoryExists", @bridge.value(() => @bridge.value(true))),
    ])
    let v_service : @bridge.V = @bridge.call(
      @bridge.get(bindings, "ts"),
      "createLanguageService",
      [
        v_host,
        @bridge.call(@bridge.get(bindings, "ts"), "createDocumentRegistry", []),
      ],
    )
    let v_name : @bridge.V = @bridge.value((v_path : @bridge.V) => {
      if @bridge.truth(@bridge.call(v_path, "startsWith", [@bridge.value("/")])) {
        v_path
      } else {
        @bridge.value("/" + @bridge.text(v_path) + "")
      }
    })
    let v_location : @bridge.V = @bridge.value((
      v_file_name : @bridge.V,
      v_span : @bridge.V,
    ) => {
      let v_source : @bridge.V = @bridge.method_if(
        @bridge.call(v_service, "getProgram", []),
        "getSourceFile",
        [v_file_name],
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_source))) {
        return @bridge.null_value
      }
      let v_pos : @bridge.V = @bridge.call(
        v_source,
        "getLineAndCharacterOfPosition",
        [@bridge.get(v_span, "start")],
      )
      return @bridge.object([
        (
          "path",
          @bridge.call(v_file_name, "replace", [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^\\/"),
              @bridge.value(""),
            ]),
            @bridge.value(""),
          ]),
        ),
        ("line", @bridge.add(@bridge.get(v_pos, "line"), @bridge.value(1))),
        (
          "column",
          @bridge.add(@bridge.get(v_pos, "character"), @bridge.value(1)),
        ),
        ("start", @bridge.get(v_span, "start")),
        (
          "end",
          @bridge.add(
            @bridge.get(v_span, "start"),
            @bridge.get(v_span, "length"),
          ),
        ),
      ])
    })
    return @bridge.object([
      (
        "update",
        @bridge.value((v_path : @bridge.V, v_text : @bridge.V) => {
          let v_key : @bridge.V = @bridge.invoke(v_name, [v_path])
          let v_previous : @bridge.V = @bridge.call(v_files, "get", [v_key])
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(@bridge.get(v_previous, "text"), v_text),
              ),
            ) {
            return @bridge.missing
          }
          @bridge.call(v_files, "set", [
            v_key,
            @bridge.object([
              ("text", v_text),
              (
                "version",
                @bridge.add(
                  @bridge.alternative(@bridge.get(v_previous, "version"), () => {
                    @bridge.value(0)
                  }),
                  @bridge.value(1),
                ),
              ),
            ]),
          ])
          |> ignore
          @bridge.missing
        }),
      ),
      (
        "diagnostics",
        @bridge.value((v_path : @bridge.V) => {
          return @bridge.call(
            @bridge.call(v_service, "getSyntacticDiagnostics", [
              @bridge.invoke(v_name, [v_path]),
            ]),
            "map",
            [
              @bridge.value((v_item : @bridge.V) => {
                let object_1785 = @bridge.object([])
                @bridge.put(object_1785, "level", @bridge.value("error"))
                |> ignore
                @bridge.put(
                  object_1785,
                  "message",
                  @bridge.call(
                    @bridge.get(bindings, "ts"),
                    "flattenDiagnosticMessageText",
                    [@bridge.get(v_item, "messageText"), @bridge.value("\n")],
                  ),
                )
                |> ignore
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_1785,
                  @bridge.invoke(v_location, [
                    @bridge.get(@bridge.get(v_item, "file"), "fileName"),
                    @bridge.object([
                      (
                        "start",
                        @bridge.alternative(@bridge.get(v_item, "start"), () => {
                          @bridge.value(0)
                        }),
                      ),
                      (
                        "length",
                        @bridge.alternative(@bridge.get(v_item, "length"), () => {
                          @bridge.value(0)
                        }),
                      ),
                    ]),
                  ]),
                ])
                |> ignore
                object_1785
              }),
            ],
          )
        }),
      ),
      (
        "definitions",
        @bridge.value((v_path : @bridge.V, v_offset : @bridge.V) => {
          return @bridge.call(
            @bridge.call(
              @bridge.alternative(
                @bridge.call(v_service, "getDefinitionAtPosition", [
                  @bridge.invoke(v_name, [v_path]),
                  v_offset,
                ]),
                () => @bridge.list([]),
              ),
              "map",
              [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.invoke(v_location, [
                    @bridge.get(v_item, "fileName"),
                    @bridge.get(v_item, "textSpan"),
                  ])
                }),
              ],
            ),
            "filter",
            [@bridge.global("Boolean")],
          )
        }),
      ),
      (
        "references",
        @bridge.value((v_path : @bridge.V, v_offset : @bridge.V) => {
          return @bridge.call(
            @bridge.call(
              @bridge.alternative(
                @bridge.call(v_service, "getReferencesAtPosition", [
                  @bridge.invoke(v_name, [v_path]),
                  v_offset,
                ]),
                () => @bridge.list([]),
              ),
              "map",
              [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.invoke(v_location, [
                    @bridge.get(v_item, "fileName"),
                    @bridge.get(v_item, "textSpan"),
                  ])
                }),
              ],
            ),
            "filter",
            [@bridge.global("Boolean")],
          )
        }),
      ),
      (
        "dispose",
        @bridge.value(() => {
          @bridge.call(v_service, "dispose", []) |> ignore
          @bridge.call(v_files, "clear", []) |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  @bridge.object([
    (
      "createOpenBufferTypeScriptService",
      v_create_open_buffer_type_script_service.val,
    ),
  ])
}
