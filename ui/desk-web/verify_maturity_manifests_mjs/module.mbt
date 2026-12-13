///|
/// scripts/verify_maturity_manifests.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_maturity_stages : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_availability_stages : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_evidence_stages : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_require_value : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rank : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_validate_capability_manifest : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_validate_integration_manifest : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_json : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_verify_repository_manifests : Ref[@bridge.V] = Ref(@bridge.missing)
  v_require_value.val = @bridge.value((
    v_condition : @bridge.V,
    v_message : @bridge.V,
    v_errors : @bridge.V,
  ) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_condition))) {
      @bridge.call(v_errors, "push", [v_message]) |> ignore
    }
    @bridge.missing
  })
  v_rank.val = @bridge.value((v_stage : @bridge.V) => {
    return @bridge.call(v_maturity_stages.val, "indexOf", [v_stage])
  })
  v_validate_capability_manifest.val = @bridge.value((v_manifest : @bridge.V) => {
    let v_errors : @bridge.V = @bridge.list([])
    @bridge.invoke(v_require_value.val, [
      @bridge.value(
        @bridge.equal(
          @bridge.get(v_manifest, "contract"),
          @bridge.value("moonsuite-capability-maturity.v1"),
        ),
      ),
      @bridge.value(
        "capability manifest contract must be moonsuite-capability-maturity.v1",
      ),
      v_errors,
    ])
    |> ignore
    @bridge.invoke(v_require_value.val, [
      @bridge.value(
        @bridge.equal(
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.get(v_manifest, "stages"),
          ]),
          @bridge.call(@bridge.global("JSON"), "stringify", [
            v_maturity_stages.val,
          ]),
        ),
      ),
      @bridge.value(
        "capability stages must use the canonical ordered maturity ladder",
      ),
      v_errors,
    ])
    |> ignore
    @bridge.invoke(v_require_value.val, [
      @bridge.and_then(
        @bridge.call(@bridge.global("Array"), "isArray", [
          @bridge.get(v_manifest, "capabilities"),
        ]),
        () => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_manifest, "capabilities"), "length"),
              @bridge.value(0),
              ">",
            ),
          )
        },
      ),
      @bridge.value("capability manifest must contain capabilities"),
      v_errors,
    ])
    |> ignore
    let v_ids : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    for
      item_1366 in @bridge.entries(
        @bridge.or_else(@bridge.get(v_manifest, "capabilities"), () => {
          @bridge.list([])
        }),
      ) {
      let v_capability : @bridge.V = item_1366
      let v_prefix : @bridge.V = @bridge.value(
        "capability " +
        @bridge.text(
          @bridge.or_else(@bridge.get(v_capability, "id"), () => {
            @bridge.value("<missing>")
          }),
        ) +
        "",
      )
      @bridge.invoke(v_require_value.val, [
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.value(@bridge.kind(@bridge.get(v_capability, "id"))),
              @bridge.value("string"),
            ),
          ),
          () => {
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^[a-z0-9]+(?:-[a-z0-9]+)*$"),
                @bridge.value(""),
              ]),
              "test",
              [@bridge.get(v_capability, "id")],
            )
          },
        ),
        @bridge.value(
          "" + @bridge.text(v_prefix) + " must have a kebab-case id",
        ),
        v_errors,
      ])
      |> ignore
      @bridge.invoke(v_require_value.val, [
        @bridge.value(
          !@bridge.truth(
            @bridge.call(v_ids, "has", [@bridge.get(v_capability, "id")]),
          ),
        ),
        @bridge.value("" + @bridge.text(v_prefix) + " is duplicated"),
        v_errors,
      ])
      |> ignore
      @bridge.call(v_ids, "add", [@bridge.get(v_capability, "id")]) |> ignore
      @bridge.invoke(v_require_value.val, [
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.value(@bridge.kind(@bridge.get(v_capability, "owner"))),
              @bridge.value("string"),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_capability, "owner"), "length"),
                @bridge.value(0),
                ">",
              ),
            )
          },
        ),
        @bridge.value("" + @bridge.text(v_prefix) + " must name an owner"),
        v_errors,
      ])
      |> ignore
      @bridge.invoke(v_require_value.val, [
        @bridge.value(
          @bridge.compare(
            @bridge.invoke(v_rank.val, [@bridge.get(v_capability, "stage")]),
            @bridge.value(0),
            ">=",
          ),
        ),
        @bridge.value("" + @bridge.text(v_prefix) + " has an unknown stage"),
        v_errors,
      ])
      |> ignore
      @bridge.invoke(v_require_value.val, [
        @bridge.call(@bridge.global("Object"), "hasOwn", [
          v_availability_stages.val,
          @bridge.get(v_capability, "availability"),
        ]),
        @bridge.value(
          "" + @bridge.text(v_prefix) + " has an unknown availability",
        ),
        v_errors,
      ])
      |> ignore
      @bridge.invoke(v_require_value.val, [
        @bridge.call(@bridge.global("Array"), "isArray", [
          @bridge.get(v_capability, "evidence"),
        ]),
        @bridge.value(
          "" + @bridge.text(v_prefix) + " evidence must be an array",
        ),
        v_errors,
      ])
      |> ignore
      @bridge.invoke(v_require_value.val, [
        @bridge.call(@bridge.global("Array"), "isArray", [
          @bridge.get(v_capability, "blockers"),
        ]),
        @bridge.value(
          "" + @bridge.text(v_prefix) + " blockers must be an array",
        ),
        v_errors,
      ])
      |> ignore
      let v_minimum_stage : @bridge.V = @bridge.get(
        v_availability_stages.val,
        @bridge.text(@bridge.get(v_capability, "availability")),
      )
      if @bridge.truth(v_minimum_stage) {
        @bridge.invoke(v_require_value.val, [
          @bridge.value(
            @bridge.compare(
              @bridge.invoke(v_rank.val, [@bridge.get(v_capability, "stage")]),
              @bridge.invoke(v_rank.val, [v_minimum_stage]),
              ">=",
            ),
          ),
          @bridge.value(
            "" +
            @bridge.text(v_prefix) +
            " cannot be " +
            @bridge.text(@bridge.get(v_capability, "availability")) +
            " at stage " +
            @bridge.text(@bridge.get(v_capability, "stage")) +
            "",
          ),
          v_errors,
        ])
        |> ignore
      }
      let v_evidence_kinds : @bridge.V = @bridge.construct(
        @bridge.global("Set"),
        [
          @bridge.call(
            @bridge.or_else(@bridge.get(v_capability, "evidence"), () => {
              @bridge.list([])
            }),
            "map",
            [
              @bridge.value((v_entry : @bridge.V) => {
                @bridge.get(v_entry, "kind")
              }),
            ],
          ),
        ],
      )
      for
        item_2782 in @bridge.entries(
          @bridge.call(@bridge.global("Object"), "entries", [
            v_evidence_stages.val,
          ]),
        ) {
        let group_2793 : @bridge.V = item_2782
        let v_stage : @bridge.V = @bridge.get(group_2793, "0")
        let v_evidence_kind : @bridge.V = @bridge.get(group_2793, "1")
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.invoke(v_rank.val, [@bridge.get(v_capability, "stage")]),
                @bridge.invoke(v_rank.val, [v_stage]),
                ">=",
              ),
            ),
          ) {
          @bridge.invoke(v_require_value.val, [
            @bridge.call(v_evidence_kinds, "has", [v_evidence_kind]),
            @bridge.value(
              "" +
              @bridge.text(v_prefix) +
              " at stage " +
              @bridge.text(@bridge.get(v_capability, "stage")) +
              " requires " +
              @bridge.text(v_evidence_kind) +
              " evidence",
            ),
            v_errors,
          ])
          |> ignore
        }
      }
      for
        item_3102 in @bridge.entries(
          @bridge.or_else(@bridge.get(v_capability, "evidence"), () => {
            @bridge.list([])
          }),
        ) {
        let v_entry : @bridge.V = item_3102
        @bridge.invoke(v_require_value.val, [
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.value(@bridge.kind(@bridge.get(v_entry, "command"))),
                @bridge.value("string"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_entry, "command"), "length"),
                  @bridge.value(0),
                  ">",
                ),
              )
            },
          ),
          @bridge.value(
            "" + @bridge.text(v_prefix) + " contains evidence without a command",
          ),
          v_errors,
        ])
        |> ignore
      }
    }
    return v_errors
  })
  v_validate_integration_manifest.val = @bridge.value((
    v_manifest : @bridge.V,
    v_workflow_text : @bridge.V,
  ) => {
    let v_errors : @bridge.V = @bridge.list([])
    @bridge.invoke(v_require_value.val, [
      @bridge.value(
        @bridge.equal(
          @bridge.get(v_manifest, "contract"),
          @bridge.value("moonsuite-integration.v1"),
        ),
      ),
      @bridge.value(
        "integration manifest contract must be moonsuite-integration.v1",
      ),
      v_errors,
    ])
    |> ignore
    @bridge.invoke(v_require_value.val, [
      @bridge.value(
        @bridge.equal(
          @bridge.get(v_manifest, "release_ref_policy"),
          @bridge.value("full-commit-sha"),
        ),
      ),
      @bridge.value("release integration refs must require full commit SHAs"),
      v_errors,
    ])
    |> ignore
    @bridge.invoke(v_require_value.val, [
      @bridge.and_then(
        @bridge.call(@bridge.global("Array"), "isArray", [
          @bridge.get(v_manifest, "repositories"),
        ]),
        () => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_manifest, "repositories"), "length"),
              @bridge.value(0),
              ">",
            ),
          )
        },
      ),
      @bridge.value("integration manifest must contain repositories"),
      v_errors,
    ])
    |> ignore
    let v_ids : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    let v_roots : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    let v_paths : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    for
      item_4004 in @bridge.entries(
        @bridge.or_else(@bridge.get(v_manifest, "repositories"), () => {
          @bridge.list([])
        }),
      ) {
      let v_repository : @bridge.V = item_4004
      let v_prefix : @bridge.V = @bridge.value(
        "integration repository " +
        @bridge.text(
          @bridge.or_else(@bridge.get(v_repository, "id"), () => {
            @bridge.value("<missing>")
          }),
        ) +
        "",
      )
      @bridge.invoke(v_require_value.val, [
        @bridge.value(
          !@bridge.truth(
            @bridge.call(v_ids, "has", [@bridge.get(v_repository, "id")]),
          ),
        ),
        @bridge.value("" + @bridge.text(v_prefix) + " is duplicated"),
        v_errors,
      ])
      |> ignore
      @bridge.invoke(v_require_value.val, [
        @bridge.value(
          !@bridge.truth(
            @bridge.call(v_roots, "has", [@bridge.get(v_repository, "root_env")]),
          ),
        ),
        @bridge.value("" + @bridge.text(v_prefix) + " reuses a root variable"),
        v_errors,
      ])
      |> ignore
      @bridge.invoke(v_require_value.val, [
        @bridge.value(
          !@bridge.truth(
            @bridge.call(v_paths, "has", [
              @bridge.get(v_repository, "checkout_path"),
            ]),
          ),
        ),
        @bridge.value("" + @bridge.text(v_prefix) + " reuses a checkout path"),
        v_errors,
      ])
      |> ignore
      @bridge.call(v_ids, "add", [@bridge.get(v_repository, "id")]) |> ignore
      @bridge.call(v_roots, "add", [@bridge.get(v_repository, "root_env")])
      |> ignore
      @bridge.call(v_paths, "add", [@bridge.get(v_repository, "checkout_path")])
      |> ignore
      for
        item_4527 in @bridge.entries(
          @bridge.list([
            @bridge.value("repository"),
            @bridge.value("ref"),
            @bridge.value("checkout_path"),
            @bridge.value("root_env"),
            @bridge.value("module"),
          ]),
        ) {
        let v_key : @bridge.V = item_4527
        @bridge.invoke(v_require_value.val, [
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.value(
                  @bridge.kind(@bridge.get(v_repository, @bridge.text(v_key))),
                ),
                @bridge.value("string"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(
                    @bridge.get(v_repository, @bridge.text(v_key)),
                    "length",
                  ),
                  @bridge.value(0),
                  ">",
                ),
              )
            },
          ),
          @bridge.value(
            "" +
            @bridge.text(v_prefix) +
            " must define " +
            @bridge.text(v_key) +
            "",
          ),
          v_errors,
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(!@bridge.equal(v_workflow_text, @bridge.missing)),
        ) {
        @bridge.invoke(v_require_value.val, [
          @bridge.call(v_workflow_text, "includes", [
            @bridge.value(
              "repository: " +
              @bridge.text(@bridge.get(v_repository, "repository")) +
              "",
            ),
          ]),
          @bridge.value(
            "" + @bridge.text(v_prefix) + " is missing from CI checkout steps",
          ),
          v_errors,
        ])
        |> ignore
        @bridge.invoke(v_require_value.val, [
          @bridge.call(v_workflow_text, "includes", [
            @bridge.value(
              "ref: " + @bridge.text(@bridge.get(v_repository, "ref")) + "",
            ),
          ]),
          @bridge.value(
            "" + @bridge.text(v_prefix) + " CI ref differs from the manifest",
          ),
          v_errors,
        ])
        |> ignore
        @bridge.invoke(v_require_value.val, [
          @bridge.call(v_workflow_text, "includes", [
            @bridge.value(
              "path: " +
              @bridge.text(@bridge.get(v_repository, "checkout_path")) +
              "",
            ),
          ]),
          @bridge.value(
            "" +
            @bridge.text(v_prefix) +
            " CI checkout path differs from the manifest",
          ),
          v_errors,
        ])
        |> ignore
        @bridge.invoke(v_require_value.val, [
          @bridge.call(v_workflow_text, "includes", [
            @bridge.value(
              "" + @bridge.text(@bridge.get(v_repository, "root_env")) + ":",
            ),
          ]),
          @bridge.value(
            "" +
            @bridge.text(v_prefix) +
            " root variable is not supplied to CI validation",
          ),
          v_errors,
        ])
        |> ignore
      }
    }
    for
      item_5502 in @bridge.entries(
        @bridge.list([
          @bridge.value("moonclaw"),
          @bridge.value("moonbook"),
          @bridge.value("moontown"),
        ]),
      ) {
      let v_required : @bridge.V = item_5502
      @bridge.invoke(v_require_value.val, [
        @bridge.call(v_ids, "has", [v_required]),
        @bridge.value(
          "integration manifest is missing " + @bridge.text(v_required) + "",
        ),
        v_errors,
      ])
      |> ignore
    }
    return v_errors
  })
  v_load_json.val = @bridge.value((v_filename : @bridge.V) => {
    return @bridge.call(@bridge.global("JSON"), "parse", [
      @bridge.call(@bridge.get(bindings, "fs"), "readFileSync", [
        v_filename,
        @bridge.value("utf8"),
      ]),
    ])
  })
  v_verify_repository_manifests.val = @bridge.value((
    v_repository_root : @bridge.V,
  ) => {
    let v_capability_path : @bridge.V = @bridge.call(
      @bridge.get(bindings, "path"),
      "join",
      [v_repository_root, @bridge.value("config/capability-maturity.json")],
    )
    let v_integration_path : @bridge.V = @bridge.call(
      @bridge.get(bindings, "path"),
      "join",
      [v_repository_root, @bridge.value("config/moonsuite-integration.json")],
    )
    let v_workflow_path : @bridge.V = @bridge.call(
      @bridge.get(bindings, "path"),
      "join",
      [v_repository_root, @bridge.value(".github/workflows/ci.yml")],
    )
    let v_errors : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.invoke(v_validate_capability_manifest.val, [
            @bridge.invoke(v_load_json.val, [v_capability_path]),
          ]),
        ]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.invoke(v_validate_integration_manifest.val, [
            @bridge.invoke(v_load_json.val, [v_integration_path]),
            @bridge.call(@bridge.get(bindings, "fs"), "readFileSync", [
              v_workflow_path,
              @bridge.value("utf8"),
            ]),
          ]),
        ]),
      ]),
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_errors, "length"),
            @bridge.value(0),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.call(
            @bridge.call(v_errors, "map", [
              @bridge.value((v_error : @bridge.V) => {
                @bridge.value("- " + @bridge.text(v_error) + "")
              }),
            ]),
            "join",
            [@bridge.value("\n")],
          ),
        ]),
      )
    }
    @bridge.missing
  })
  v_maturity_stages.val = @bridge.list([
    @bridge.value("declared"),
    @bridge.value("implemented"),
    @bridge.value("component_tested"),
    @bridge.value("integrated"),
    @bridge.value("journey_proved"),
    @bridge.value("packaged"),
    @bridge.value("release_qualified"),
  ])
  v_availability_stages.val = @bridge.object([
    ("hidden", @bridge.value("declared")),
    ("internal", @bridge.value("implemented")),
    ("preview", @bridge.value("packaged")),
    ("available", @bridge.value("release_qualified")),
  ])
  v_evidence_stages.val = @bridge.object([
    ("component_tested", @bridge.value("test")),
    ("integrated", @bridge.value("integration")),
    ("journey_proved", @bridge.value("journey")),
    ("packaged", @bridge.value("package")),
    ("release_qualified", @bridge.value("release")),
  ])
  let v_current_file : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "fileURLToPath"),
    [@bridge.get(@bridge.get(bindings, "meta"), "url")],
  )
  let v_invoked_file : @bridge.V = if @bridge.truth(
      @bridge.get(
        @bridge.get(@bridge.global("process"), "argv"),
        @bridge.text(@bridge.value(1)),
      ),
    ) {
    @bridge.call(@bridge.get(bindings, "path"), "resolve", [
      @bridge.get(
        @bridge.get(@bridge.global("process"), "argv"),
        @bridge.text(@bridge.value(1)),
      ),
    ])
  } else {
    @bridge.value("")
  }
  if @bridge.truth(
      @bridge.value(
        @bridge.equal(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "pathToFileURL"), [
              v_invoked_file,
            ]),
            "href",
          ),
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "pathToFileURL"), [
              v_current_file,
            ]),
            "href",
          ),
        ),
      ),
    ) {
    let v_repository_root : @bridge.V = @bridge.call(
      @bridge.get(bindings, "path"),
      "resolve",
      [
        @bridge.call(@bridge.get(bindings, "path"), "dirname", [v_current_file]),
        @bridge.value(".."),
      ],
    )
    @bridge.invoke(v_verify_repository_manifests.val, [v_repository_root])
    |> ignore
    @bridge.call(@bridge.global("console"), "log", [
      @bridge.value("MoonSuite maturity and integration manifests passed."),
    ])
    |> ignore
  }
  @bridge.object([
    ("maturityStages", v_maturity_stages.val),
    ("validateCapabilityManifest", v_validate_capability_manifest.val),
    ("validateIntegrationManifest", v_validate_integration_manifest.val),
    ("loadJson", v_load_json.val),
    ("verifyRepositoryManifests", v_verify_repository_manifests.val),
  ])
}
