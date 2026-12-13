///|
/// ui/rabbita-desk/workspace-artifact-export.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_standalone_artifact_html : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_download_artifact : Ref[@bridge.V] = Ref(@bridge.missing)
  v_standalone_artifact_html.val = @bridge.value((v_artifact : @bridge.V) => {
    let v_esc : @bridge.V = @bridge.value((v_value : @bridge.V) => {
      @bridge.call(
        @bridge.invoke(@bridge.global("String"), [
          @bridge.alternative(v_value, () => @bridge.value("")),
        ]),
        "replace",
        [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("[&<>\"']"),
            @bridge.value("g"),
          ]),
          @bridge.value((v_character : @bridge.V) => {
            @bridge.get(
              @bridge.object([
                ("&", @bridge.value("&amp;")),
                ("<", @bridge.value("&lt;")),
                (">", @bridge.value("&gt;")),
                ("\"", @bridge.value("&quot;")),
                ("'", @bridge.value("&#39;")),
              ]),
              @bridge.text(v_character),
            )
          }),
        ],
      )
    })
    let v_data : @bridge.V = @bridge.call(
      @bridge.call(@bridge.global("JSON"), "stringify", [
        @bridge.object([
          ("title", @bridge.get(v_artifact, "title")),
          ("purpose", @bridge.get(v_artifact, "purpose")),
          ("kind", @bridge.get(v_artifact, "kind")),
          (
            "items",
            @bridge.alternative(@bridge.get(v_artifact, "items"), () => {
              @bridge.list([])
            }),
          ),
        ]),
      ]),
      "replace",
      [
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("<"),
          @bridge.value("g"),
        ]),
        @bridge.value("\\u003c"),
      ],
    )
    return @bridge.value(
      "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width\"><title>" +
      @bridge.text(@bridge.invoke(v_esc, [@bridge.get(v_artifact, "title")])) +
      "</title><style>\nbody{max-width:880px;margin:auto;padding:32px 20px;font:16px/1.5 system-ui,sans-serif;color:#1f2937;background:#f8fafc}h1{margin-bottom:8px}small,p{color:#475569}article{display:flex;gap:12px;align-items:center;border:1px solid #cbd5e1;padding:14px;border-radius:10px;background:white;margin:10px 0}label{flex:1;min-width:0}label span{display:block;overflow-wrap:anywhere}input:not([type=checkbox]),button{padding:10px;border:1px solid #94a3b8;border-radius:6px;background:white;color:inherit;font:inherit}form{display:flex;gap:8px;flex-wrap:wrap}form input{flex:1;min-width:160px}button{cursor:pointer}.value{max-width:36%;min-width:0}.done label{text-decoration:line-through}@media(max-width:560px){article{flex-wrap:wrap}.value{max-width:none;width:100%}}</style></head><body><header><small>MoonDesk · Standalone artifact</small><h1>" +
      @bridge.text(@bridge.invoke(v_esc, [@bridge.get(v_artifact, "title")])) +
      "</h1><p>" +
      @bridge.text(@bridge.invoke(v_esc, [@bridge.get(v_artifact, "purpose")])) +
      "</p><p>This copy is independent of your MoonBook. Edit it here and download an updated copy to keep your changes.</p><button id=\"download\">Download updated copy</button></header><main id=\"items\"></main><form id=\"add\"><input name=\"label\" aria-label=\"New item\" placeholder=\"Add an item\" required><input name=\"value\" aria-label=\"Value or note\" placeholder=\"Value or note\"><button>Add item</button></form><script id=\"artifact-data\" type=\"application/json\">" +
      @bridge.text(v_data) +
      "</script><script>\n" +
      @bridge.text(@bridge.get(bindings, "standaloneEditor")) +
      "\n</script></body></html>",
    )
  })
  v_download_artifact.val = @bridge.value((v_artifact : @bridge.V) => {
    let v_url : @bridge.V = @bridge.call(
      @bridge.global("URL"),
      "createObjectURL",
      [
        @bridge.construct(@bridge.global("Blob"), [
          @bridge.list([
            @bridge.invoke(v_standalone_artifact_html.val, [v_artifact]),
          ]),
          @bridge.object([("type", @bridge.value("text/html;charset=utf-8"))]),
        ]),
      ],
    )
    let v_link : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("a")],
    )
    @bridge.put(v_link, "href", v_url) |> ignore
    @bridge.put(
      v_link,
      "download",
      @bridge.value(
        "" +
        @bridge.text(
          @bridge.alternative(
            @bridge.call(
              @bridge.call(
                @bridge.invoke(@bridge.global("String"), [
                  @bridge.alternative(@bridge.get(v_artifact, "title"), () => {
                    @bridge.value("artifact")
                  }),
                ]),
                "replace",
                [
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("[^a-z0-9\\u4e00-\\u9fff]+"),
                    @bridge.value("gi"),
                  ]),
                  @bridge.value("-"),
                ],
              ),
              "replace",
              [
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^-|-$"),
                  @bridge.value("g"),
                ]),
                @bridge.value(""),
              ],
            ),
            () => @bridge.value("artifact"),
          ),
        ) +
        ".html",
      ),
    )
    |> ignore
    @bridge.call(@bridge.get(@bridge.global("document"), "body"), "append", [
      v_link,
    ])
    |> ignore
    @bridge.call(v_link, "click", []) |> ignore
    @bridge.invoke(@bridge.global("setTimeout"), [
      @bridge.value(() => {
        @bridge.call(v_link, "remove", []) |> ignore
        @bridge.call(@bridge.global("URL"), "revokeObjectURL", [v_url])
        |> ignore
        @bridge.missing
      }),
      @bridge.value(1000),
    ])
    |> ignore
    @bridge.missing
  })
  @bridge.object([
    ("standaloneArtifactHtml", v_standalone_artifact_html.val),
    ("downloadArtifact", v_download_artifact.val),
  ])
}
