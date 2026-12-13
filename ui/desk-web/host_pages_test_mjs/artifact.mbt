///|
fn test_artifact(bindings : @bridge.V) -> Unit {
  let source = @bridge.invoke(@bridge.get(bindings, "standaloneArtifactHtml"), [
    @bridge.object([
      ("title", @bridge.value("Checklist")),
      ("purpose", @bridge.value("Offline proof")),
      (
        "items",
        @bridge.list([
          @bridge.object([
            ("label", @bridge.value("First")),
            ("source", @bridge.value("Notes")),
            ("value", @bridge.value("old")),
          ]),
        ]),
      ),
    ]),
  ])
  fn open_page(html : @bridge.V) -> @bridge.V {
    let dom = @bridge.construct(@bridge.get(bindings, "JSDOM"), [
      html,
      @bridge.object([("runScripts", @bridge.value("outside-only"))]),
    ])
    let window = @bridge.get(dom, "window")
    let script = @bridge.call(
      @bridge.get(window, "document"),
      "querySelector",
      [@bridge.value("script:not([type])")],
    )
    @bridge.call(@bridge.get(bindings, "vm"), "runInContext", [
      @bridge.get(script, "textContent"),
      @bridge.call(dom, "getInternalVMContext", []),
    ])
    |> ignore
    window
  }
  let page = open_page(source)
  defer @bridge.call(page, "close", []) |> ignore
  fn find(window : @bridge.V, selector : String) -> @bridge.V {
    @bridge.call(@bridge.get(window, "document"), "querySelector", [
      @bridge.value(selector),
    ])
  }
  let checks = @bridge.get(bindings, "assert")
  fn equal(a : @bridge.V, b : @bridge.V) -> Unit {
    @bridge.call(checks, "equal", [a, b]) |> ignore
  }
  let edit = find(page, ".value")
  let content = @bridge.value("</script><script>unsafe</script>")
  @bridge.put(edit, "value", content) |> ignore
  @bridge.call(edit, "oninput", []) |> ignore
  @bridge.call(find(page, "input[type=checkbox]"), "click", []) |> ignore
  @bridge.put(find(page, "[name=label]"), "value", @bridge.value("Second"))
  |> ignore
  @bridge.call(find(page, "#add"), "requestSubmit", []) |> ignore
  // Keep the download in memory, using the actual serialization path.
  let urls = @bridge.get(page, "URL")
  let mut saved = false
  @bridge.put(
    urls,
    "createObjectURL",
    @bridge.value((_blob : @bridge.V) => {
      saved = true
      @bridge.value("blob:offline")
    }),
  )
  |> ignore
  @bridge.put(
    @bridge.get(@bridge.get(page, "HTMLAnchorElement"), "prototype"),
    "click",
    @bridge.value(() => ()),
  )
  |> ignore
  @bridge.call(find(page, "#download"), "click", []) |> ignore
  equal(@bridge.value(saved), @bridge.value(true))
  let html = @bridge.get(find(page, "html"), "outerHTML")
  let reopened = open_page(html)
  defer @bridge.call(reopened, "close", []) |> ignore
  equal(@bridge.get(find(reopened, ".value"), "value"), content)
  equal(
    @bridge.get(find(reopened, "input[type=checkbox]"), "checked"),
    @bridge.value(true),
  )
  equal(
    @bridge.get(find(reopened, "label small"), "textContent"),
    @bridge.value("Source: Notes"),
  )
  equal(
    @bridge.get(find(reopened, "article:last-child label span"), "textContent"),
    @bridge.value("Second"),
  )
  equal(
    @bridge.get(
      @bridge.get(@bridge.get(reopened, "document"), "scripts"),
      "length",
    ),
    @bridge.value(2),
  )
}
