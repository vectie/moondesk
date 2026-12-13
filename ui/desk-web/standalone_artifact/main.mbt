///|
/// Offline editor for one exported HTML file. Only the inert data element
/// changes when saving. The compiled script is carried forward unchanged.
fn by_id(id : String) -> @bridge.V {
  @bridge.call(@bridge.global("document"), "getElementById", [@bridge.value(id)])
}

///|
fn element(tag : String) -> @bridge.V {
  @bridge.call(@bridge.global("document"), "createElement", [@bridge.value(tag)])
}

///|
fn aria(node : @bridge.V, text : String) -> Unit {
  @bridge.call(node, "setAttribute", [
    @bridge.value("aria-label"),
    @bridge.value(text),
  ])
  |> ignore
}

///|
fn render(items : @bridge.V) -> Unit {
  let root = by_id("items")
  @bridge.call(root, "replaceChildren", []) |> ignore
  for item in @bridge.entries(items) {
    let row = element("article")
    let done = @bridge.truth(@bridge.get(item, "done"))
    let label_text = @bridge.text(@bridge.get(item, "label"))
    @bridge.put(row, "className", @bridge.value(if done { "done" } else { "" }))
    |> ignore
    let toggle = element("input")
    @bridge.put(toggle, "type", @bridge.value("checkbox")) |> ignore
    @bridge.put(toggle, "checked", @bridge.value(done)) |> ignore
    aria(toggle, "Mark " + label_text + " complete")
    @bridge.put(
      toggle,
      "onchange",
      @bridge.value(() => {
        @bridge.put(item, "done", @bridge.get(toggle, "checked")) |> ignore
        render(items)
      }),
    )
    |> ignore
    let label = element("label")
    let text = element("span")
    @bridge.put(text, "textContent", @bridge.value(label_text)) |> ignore
    @bridge.call(label, "append", [text]) |> ignore
    let source = @bridge.get(item, "source")
    if @bridge.truth(source) {
      let hint = element("small")
      @bridge.put(
        hint,
        "textContent",
        @bridge.value("Source: " + @bridge.text(source)),
      )
      |> ignore
      @bridge.call(label, "append", [hint]) |> ignore
    }
    let value = element("input")
    @bridge.put(value, "className", @bridge.value("value")) |> ignore
    @bridge.put(
      value,
      "value",
      @bridge.alternative(@bridge.get(item, "value"), () => @bridge.value("")),
    )
    |> ignore
    aria(value, "Value for " + label_text)
    @bridge.put(
      value,
      "oninput",
      @bridge.value(() => {
        @bridge.put(item, "value", @bridge.get(value, "value")) |> ignore
      }),
    )
    |> ignore
    @bridge.call(row, "append", [toggle, label, value]) |> ignore
    @bridge.call(root, "append", [row]) |> ignore
  }
}

///|
fn save(state : @bridge.V) -> Unit {
  let data = @bridge.text(
    @bridge.call(@bridge.global("JSON"), "stringify", [state]),
  )
  @bridge.put(
    by_id("artifact-data"),
    "textContent",
    @bridge.value(data.replace_all(old="<", new="\\u003c")),
  )
  |> ignore
  let root = @bridge.get(@bridge.global("document"), "documentElement")
  let html = "<!doctype html>" + @bridge.text(@bridge.get(root, "outerHTML"))
  let blob = @bridge.construct(@bridge.global("Blob"), [
    @bridge.list([@bridge.value(html)]),
    @bridge.object([("type", @bridge.value("text/html"))]),
  ])
  let urls = @bridge.global("URL")
  let url = @bridge.call(urls, "createObjectURL", [blob])
  let link = element("a")
  @bridge.put(link, "href", url) |> ignore
  @bridge.put(link, "download", @bridge.value("artifact.html")) |> ignore
  @bridge.call(link, "click", []) |> ignore
  @bridge.invoke(@bridge.global("setTimeout"), [
    @bridge.value(() => @bridge.call(urls, "revokeObjectURL", [url])),
    @bridge.value(1000),
  ])
  |> ignore
}

///|
fn main {
  let state = @bridge.call(@bridge.global("JSON"), "parse", [
    @bridge.get(by_id("artifact-data"), "textContent"),
  ])
  let items = @bridge.get(state, "items")
  @bridge.put(
    by_id("add"),
    "onsubmit",
    @bridge.value((event : @bridge.V) => {
      @bridge.call(event, "preventDefault", []) |> ignore
      let form = @bridge.get(event, "target")
      let fields = @bridge.construct(@bridge.global("FormData"), [form])
      @bridge.call(items, "push", [
        @bridge.object([
          ("label", @bridge.call(fields, "get", [@bridge.value("label")])),
          ("value", @bridge.call(fields, "get", [@bridge.value("value")])),
          ("done", @bridge.value(false)),
        ]),
      ])
      |> ignore
      @bridge.call(form, "reset", []) |> ignore
      render(items)
    }),
  )
  |> ignore
  @bridge.put(by_id("download"), "onclick", @bridge.value(() => save(state)))
  |> ignore
  render(items)
}
