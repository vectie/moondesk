///|
/// scripts/desk_browser_fixture.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let group_64 : @bridge.V = @bridge.call(
    @bridge.get(@bridge.global("process"), "argv"),
    "slice",
    [@bridge.value(2)],
  )
  let v_op : @bridge.V = @bridge.get(group_64, "0")
  let v_args : @bridge.V = @bridge.call(group_64, "slice", [@bridge.value(1)])
  if @bridge.truth(@bridge.value(@bridge.equal(v_op, @bridge.value("setup")))) {
    let group_129 : @bridge.V = v_args
    let v_config_path : @bridge.V = @bridge.get(group_129, "0")
    let v_headers_path : @bridge.V = @bridge.get(group_129, "1")
    let v_workspace_root : @bridge.V = @bridge.get(group_129, "2")
    let v_instance_id : @bridge.V = @bridge.call(
      @bridge.call(@bridge.get(bindings, "crypto"), "randomBytes", [
        @bridge.value(16),
      ]),
      "toString",
      [@bridge.value("hex")],
    )
    let v_auth_token : @bridge.V = @bridge.call(
      @bridge.call(@bridge.get(bindings, "crypto"), "randomBytes", [
        @bridge.value(32),
      ]),
      "toString",
      [@bridge.value("hex")],
    )
    @bridge.call(@bridge.get(bindings, "fs"), "writeFileSync", [
      v_config_path,
      @bridge.value(
        "" +
        @bridge.text(
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("protocol_version", @bridge.value(1)),
              ("instance_id", v_instance_id),
              ("auth_token", v_auth_token),
              ("workspace_id", @bridge.value("moondesk-browser-smoke")),
              ("workspace_root", v_workspace_root),
            ]),
            @bridge.null_value,
            @bridge.value(2),
          ]),
        ) +
        "\n",
      ),
      @bridge.object([("mode", @bridge.value(384))]),
    ])
    |> ignore
    @bridge.call(@bridge.get(bindings, "fs"), "writeFileSync", [
      v_headers_path,
      @bridge.call(
        @bridge.list([
          @bridge.value(
            "X-MoonClaw-Execution-Token: " + @bridge.text(v_auth_token) + "",
          ),
          @bridge.value(
            "X-MoonClaw-Instance-ID: " + @bridge.text(v_instance_id) + "",
          ),
          @bridge.value(""),
        ]),
        "join",
        [@bridge.value("\n")],
      ),
      @bridge.object([("mode", @bridge.value(384))]),
    ])
    |> ignore
  } else if @bridge.truth(
      @bridge.value(@bridge.equal(v_op, @bridge.value("ready"))),
    ) {
    let v_path : @bridge.V = @bridge.get(v_args, @bridge.text(@bridge.value(0)))
    match
      @bridge.attempt(() => {
        let v_info : @bridge.V = @bridge.call(@bridge.global("JSON"), "parse", [
          @bridge.call(@bridge.get(bindings, "fs"), "readFileSync", [
            v_path,
            @bridge.value("utf8"),
          ]),
        ])
        @bridge.call(@bridge.global("process"), "exit", [
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_info, "port"),
                    @bridge.value(0),
                    ">",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_info, "pid"),
                      @bridge.value(0),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            @bridge.value(0)
          } else {
            @bridge.value(1)
          },
        ])
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) =>
        @bridge.call(@bridge.global("process"), "exit", [@bridge.value(1)])
        |> ignore
    }
  } else if @bridge.truth(
      @bridge.value(@bridge.equal(v_op, @bridge.value("port"))),
    ) {
    @bridge.call(@bridge.global("console"), "log", [
      @bridge.get(
        @bridge.call(@bridge.global("JSON"), "parse", [
          @bridge.call(@bridge.get(bindings, "fs"), "readFileSync", [
            @bridge.get(v_args, @bridge.text(@bridge.value(0))),
            @bridge.value("utf8"),
          ]),
        ]),
        "port",
      ),
    ])
    |> ignore
  } else if @bridge.truth(
      @bridge.value(@bridge.equal(v_op, @bridge.value("keyboard"))),
    ) {
    let v_cases : Ref[@bridge.V] = Ref(@bridge.missing)
    let group_1015 : @bridge.V = v_args
    let v_one_path : @bridge.V = @bridge.get(group_1015, "0")
    let v_many_path : @bridge.V = @bridge.get(group_1015, "1")
    let v_output_path : @bridge.V = @bridge.get(group_1015, "2")
    let v_one : @bridge.V = @bridge.call(@bridge.global("JSON"), "parse", [
      @bridge.call(@bridge.get(bindings, "fs"), "readFileSync", [
        v_one_path,
        @bridge.value("utf8"),
      ]),
    ])
    let v_many : @bridge.V = @bridge.call(@bridge.global("JSON"), "parse", [
      @bridge.call(@bridge.get(bindings, "fs"), "readFileSync", [
        v_many_path,
        @bridge.value("utf8"),
      ]),
    ])
    v_cases.val = @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.get(v_one, "cases"),
        ]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.get(v_many, "cases"),
        ]),
      ]),
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_one, "cardinality"),
              @bridge.value("one"),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_many, "cardinality"),
                @bridge.value("many"),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("keyboard proof cardinalities do not agree"),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_one, "caseCount"), @bridge.value(4)),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_many, "caseCount"),
                  @bridge.value(4),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_cases.val, "length"),
                @bridge.value(8),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "keyboard proof requires four one-book and four many-book cases: " +
            @bridge.text(@bridge.get(v_cases.val, "length")) +
            "",
          ),
        ]),
      )
    }
    let v_expected : @bridge.V = @bridge.construct(@bridge.global("Set"), [
      @bridge.list([
        @bridge.value("one:1440x900"),
        @bridge.value("one:1024x768"),
        @bridge.value("one:390x844"),
        @bridge.value("one:320x700"),
        @bridge.value("many:1440x900"),
        @bridge.value("many:1024x768"),
        @bridge.value("many:390x844"),
        @bridge.value("many:320x700"),
      ]),
    ])
    for item_1687 in @bridge.entries(v_cases.val) {
      let v_item : @bridge.V = item_1687
      @bridge.call(v_expected, "delete", [
        @bridge.value(
          "" +
          @bridge.text(@bridge.get(v_item, "cardinality")) +
          ":" +
          @bridge.text(@bridge.get(@bridge.get(v_item, "viewport"), "width")) +
          "x" +
          @bridge.text(@bridge.get(@bridge.get(v_item, "viewport"), "height")) +
          "",
        ),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_expected, "size"), @bridge.value(0)),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "keyboard proof is missing cases: " +
            @bridge.text(
              @bridge.call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_expected]),
                  ]),
                ),
                "join",
                [@bridge.value(", ")],
              ),
            ) +
            "",
          ),
        ]),
      )
    }
    @bridge.call(@bridge.get(bindings, "fs"), "writeFileSync", [
      v_output_path,
      @bridge.value(
        "" +
        @bridge.text(
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              (
                "kind",
                @bridge.value("moondesk-workspace-keyboard-matrix-proof.v1"),
              ),
              ("caseCount", @bridge.get(v_cases.val, "length")),
              (
                "cardinalities",
                @bridge.list([@bridge.value("one"), @bridge.value("many")]),
              ),
              (
                "viewports",
                @bridge.list([
                  @bridge.object([
                    ("width", @bridge.value(1440)),
                    ("height", @bridge.value(900)),
                  ]),
                  @bridge.object([
                    ("width", @bridge.value(1024)),
                    ("height", @bridge.value(768)),
                  ]),
                  @bridge.object([
                    ("width", @bridge.value(390)),
                    ("height", @bridge.value(844)),
                  ]),
                  @bridge.object([
                    ("width", @bridge.value(320)),
                    ("height", @bridge.value(700)),
                  ]),
                ]),
              ),
              ("cases", v_cases.val),
            ]),
            @bridge.null_value,
            @bridge.value(2),
          ]),
        ) +
        "\n",
      ),
    ])
    |> ignore
  } else {
    return @bridge.throw_error(
      @bridge.invoke(@bridge.global("Error"), [
        @bridge.value("Unknown fixture action"),
      ]),
    )
  }
  @bridge.object([])
}
