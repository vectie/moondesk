///|
/// scripts/validate_phase9_evidence.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_validator : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_thresholds : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_start : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_validate : Ref[@bridge.V] = Ref(@bridge.missing)
    v_fixture.val = @bridge.value(() => {
      return @bridge.object([
        ("kind", @bridge.value("moondesk-soak-evidence.v1")),
        (
          "release_identity_sha256",
          @bridge.call(@bridge.value("a"), "repeat", [@bridge.value(64)]),
        ),
        (
          "started_at",
          @bridge.call(
            @bridge.construct(@bridge.global("Date"), [v_start.val]),
            "toISOString",
            [],
          ),
        ),
        (
          "completed_at",
          @bridge.call(
            @bridge.construct(@bridge.global("Date"), [
              @bridge.add(
                v_start.val,
                @bridge.value(
                  @bridge.number(@bridge.value(24)) *
                  @bridge.number(@bridge.value(3600000)),
                ),
              ),
            ]),
            "toISOString",
            [],
          ),
        ),
        ("operator", @bridge.value("fixture operator")),
        ("thresholds", v_thresholds.val),
        (
          "results",
          @bridge.call(@bridge.global("Object"), "fromEntries", [
            @bridge.call(
              @bridge.get(v_thresholds.val, "required_scenarios"),
              "map",
              [
                @bridge.value((v_name : @bridge.V) => {
                  @bridge.list([
                    v_name,
                    @bridge.object([
                      ("status", @bridge.value("passed")),
                      ("owner", @bridge.value("fixture operator")),
                      ("target_date", @bridge.value("2026-08-02")),
                      (
                        "evidence",
                        @bridge.list([@bridge.value("fixture receipt")]),
                      ),
                    ]),
                  ])
                }),
              ],
            ),
          ]),
        ),
        (
          "samples",
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.object([("length", @bridge.value(289))]),
            @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
              @bridge.object([
                (
                  "at",
                  @bridge.call(
                    @bridge.construct(@bridge.global("Date"), [
                      @bridge.add(
                        v_start.val,
                        @bridge.value(
                          @bridge.number(v_index) *
                          @bridge.number(@bridge.value(300000)),
                        ),
                      ),
                    ]),
                    "toISOString",
                    [],
                  ),
                ),
                ("rss_mib", @bridge.value(100)),
                ("file_descriptors", @bridge.value(100)),
              ])
            }),
          ]),
        ),
        ("unexpected_process_exits", @bridge.value(0)),
        ("failed_lifecycle_scenarios", @bridge.value(0)),
      ])
    })
    v_validate.val = @bridge.value((v_value : @bridge.V) => {
      @bridge.promise(() => {
        let v_directory : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "mkdtemp"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              @bridge.checked_call(@bridge.get(bindings, "os"), "tmpdir", []),
              @bridge.value("moondesk-soak-evidence-"),
            ]),
          ]),
        )
        {
          let outcome = @bridge.attempt_async(() => {
            let v_file : @bridge.V = @bridge.checked_call(
              @bridge.get(bindings, "path"),
              "join",
              [v_directory, @bridge.value("evidence.json")],
            )
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
                v_file,
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  v_value,
                ]),
              ]),
            )
            |> ignore
            return Some(
              @bridge.checked_invoke(@bridge.get(bindings, "spawnSync"), [
                @bridge.get(@bridge.global("process"), "execPath"),
                @bridge.list([v_validator.val, v_file]),
                @bridge.object([("encoding", @bridge.value("utf8"))]),
              ]),
            )
          })
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "rm"), [
              v_directory,
              @bridge.object([
                ("recursive", @bridge.value(true)),
                ("force", @bridge.value(true)),
              ]),
            ]),
          )
          |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    })
    let v_script_dir : @bridge.V = @bridge.checked_call(
      @bridge.get(bindings, "path"),
      "dirname",
      [
        @bridge.checked_invoke(@bridge.get(bindings, "fileURLToPath"), [
          @bridge.get(@bridge.get(bindings, "meta"), "url"),
        ]),
      ],
    )
    v_validator.val = @bridge.checked_call(
      @bridge.get(bindings, "path"),
      "join",
      [v_script_dir, @bridge.value("validate_phase9_evidence.mjs")],
    )
    v_thresholds.val = @bridge.checked_call(@bridge.global("JSON"), "parse", [
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
          @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
            v_script_dir,
            @bridge.value("../config/phase9-soak-thresholds.json"),
          ]),
          @bridge.value("utf8"),
        ]),
      ),
    ])
    v_start.val = @bridge.checked_call(@bridge.global("Date"), "parse", [
      @bridge.value("2026-08-01T00:00:00Z"),
    ])
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value("accepts a complete fixture meeting the frozen soak policy"),
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_result : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_validate.val, [
              @bridge.checked_invoke(v_fixture.val, []),
            ]),
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_result, "status"),
            @bridge.value(0),
            @bridge.get(v_result, "stderr"),
          ])
          |> ignore
          @bridge.missing
        })
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "rejects short, sparse, incomplete, and over-threshold soak claims",
      ),
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_cases : @bridge.V = @bridge.list([
            @bridge.list([
              @bridge.value("short duration"),
              @bridge.value((v_value : @bridge.V) => {
                @bridge.put(
                  v_value,
                  "completed_at",
                  @bridge.call(
                    @bridge.construct(@bridge.global("Date"), [
                      @bridge.add(v_start.val, @bridge.value(3600000)),
                    ]),
                    "toISOString",
                    [],
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ]),
            @bridge.list([
              @bridge.value("missing samples"),
              @bridge.value((v_value : @bridge.V) => {
                @bridge.put(v_value, "samples", @bridge.list([])) |> ignore
                @bridge.missing
              }),
            ]),
            @bridge.list([
              @bridge.value("missing scenario"),
              @bridge.value((v_value : @bridge.V) => {
                @bridge.remove(
                  @bridge.get(v_value, "results"),
                  @bridge.text(
                    @bridge.get(
                      @bridge.get(v_thresholds.val, "required_scenarios"),
                      @bridge.text(@bridge.value(0)),
                    ),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ]),
            @bridge.list([
              @bridge.value("resource growth"),
              @bridge.value((v_value : @bridge.V) => {
                @bridge.put(
                  @bridge.call(@bridge.get(v_value, "samples"), "at", [
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                  ]),
                  "rss_mib",
                  @bridge.value(500),
                )
                |> ignore
                @bridge.missing
              }),
            ]),
            @bridge.list([
              @bridge.value("unexpected exit"),
              @bridge.value((v_value : @bridge.V) => {
                @bridge.put(
                  v_value,
                  "unexpected_process_exits",
                  @bridge.value(1),
                )
                |> ignore
                @bridge.missing
              }),
            ]),
            @bridge.list([
              @bridge.value("threshold drift"),
              @bridge.value((v_value : @bridge.V) => {
                @bridge.put(
                  v_value,
                  "thresholds",
                  {
                    let object_2451 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_2451,
                      v_thresholds.val,
                    ])
                    |> ignore
                    @bridge.put(object_2451, "duration_hours", @bridge.value(1))
                    |> ignore
                    object_2451
                  },
                )
                |> ignore
                @bridge.missing
              }),
            ]),
          ])
          for item_2500 in @bridge.entries(v_cases) {
            let group_2511 : @bridge.V = item_2500
            let v_name : @bridge.V = @bridge.get(group_2511, "0")
            let v_change : @bridge.V = @bridge.get(group_2511, "1")
            let v_value : @bridge.V = @bridge.checked_invoke(v_fixture.val, [])
            @bridge.checked_invoke(v_change, [v_value]) |> ignore
            let v_result : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_validate.val, [v_value]),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_result, "status"),
              @bridge.value(65),
              @bridge.value(
                "" +
                @bridge.text(v_name) +
                ": " +
                @bridge.text(@bridge.get(v_result, "stdout")) +
                "" +
                @bridge.text(@bridge.get(v_result, "stderr")) +
                "",
              ),
            ])
            |> ignore
          }
          @bridge.missing
        })
      }),
    ])
    |> ignore
    @bridge.object([])
  })
}
