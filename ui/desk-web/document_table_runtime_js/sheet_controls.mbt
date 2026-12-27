///|
fn sheet_message(text : String) -> String {
  let key = match text {
    "Show values" => "office.sheet_values"
    "Show formulas" => "office.sheet_formulas"
    "Export CSV" => "office.sheet_csv"
    _ => return text
  }
  let translated = @bridge.method_if(
    @bridge.get(@bridge.global("window"), "MoonSuiteI18n"),
    "message",
    [@bridge.value(key)],
  )
  if @bridge.truth(translated) {
    @bridge.text(translated)
  } else {
    text
  }
}

///|
fn sheet_node(tag : String, class_name : String) -> @bridge.V {
  let node = @bridge.call(@bridge.global("document"), "createElement", [
    @bridge.value(tag),
  ])
  if class_name != "" {
    @bridge.put(node, "className", @bridge.value(class_name)) |> ignore
  }
  node
}

///|
fn sheet_button(text : String) -> @bridge.V {
  let node = sheet_node("button", "secondary-button")
  @bridge.put(node, "type", @bridge.value("button")) |> ignore
  @bridge.put(node, "textContent", @bridge.value(text)) |> ignore
  node
}

///|
fn sheet_append(parent : @bridge.V, node : @bridge.V) -> Unit {
  @bridge.call(parent, "append", [node]) |> ignore
}

///|
fn sheet_select_on_click(
  host : @bridge.V,
  button : @bridge.V,
  index : @bridge.V,
) -> Unit {
  @bridge.put(
    button,
    "onclick",
    @bridge.value(() => {
      let input = @bridge.call(host, "querySelector", [
        @bridge.value("[data-sheet-selection]"),
      ])
      @bridge.put(input, "value", index) |> ignore
      @bridge.call(input, "dispatchEvent", [
        @bridge.construct(@bridge.global("Event"), [
          @bridge.value("input"),
          @bridge.object([("bubbles", @bridge.value(true))]),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  )
  |> ignore
}

///|
fn sheet_download(name : String, csv : @bridge.V) -> Unit {
  let blob = @bridge.construct(@bridge.global("Blob"), [
    @bridge.list([csv]),
    @bridge.object([("type", @bridge.value("text/csv;charset=utf-8"))]),
  ])
  let url = @bridge.call(@bridge.global("URL"), "createObjectURL", [blob])
  let link = sheet_node("a", "")
  @bridge.put(link, "href", url) |> ignore
  @bridge.put(link, "download", @bridge.value(name + ".csv")) |> ignore
  sheet_append(@bridge.get(@bridge.global("document"), "body"), link)
  @bridge.call(link, "click", []) |> ignore
  @bridge.invoke(@bridge.global("setTimeout"), [
    @bridge.value(() => {
      @bridge.call(link, "remove", []) |> ignore
      @bridge.call(@bridge.global("URL"), "revokeObjectURL", [url])
    }),
    @bridge.value(0),
  ])
  |> ignore
}
