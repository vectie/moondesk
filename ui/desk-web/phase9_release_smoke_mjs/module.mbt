///|
/// scripts/phase9_release_smoke.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_channel : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_expected : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_repo : @bridge.V = @bridge.checked_call(
      @bridge.get(bindings, "path"),
      "resolve",
      [
        @bridge.checked_call(@bridge.get(bindings, "path"), "dirname", [
          @bridge.checked_invoke(@bridge.get(bindings, "fileURLToPath"), [
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
        ]),
        @bridge.value(".."),
      ],
    )
    let v_root : @bridge.V = @bridge.checked_call(
      @bridge.get(bindings, "path"),
      "join",
      [v_repo, @bridge.value("_build"), @bridge.value("phase9-smoke")],
    )
    let v_release : @bridge.V = @bridge.checked_call(
      @bridge.get(bindings, "path"),
      "join",
      [v_root, @bridge.value("release")],
    )
    let v_script : @bridge.V = @bridge.checked_call(
      @bridge.get(bindings, "path"),
      "join",
      [v_repo, @bridge.value("scripts/phase9_release.mjs")],
    )
    let v_run : @bridge.V = @bridge.value((
      v_args : @bridge.V,
      arg_1 : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_expected : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.value(0)
      })
      let v_env : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.get(@bridge.global("process"), "env")
      })
      let v_result : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "spawnSync"),
        [
          @bridge.get(@bridge.global("process"), "execPath"),
          @bridge.list(
            @bridge.spread([
              @bridge.list([v_script]),
              @bridge.call(@bridge.global("Array"), "from", [v_args]),
            ]),
          ),
          @bridge.object([("encoding", @bridge.value("utf8")), ("env", v_env)]),
        ],
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(@bridge.get(v_result, "status"), v_expected),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_args, @bridge.text(@bridge.value(0)))) +
              " expected " +
              @bridge.text(v_expected) +
              ", got " +
              @bridge.text(@bridge.get(v_result, "status")) +
              ": " +
              @bridge.text(@bridge.get(v_result, "stderr")) +
              "",
            ),
          ]),
        )
      }
      return v_result
    })
    let v_sha : @bridge.V = @bridge.value((v_value : @bridge.V) => {
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "createHash"), [
            @bridge.value("sha256"),
          ]),
          "update",
          [v_value],
        ),
        "digest",
        [@bridge.value("hex")],
      )
    })
    @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "rm"), [
        v_root,
        @bridge.object([
          ("recursive", @bridge.value(true)),
          ("force", @bridge.value(true)),
        ]),
      ]),
    )
    |> ignore
    @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "mkdir"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_release,
          @bridge.value("MoonDesk.app/Contents/Resources/lepusa"),
        ]),
        @bridge.object([("recursive", @bridge.value(true))]),
      ]),
    )
    |> ignore
    @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_release,
          @bridge.value("MoonDesk.app.zip"),
        ]),
        @bridge.value("archive\n"),
      ]),
    )
    |> ignore
    @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_release,
          @bridge.value("MoonDesk.app/Contents/Resources/lepusa/runtime.json"),
        ]),
        @bridge.value("runtime\n"),
      ]),
    )
    |> ignore
    @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_release,
          @bridge.value("RELEASE_NOTES.md"),
        ]),
        @bridge.value("# Smoke\n"),
      ]),
    )
    |> ignore
    let v_manifest : @bridge.V = @bridge.object([
      ("kind", @bridge.value("moondesk-release-manifest.v1")),
      ("version", @bridge.value("0.1.0-preview.99")),
      ("channel", @bridge.value("preview")),
      ("update_manifest", @bridge.value("updates.json")),
      (
        "runtime_manifest",
        @bridge.value("MoonDesk.app/Contents/Resources/lepusa/runtime.json"),
      ),
      ("release_notes", @bridge.value("RELEASE_NOTES.md")),
      ("signed", @bridge.value(false)),
      ("notarized", @bridge.value(false)),
      ("dmg_created", @bridge.value(false)),
    ])
    let v_updates : @bridge.V = @bridge.object([
      ("kind", @bridge.value("moondesk-update-manifest.v1")),
      ("version", @bridge.get(v_manifest, "version")),
      ("channel", @bridge.get(v_manifest, "channel")),
      ("notarized", @bridge.value(false)),
      (
        "artifacts",
        @bridge.list([
          @bridge.object([
            ("kind", @bridge.value("zip")),
            ("path", @bridge.value("MoonDesk.app.zip")),
            (
              "sha256",
              @bridge.checked_invoke(v_sha, [@bridge.value("archive\n")]),
            ),
          ]),
          @bridge.object([
            ("kind", @bridge.value("runtime-manifest")),
            ("path", @bridge.get(v_manifest, "runtime_manifest")),
            (
              "sha256",
              @bridge.checked_invoke(v_sha, [@bridge.value("runtime\n")]),
            ),
          ]),
        ]),
      ),
    ])
    @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_release,
          @bridge.value("release-manifest.json"),
        ]),
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              v_manifest,
              @bridge.null_value,
              @bridge.value(2),
            ]),
          ) +
          "\n",
        ),
      ]),
    )
    |> ignore
    @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_release,
          @bridge.value("updates.json"),
        ]),
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              v_updates,
              @bridge.null_value,
              @bridge.value(2),
            ]),
          ) +
          "\n",
        ),
      ]),
    )
    |> ignore
    @bridge.checked_invoke(v_run, [
      @bridge.list([
        @bridge.value("identity"),
        @bridge.value("--root"),
        v_release,
        @bridge.value("--source-commit"),
        @bridge.value("f4a98028ccd02e13f0e069edba928211da7ca5e3"),
      ]),
    ])
    |> ignore
    v_channel.val = @bridge.checked_call(
      @bridge.get(bindings, "path"),
      "join",
      [v_root, @bridge.value("preview.json")],
    )
    @bridge.checked_invoke(v_run, [
      @bridge.list([
        @bridge.value("channel"),
        @bridge.value("--release-root"),
        v_release,
        @bridge.value("--channel"),
        @bridge.value("preview"),
        @bridge.value("--targets"),
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_repo,
          @bridge.value("config/phase9-supported-targets.json"),
        ]),
        @bridge.value("--out"),
        v_channel.val,
      ]),
    ])
    |> ignore
    let v_updates_before : @bridge.V = @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_release,
          @bridge.value("updates.json"),
        ]),
        @bridge.value("utf8"),
      ]),
    )
    @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_release,
          @bridge.value("updates.json"),
        ]),
        @bridge.value("" + @bridge.text(v_updates_before) + "\n"),
      ]),
    )
    |> ignore
    @bridge.checked_invoke(v_run, [
      @bridge.list([
        @bridge.value("channel"),
        @bridge.value("--release-root"),
        v_release,
        @bridge.value("--channel"),
        @bridge.value("preview"),
        @bridge.value("--targets"),
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_repo,
          @bridge.value("config/phase9-supported-targets.json"),
        ]),
        @bridge.value("--out"),
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_root,
          @bridge.value("drifted-preview.json"),
        ]),
      ]),
      @bridge.value(68),
    ])
    |> ignore
    @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_release,
          @bridge.value("updates.json"),
        ]),
        v_updates_before,
      ]),
    )
    |> ignore
    let v_identity_before : @bridge.V = @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_release,
          @bridge.value("release-identity.json"),
        ]),
        @bridge.value("utf8"),
      ]),
    )
    let v_mismatched_updates : @bridge.V = @bridge.value(
      "" +
      @bridge.text(
        @bridge.checked_call(@bridge.global("JSON"), "stringify", [
          {
            let object_2911 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_2911, v_updates,
            ])
            |> ignore
            @bridge.put(
              object_2911,
              "version",
              @bridge.value("0.1.0-preview.100"),
            )
            |> ignore
            object_2911
          },
          @bridge.null_value,
          @bridge.value(2),
        ]),
      ) +
      "\n",
    )
    @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_release,
          @bridge.value("updates.json"),
        ]),
        v_mismatched_updates,
      ]),
    )
    |> ignore
    let v_synchronized_identity : @bridge.V = {
      let object_3072 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [
        object_3072,
        @bridge.checked_call(@bridge.global("JSON"), "parse", [
          v_identity_before,
        ]),
      ])
      |> ignore
      @bridge.put(
        object_3072,
        "update_manifest_sha256",
        @bridge.checked_invoke(v_sha, [v_mismatched_updates]),
      )
      |> ignore
      object_3072
    }
    @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_release,
          @bridge.value("release-identity.json"),
        ]),
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              v_synchronized_identity,
              @bridge.null_value,
              @bridge.value(2),
            ]),
          ) +
          "\n",
        ),
      ]),
    )
    |> ignore
    @bridge.checked_invoke(v_run, [
      @bridge.list([
        @bridge.value("channel"),
        @bridge.value("--release-root"),
        v_release,
        @bridge.value("--channel"),
        @bridge.value("preview"),
        @bridge.value("--targets"),
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_repo,
          @bridge.value("config/phase9-supported-targets.json"),
        ]),
        @bridge.value("--out"),
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_root,
          @bridge.value("identity-mismatch-preview.json"),
        ]),
      ]),
      @bridge.value(68),
    ])
    |> ignore
    @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_release,
          @bridge.value("updates.json"),
        ]),
        v_updates_before,
      ]),
    )
    |> ignore
    @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_release,
          @bridge.value("release-identity.json"),
        ]),
        v_identity_before,
      ]),
    )
    |> ignore
    @bridge.checked_invoke(v_run, [
      @bridge.list([@bridge.value("validate-channel"), v_channel.val]),
    ])
    |> ignore
    @bridge.checked_invoke(v_run, [
      @bridge.list([
        @bridge.value("identity"),
        @bridge.value("--root"),
        v_release,
        @bridge.value("--source-commit"),
        @bridge.value("f4a98028ccd02e13f0e069edba928211da7ca5e3"),
      ]),
      @bridge.value(69),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
                  v_release,
                  @bridge.value("release-identity.json"),
                ]),
                @bridge.value("utf8"),
              ]),
            ),
            v_identity_before,
          ),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("immutable identity changed"),
        ]),
      )
    }
    let v_unsigned_env : @bridge.V = {
      let object_3920 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [
        object_3920,
        @bridge.get(@bridge.global("process"), "env"),
      ])
      |> ignore
      object_3920
    }
    @bridge.remove(v_unsigned_env, "MOONDESK_UPDATE_PRIVATE_KEY_FILE") |> ignore
    @bridge.checked_invoke(v_run, [
      @bridge.list([
        @bridge.value("sign-metadata"),
        @bridge.value("--input"),
        v_channel.val,
        @bridge.value("--out"),
        @bridge.value("" + @bridge.text(v_channel.val) + ".signature.json"),
      ]),
      @bridge.value(67),
      v_unsigned_env,
    ])
    |> ignore
    let v_credential_env : @bridge.V = {
      let object_4114 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [
        object_4114, v_unsigned_env,
      ])
      |> ignore
      object_4114
    }
    @bridge.remove(v_credential_env, "MOONDESK_DEVELOPER_ID_APPLICATION")
    |> ignore
    @bridge.remove(v_credential_env, "MOONDESK_NOTARY_KEYCHAIN_PROFILE")
    |> ignore
    @bridge.checked_invoke(v_run, [
      @bridge.list([
        @bridge.value("credentialed"),
        @bridge.value("--app"),
        @bridge.value("missing.app"),
        @bridge.value("--archive"),
        @bridge.value("missing.zip"),
        @bridge.value("--dmg"),
        @bridge.value("missing.dmg"),
      ]),
      @bridge.value(67),
      v_credential_env,
    ])
    |> ignore
    let v_plan : @bridge.V = @bridge.checked_call(
      @bridge.global("JSON"),
      "parse",
      [
        @bridge.get(
          @bridge.checked_invoke(v_run, [
            @bridge.list([
              @bridge.value("plan"),
              @bridge.value("--app"),
              @bridge.value("MoonDesk.app"),
              @bridge.value("--archive"),
              @bridge.value("MoonDesk.app.zip"),
              @bridge.value("--dmg"),
              @bridge.value("MoonDesk.dmg"),
            ]),
          ]),
          "stdout",
        ),
      ],
    )
    v_expected.val = @bridge.list([
      @bridge.value("Developer ID signing"),
      @bridge.value("app signature verification"),
      @bridge.value("temporary app notary upload creation"),
      @bridge.value("app notarization"),
      @bridge.value("app stapling"),
      @bridge.value("app staple validation"),
      @bridge.value("distributed ZIP creation from stapled app"),
      @bridge.value("DMG creation from stapled app"),
      @bridge.value("DMG signing"),
      @bridge.value("DMG notarization"),
      @bridge.value("DMG stapling"),
      @bridge.value("DMG staple validation"),
      @bridge.value("internal manifest/checksum reconciliation"),
    ])
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              @bridge.checked_call(v_plan, "map", [
                @bridge.value((v_step : @bridge.V) => {
                  @bridge.get(v_step, "label")
                }),
              ]),
            ]),
            @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              v_expected.val,
            ]),
          ),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("credentialed command order drift"),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(
              @bridge.checked_call(v_plan, "at", [
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ]),
              "command",
            ),
            @bridge.value("internal"),
          ),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("finalization must remain internal"),
        ]),
      )
    }
    @bridge.checked_invoke(v_run, [
      @bridge.list([
        @bridge.value("finalize"),
        @bridge.value("--app"),
        @bridge.value("x"),
      ]),
      @bridge.value(64),
    ])
    |> ignore
    @bridge.checked_invoke(v_run, [
      @bridge.list([
        @bridge.value("proof"),
        @bridge.value("--out"),
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_root,
          @bridge.value("proof.json"),
        ]),
      ]),
      @bridge.value(64),
    ])
    |> ignore
    @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_root,
          @bridge.value("bad-targets.json"),
        ]),
        @bridge.value(
          "{\"kind\":\"moondesk-supported-targets.v1\",\"platform\":\"macos\",\"minimum_macos\":\"14\",\"architectures\":[]}\n",
        ),
      ]),
    )
    |> ignore
    @bridge.checked_invoke(v_run, [
      @bridge.list([
        @bridge.value("channel"),
        @bridge.value("--release-root"),
        v_release,
        @bridge.value("--channel"),
        @bridge.value("preview"),
        @bridge.value("--targets"),
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_root,
          @bridge.value("bad-targets.json"),
        ]),
        @bridge.value("--out"),
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_root,
          @bridge.value("bad-channel.json"),
        ]),
      ]),
      @bridge.value(65),
    ])
    |> ignore
    @bridge.checked_call(@bridge.global("console"), "log", [
      @bridge.value(
        "phase9 non-credentialed smoke passed; deliverables: " +
        @bridge.text(
          @bridge.checked_call(@bridge.get(bindings, "path"), "relative", [
            v_repo, v_root,
          ]),
        ) +
        "",
      ),
    ])
    |> ignore
    @bridge.object([])
  })
}
