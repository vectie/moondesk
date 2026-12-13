///|
/// ui/rabbita-desk/prepare-rabbita-build.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_mode : @bridge.V = @bridge.alternative(
    @bridge.get(
      @bridge.get(@bridge.global("process"), "argv"),
      @bridge.text(@bridge.value(2)),
    ),
    () => @bridge.value("release"),
  )
  let v_root : @bridge.V = @bridge.call(@bridge.global("process"), "cwd", [])
  let v_build_root : @bridge.V = @bridge.call(
    @bridge.get(bindings, "path"),
    "join",
    [v_root, @bridge.value("_build")],
  )
  let v_source : @bridge.V = @bridge.call(
    @bridge.get(bindings, "path"),
    "join",
    [
      v_build_root,
      @bridge.value("js"),
      v_mode,
      @bridge.value("build"),
      @bridge.value("all_pkgs.json"),
    ],
  )
  let v_target : @bridge.V = @bridge.call(
    @bridge.get(bindings, "path"),
    "join",
    [v_build_root, @bridge.value("packages.json")],
  )
  if @bridge.truth(
      @bridge.value(
        !@bridge.truth(
          @bridge.call(@bridge.get(bindings, "fs"), "existsSync", [v_source]),
        ),
      ),
    ) {
    return @bridge.throw_error(
      @bridge.construct(@bridge.global("Error"), [
        @bridge.value(
          "Missing Rabbita package metadata: " + @bridge.text(v_source) + "",
        ),
      ]),
    )
  }
  @bridge.call(@bridge.get(bindings, "fs"), "copyFileSync", [v_source, v_target])
  |> ignore
  @bridge.object([])
}
