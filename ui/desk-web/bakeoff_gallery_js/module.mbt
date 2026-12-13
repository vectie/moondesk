///|
fn element(id : String) -> @bridge.V {
  @bridge.call(@bridge.global("document"), "getElementById", [@bridge.value(id)])
}

///|
fn choice(control : @bridge.V) -> String {
  @bridge.text(@bridge.get(control, "value"))
}

///|
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> Unit {
  let design = element("design")
  let scenario = element("scenario")
  let viewport = element("viewport")
  let comparison = element("compare")
  let controls = [design, scenario, viewport, comparison]
  let options = @bridge.entries(@bridge.get(design, "options")).map(option => {
    @bridge.call(option, "cloneNode", [@bridge.value(true)])
  })
  @bridge.call(
    comparison,
    "replaceChildren",
    FixedArray::makei(options.length(), i => options[i]),
  )
  |> ignore
  @bridge.put(comparison, "value", @bridge.value("baseline")) |> ignore
  let location = @bridge.global("location")
  let params = @bridge.construct(@bridge.global("URLSearchParams"), [
    @bridge.get(location, "search"),
  ])
  for control in controls {
    let value = @bridge.call(params, "get", [@bridge.get(control, "id")])
    if @bridge.entries(@bridge.get(control, "options")).any(option => {
        @bridge.equal(@bridge.get(option, "value"), value)
      }) {
      @bridge.put(control, "value", value) |> ignore
    }
  }
  fn url(control : @bridge.V) -> String {
    "./run.html?design=" + choice(control) + "&state=" + choice(scenario)
  }
  fn set_frame(side : String, control : @bridge.V, force : Bool) -> Unit {
    let frame = element(side)
    let selected = @bridge.get(@bridge.get(control, "selectedOptions"), "0")
    let title = @bridge.get(selected, "textContent")
    @bridge.put(element(side + "-title"), "textContent", title) |> ignore
    @bridge.put(frame, "title", title) |> ignore
    let src = @bridge.value(url(control))
    if force ||
      !@bridge.equal(
        @bridge.call(frame, "getAttribute", [@bridge.value("src")]),
        src,
      ) {
      @bridge.put(frame, "src", src) |> ignore
    }
  }
  fn show(force : Bool) -> Unit {
    let compare = choice(viewport) == "compare"
    @bridge.put(
      @bridge.get(element("frames"), "dataset"),
      "view",
      @bridge.value(choice(viewport)),
    )
    |> ignore
    for id in ["compare-field", "right-pane"] {
      @bridge.put(element(id), "hidden", @bridge.value(!compare)) |> ignore
    }
    set_frame("left", design, force)
    if compare {
      set_frame("right", comparison, force)
    }
    @bridge.put(element("open"), "href", @bridge.value(url(design))) |> ignore
    let next = @bridge.construct(@bridge.global("URL"), [
      @bridge.get(location, "href"),
    ])
    for control in controls {
      @bridge.call(@bridge.get(next, "searchParams"), "set", [
        @bridge.get(control, "id"),
        @bridge.get(control, "value"),
      ])
      |> ignore
    }
    @bridge.call(@bridge.global("history"), "replaceState", [
      @bridge.null_value,
      @bridge.value(""),
      next,
    ])
    |> ignore
  }
  for control in controls {
    @bridge.call(control, "addEventListener", [
      @bridge.value("change"),
      @bridge.value(() => show(false)),
    ])
    |> ignore
  }
  @bridge.call(element("reset"), "addEventListener", [
    @bridge.value("click"),
    @bridge.value(() => show(true)),
  ])
  |> ignore
  show(false)
}
