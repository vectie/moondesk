///|
/// scripts/validate_mooncode_backend_route_ownership.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_assert : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_read : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_collect_unique : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_assert_same_set : Ref[@bridge.V] = Ref(@bridge.missing)
  v_assert.val = @bridge.value((v_condition : @bridge.V, v_message : @bridge.V) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_condition))) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [v_message]),
      )
    }
    @bridge.missing
  })
  v_read.val = @bridge.value((v_file : @bridge.V) => {
    return @bridge.call(@bridge.get(bindings, "fs"), "readFileSync", [
      v_file,
      @bridge.value("utf8"),
    ])
  })
  v_collect_unique.val = @bridge.value((
    v_label : @bridge.V,
    v_text : @bridge.V,
    v_regex : @bridge.V,
  ) => {
    let v_values : @bridge.V = @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_text, "matchAll", [v_regex]),
          ]),
        ]),
      ),
      "map",
      [
        @bridge.value((v_match : @bridge.V) => {
          @bridge.get(v_match, @bridge.text(@bridge.value(1)))
        }),
      ],
    )
    let v_unique : @bridge.V = @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.construct(@bridge.global("Set"), [v_values]),
          ]),
        ]),
      ),
      "sort",
      [],
    )
    let v_duplicates : @bridge.V = @bridge.call(v_values, "filter", [
      @bridge.value((v_value : @bridge.V, v_index : @bridge.V) => {
        @bridge.value(
          !@bridge.equal(@bridge.call(v_values, "indexOf", [v_value]), v_index),
        )
      }),
    ])
    @bridge.invoke(v_assert.val, [
      @bridge.value(
        @bridge.compare(@bridge.get(v_unique, "length"), @bridge.value(0), ">"),
      ),
      @bridge.value(
        "" +
        @bridge.text(v_label) +
        " must expose its contract-backed route helpers",
      ),
    ])
    |> ignore
    @bridge.invoke(v_assert.val, [
      @bridge.value(
        @bridge.equal(@bridge.get(v_duplicates, "length"), @bridge.value(0)),
      ),
      @bridge.value(
        "" +
        @bridge.text(v_label) +
        " has duplicate route helpers: " +
        @bridge.text(@bridge.call(v_duplicates, "join", [@bridge.value(", ")])) +
        "",
      ),
    ])
    |> ignore
    return v_unique
  })
  v_assert_same_set.val = @bridge.value((
    v_left_label : @bridge.V,
    v_left : @bridge.V,
    v_right_label : @bridge.V,
    v_right : @bridge.V,
  ) => {
    let v_missing : @bridge.V = @bridge.call(v_left, "filter", [
      @bridge.value((v_value : @bridge.V) => {
        @bridge.value(
          !@bridge.truth(@bridge.call(v_right, "includes", [v_value])),
        )
      }),
    ])
    let v_extra : @bridge.V = @bridge.call(v_right, "filter", [
      @bridge.value((v_value : @bridge.V) => {
        @bridge.value(
          !@bridge.truth(@bridge.call(v_left, "includes", [v_value])),
        )
      }),
    ])
    @bridge.invoke(v_assert.val, [
      @bridge.and_then(
        @bridge.value(
          @bridge.equal(@bridge.get(v_missing, "length"), @bridge.value(0)),
        ),
        () => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_extra, "length"), @bridge.value(0)),
          )
        },
      ),
      @bridge.call(
        @bridge.call(
          @bridge.list([
            @bridge.value(
              "" +
              @bridge.text(v_left_label) +
              " and " +
              @bridge.text(v_right_label) +
              " route helpers differ",
            ),
            if @bridge.truth(@bridge.get(v_missing, "length")) {
              @bridge.value(
                "missing from " +
                @bridge.text(v_right_label) +
                ": " +
                @bridge.text(
                  @bridge.call(v_missing, "join", [@bridge.value(", ")]),
                ) +
                "",
              )
            } else {
              @bridge.value("")
            },
            if @bridge.truth(@bridge.get(v_extra, "length")) {
              @bridge.value(
                "extra in " +
                @bridge.text(v_right_label) +
                ": " +
                @bridge.text(
                  @bridge.call(v_extra, "join", [@bridge.value(", ")]),
                ) +
                "",
              )
            } else {
              @bridge.value("")
            },
          ]),
          "filter",
          [@bridge.global("Boolean")],
        ),
        "join",
        [@bridge.value("\n")],
      ),
    ])
    |> ignore
    @bridge.missing
  })
  let v_repo_root : @bridge.V = @bridge.call(
    @bridge.get(bindings, "path"),
    "resolve",
    [
      @bridge.call(@bridge.get(bindings, "path"), "dirname", [
        @bridge.invoke(@bridge.get(bindings, "fileURLToPath"), [
          @bridge.get(@bridge.get(bindings, "meta"), "url"),
        ]),
      ]),
      @bridge.value(".."),
    ],
  )
  let v_route_contracts_path : @bridge.V = @bridge.call(
    @bridge.get(bindings, "path"),
    "join",
    [v_repo_root, @bridge.value("internal/mooncode/adapter_protocol.mbt")],
  )
  let v_router_path : @bridge.V = @bridge.call(
    @bridge.get(bindings, "path"),
    "join",
    [v_repo_root, @bridge.value("internal/moonwiki/api_mooncode_router.mbt")],
  )
  let v_backend_route_test_path : @bridge.V = @bridge.call(
    @bridge.get(bindings, "path"),
    "join",
    [
      v_repo_root,
      @bridge.value(
        "internal/moonwiki/mooncode_backend_route_contract_wbtest.mbt",
      ),
    ],
  )
  let v_route_contracts : @bridge.V = @bridge.invoke(v_read.val, [
    v_route_contracts_path,
  ])
  let v_router : @bridge.V = @bridge.invoke(v_read.val, [v_router_path])
  let v_backend_route_test : @bridge.V = @bridge.invoke(v_read.val, [
    v_backend_route_test_path,
  ])
  let v_contract_helpers : @bridge.V = @bridge.invoke(v_collect_unique.val, [
    @bridge.value("desktop_projection_route_contracts"),
    v_route_contracts,
    @bridge.construct(@bridge.global("RegExp"), [
      @bridge.value(
        "desktop_route_contract\\(\\s*(desktop_[A-Za-z0-9_]+_endpoint)\\(\\)",
      ),
      @bridge.value("g"),
    ]),
  ])
  let v_router_helpers : @bridge.V = @bridge.invoke(v_collect_unique.val, [
    @bridge.value("api_mooncode_router"),
    v_router,
    @bridge.construct(@bridge.global("RegExp"), [
      @bridge.value(
        "let\\s+endpoint\\s*=\\s*@mooncode\\.(desktop_[A-Za-z0-9_]+_endpoint)\\(\\)",
      ),
      @bridge.value("g"),
    ]),
  ])
  @bridge.invoke(v_assert_same_set.val, [
    @bridge.value("desktop_projection_route_contracts"),
    v_contract_helpers,
    @bridge.value("api_mooncode_router"),
    v_router_helpers,
  ])
  |> ignore
  @bridge.invoke(v_assert.val, [
    @bridge.and_then(
      @bridge.value(
        !@bridge.truth(
          @bridge.call(v_backend_route_test, "includes", [
            @bridge.value("mooncode_backend_router_route_contracts"),
          ]),
        ),
      ),
      () => {
        @bridge.value(
          !@bridge.truth(
            @bridge.call(v_backend_route_test, "includes", [
              @bridge.value("mooncode_backend_route_contract("),
            ]),
          ),
        )
      },
    ),
    @bridge.value(
      "MoonCode backend route contract test must not reintroduce a static route mirror",
    ),
  ])
  |> ignore
  @bridge.invoke(v_assert.val, [
    @bridge.value(
      !@bridge.truth(
        @bridge.call(v_router, "includes", [@bridge.value("\"/api/mooncode")]),
      ),
    ),
    @bridge.value(
      "MoonCode router must route by segments and endpoint helpers, not raw /api/mooncode strings",
    ),
  ])
  |> ignore
  @bridge.call(@bridge.global("console"), "log", [
    @bridge.call(@bridge.global("JSON"), "stringify", [
      @bridge.object([
        ("ok", @bridge.value(true)),
        ("contract_route_count", @bridge.get(v_contract_helpers, "length")),
        ("router_route_count", @bridge.get(v_router_helpers, "length")),
      ]),
      @bridge.null_value,
      @bridge.value(2),
    ]),
  ])
  |> ignore
  @bridge.object([])
}
