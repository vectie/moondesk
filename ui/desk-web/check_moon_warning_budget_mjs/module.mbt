///|
/// scripts/check_moon_warning_budget.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_diagnostics : Ref[@bridge.V] = Ref(@bridge.missing)
  v_diagnostics.val = @bridge.value((v_output : @bridge.V) => {
    let v_rows : @bridge.V = @bridge.list([])
    for
      item_503 in @bridge.entries(
        @bridge.call(v_output, "split", [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("\\r?\\n"),
            @bridge.value(""),
          ]),
        ]),
      ) {
      let v_line : @bridge.V = item_503
      match
        @bridge.attempt(() => {
          let v_value : @bridge.V = @bridge.call(
            @bridge.global("JSON"),
            "parse",
            [v_line],
          )
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_value, "$message_type"),
                    @bridge.value("diagnostic"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_value, "level"),
                      @bridge.value("warning"),
                    ),
                  )
                },
              ),
            ) {
            @bridge.call(v_rows, "push", [v_value]) |> ignore
          }
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => ()
      }
    }
    return v_rows
  })
  let v_script_root : @bridge.V = @bridge.call(
    @bridge.get(bindings, "path"),
    "dirname",
    [
      @bridge.invoke(@bridge.get(bindings, "fileURLToPath"), [
        @bridge.get(@bridge.get(bindings, "meta"), "url"),
      ]),
    ],
  )
  let v_repo_root : @bridge.V = @bridge.call(
    @bridge.get(bindings, "path"),
    "dirname",
    [v_script_root],
  )
  let v_budget_path : @bridge.V = @bridge.call(
    @bridge.get(bindings, "path"),
    "join",
    [v_script_root, @bridge.value("moon-warning-budget.json")],
  )
  let v_budget : @bridge.V = @bridge.call(@bridge.global("JSON"), "parse", [
    @bridge.invoke(@bridge.get(bindings, "readFileSync"), [
      v_budget_path,
      @bridge.value("utf8"),
    ]),
  ])
  let v_moon : @bridge.V = @bridge.alternative(
    @bridge.get(@bridge.get(@bridge.global("process"), "env"), "MOON"),
    () => @bridge.value("moon"),
  )
  let mut v_failed : @bridge.V = @bridge.value(false)
  for
    item_813 in @bridge.entries(
      @bridge.call(@bridge.global("Object"), "entries", [
        @bridge.get(v_budget, "targets"),
      ]),
    ) {
    let group_824 : @bridge.V = item_813
    let v_name : @bridge.V = @bridge.get(group_824, "0")
    let v_expected : @bridge.V = @bridge.get(group_824, "1")
    let v_cwd : Ref[@bridge.V] = Ref(@bridge.missing)
    v_cwd.val = @bridge.call(@bridge.get(bindings, "path"), "resolve", [
      v_repo_root,
      @bridge.get(v_expected, "cwd"),
    ])
    let v_result : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "spawnSync"),
      [
        v_moon,
        @bridge.list([
          @bridge.value("check"),
          @bridge.value("--target"),
          @bridge.get(v_expected, "target"),
          @bridge.value("--warn-list"),
          @bridge.value("+unnecessary_annotation"),
          @bridge.value("--deny-warn"),
          @bridge.value("--output-json"),
          @bridge.value("--diagnostic-limit"),
          @bridge.value("2000"),
        ]),
        @bridge.object([("cwd", v_cwd.val), ("encoding", @bridge.value("utf8"))]),
      ],
    )
    if @bridge.truth(
        @bridge.alternative(@bridge.get(v_result, "error"), () => {
          @bridge.value(
            !@bridge.equal(@bridge.get(v_result, "status"), @bridge.value(0)),
          )
        }),
      ) {
      ({
        v_failed = @bridge.value(true)
        v_failed
      })
      |> ignore
      @bridge.call(@bridge.global("console"), "error", [
        @bridge.value("" + @bridge.text(v_name) + ": moon check failed"),
      ])
      |> ignore
      @bridge.call(@bridge.global("console"), "error", [
        @bridge.alternative(
          @bridge.alternative(
            @bridge.get(@bridge.get(v_result, "error"), "message"),
            () => @bridge.get(v_result, "stderr"),
          ),
          () => @bridge.get(v_result, "stdout"),
        ),
      ])
      |> ignore
      continue
    }
    let v_rows : @bridge.V = @bridge.invoke(v_diagnostics.val, [
      @bridge.value(
        "" +
        @bridge.text(@bridge.get(v_result, "stdout")) +
        "\n" +
        @bridge.text(@bridge.get(v_result, "stderr")) +
        "",
      ),
    ])
    let v_actual_codes : @bridge.V = @bridge.call(
      @bridge.global("Object"),
      "create",
      [@bridge.null_value],
    )
    for item_1474 in @bridge.entries(v_rows) {
      let v_row : @bridge.V = item_1474
      let v_code : @bridge.V = @bridge.invoke(@bridge.global("String"), [
        @bridge.get(v_row, "error_code"),
      ])
      @bridge.put(
        v_actual_codes,
        @bridge.text(v_code),
        @bridge.add(
          @bridge.alternative(
            @bridge.get(v_actual_codes, @bridge.text(v_code)),
            () => @bridge.value(0),
          ),
          @bridge.value(1),
        ),
      )
      |> ignore
    }
    let v_regressions : @bridge.V = @bridge.list([])
    for
      item_1624 in @bridge.entries(
        @bridge.call(@bridge.global("Object"), "entries", [v_actual_codes]),
      ) {
      let group_1635 : @bridge.V = item_1624
      let v_code : @bridge.V = @bridge.get(group_1635, "0")
      let v_count : @bridge.V = @bridge.get(group_1635, "1")
      let v_limit : @bridge.V = @bridge.or_else(
        @bridge.get(@bridge.get(v_expected, "codes"), @bridge.text(v_code)),
        () => @bridge.value(0),
      )
      if @bridge.truth(@bridge.value(@bridge.compare(v_count, v_limit, ">"))) {
        @bridge.call(v_regressions, "push", [
          @bridge.value(
            "warning " +
            @bridge.text(v_code) +
            ": " +
            @bridge.text(v_count) +
            " > " +
            @bridge.text(v_limit) +
            "",
          ),
        ])
        |> ignore
      }
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_rows, "length"),
            @bridge.get(v_expected, "total"),
            ">",
          ),
        ),
      ) {
      @bridge.call(v_regressions, "push", [
        @bridge.value(
          "total: " +
          @bridge.text(@bridge.get(v_rows, "length")) +
          " > " +
          @bridge.text(@bridge.get(v_expected, "total")) +
          "",
        ),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_regressions, "length"),
            @bridge.value(0),
            ">",
          ),
        ),
      ) {
      ({
        v_failed = @bridge.value(true)
        v_failed
      })
      |> ignore
      @bridge.call(@bridge.global("console"), "error", [
        @bridge.value(
          "" +
          @bridge.text(v_name) +
          ": warning budget regressed (" +
          @bridge.text(
            @bridge.call(v_regressions, "join", [@bridge.value(", ")]),
          ) +
          ")",
        ),
      ])
      |> ignore
    } else {
      let v_improvement : @bridge.V = @bridge.value(
        @bridge.number(@bridge.get(v_expected, "total")) -
        @bridge.number(@bridge.get(v_rows, "length")),
      )
      @bridge.call(@bridge.global("console"), "log", [
        @bridge.value(
          "" +
          @bridge.text(v_name) +
          ": " +
          @bridge.text(@bridge.get(v_rows, "length")) +
          "/" +
          @bridge.text(@bridge.get(v_expected, "total")) +
          " warnings" +
          @bridge.text(
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(v_improvement, @bridge.value(0), ">"),
                ),
              ) {
              @bridge.value(
                " (" + @bridge.text(v_improvement) + " below budget)",
              )
            } else {
              @bridge.value("")
            },
          ) +
          "",
        ),
      ])
      |> ignore
    }
  }
  if @bridge.truth(v_failed) {
    @bridge.call(@bridge.global("process"), "exit", [@bridge.value(1)])
    |> ignore
  }
  @bridge.object([])
}
