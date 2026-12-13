///|
fn test_dom_loader(path : String) -> @js.Value {
  @bridge.loader(path)
}

///|
fn test_dom_package_path() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.add(
        @bridge.call(@bridge.global("process"), "cwd", []),
        @bridge.value("/package.json"),
      )
    }),
    [],
  ).cast()
}

///|
fn test_dom_snapshot(loader : @js.Value, mount : (String) -> Unit) -> String {
  @bridge.invoke(
    @bridge.value((v_load : @bridge.V, v_mount : @bridge.V) => {
      @bridge.call(
        @bridge.invoke(v_load, [@bridge.value("#test-dom")]),
        "renderWithDOM",
        [
          @bridge.value((v_id : @bridge.V) => {
            let v_win : @bridge.V = @bridge.get(
              @bridge.global("globalThis"),
              "window",
            )
            if @bridge.truth(v_win) {
              @bridge.put(
                v_win,
                "queueMicrotask",
                @bridge.value(() => @bridge.missing),
              )
              |> ignore
            }
            let v_doc : @bridge.V = @bridge.get(
              @bridge.global("globalThis"),
              "document",
            )
            let v_markers : @bridge.V = @bridge.list([])
            if @bridge.truth(v_doc) {
              let v_orig_create_comment : @bridge.V = @bridge.call(
                @bridge.get(v_doc, "createComment"),
                "bind",
                [v_doc],
              )
              @bridge.put(
                v_doc,
                "createComment",
                @bridge.value((v_text : @bridge.V) => {
                  let v_node : @bridge.V = @bridge.invoke(
                    v_orig_create_comment,
                    [v_text],
                  )
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.value(@bridge.equal(v_text, @bridge.value("["))),
                        () => {
                          @bridge.value(
                            @bridge.equal(v_text, @bridge.value("]")),
                          )
                        },
                      ),
                    ) {
                    @bridge.call(v_markers, "push", [v_node]) |> ignore
                  }
                  return v_node
                }),
              )
              |> ignore
            }
            @bridge.invoke(v_mount, [v_id]) |> ignore
            for item_444 in @bridge.entries(v_markers) {
              let v_node : @bridge.V = item_444
              @bridge.call(v_node, "remove", []) |> ignore
            }
            @bridge.missing
          }),
          @bridge.value(false),
        ],
      )
    }),
    [@bridge.value(loader), @bridge.value(mount)],
  ).cast()
}

///|
fn render_test_dom(root : () -> @rabbita.Val[@rabbita.Html]) -> String {
  test_dom_snapshot(test_dom_loader(test_dom_package_path()), fn(id) {
    @rabbita.new(root).mount(id)
  })
}

///|
test "stable DOM projection preserves text attributes controls and SVG" {
  let markup = render_test_dom(
    component_of_html(
      div([
        p("A < B & C"),
        input(value="quoted value", checked=true),
        button(disabled=true, "Continue"),
        @svg.svg([]),
      ]),
    ),
  )
  assert_true(markup.contains("A &lt; B &amp; C"))
  assert_true(markup.contains("quoted value"))
  assert_true(markup.contains("Continue"))
  assert_true(markup.contains("<svg"))
}
