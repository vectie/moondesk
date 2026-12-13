///|
/// Exercise each production controller in an isolated document. The context,
/// timers and services are injected explicitly rather than evaluated as text.
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  fn scoped(
    file : String,
    realm : @bridge.V,
    services : @bridge.V,
  ) -> @bridge.V {
    let options = @bridge.object([
      ("realm", realm),
      ("defer_start", @bridge.value(true)),
    ])
    let result = @bridge.object([])
    fn merge(target : @bridge.V, input : @bridge.V) {
      ignore(@bridge.call(@bridge.global("Object"), "assign", [target, input]))
    }
    fn execute(name : String) -> @bridge.V {
      @bridge.invoke(@bridge.get(bindings, name), [options])
    }
    for
      name in [
        "work-journey-runtime", "work-results", "current-work", "wiki-research-runtime",
        "ui-icons", "mooncode-calendar-runtime", "mooncode-knowledge-runtime", "mooncode-realtime-client",
        "workspace-frame",
      ] {
      merge(options, @bridge.get(bindings, name))
    }
    merge(options, execute("ui-locale"))
    for key in ["Terminal", "FitAddon", "SearchAddon"] {
      ignore(@bridge.put(options, key, @bridge.get(realm, key)))
    }
    merge(options, services)
    ignore(
      @bridge.put(
        options,
        "observe",
        @bridge.value((members : @bridge.V) => merge(result, members)),
      ),
    )
    let name = file.replace_all(old="./", new="").replace_all(old=".js", new="")
    merge(result, execute(name))
    result
  }
  @bridge.object([("instantiate", @bridge.value(scoped))])
}
