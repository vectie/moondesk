///|
/// scripts/verify_release.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_script : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_digest : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_write_json : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_run : Ref[@bridge.V] = Ref(@bridge.missing)
  v_write_json.val = @bridge.value((v_file : @bridge.V, v_value : @bridge.V) => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
          v_file,
          @bridge.value(
            "" +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_value,
                @bridge.null_value,
                @bridge.value(2),
              ]),
            ) +
            "\n",
          ),
        ]),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_fixture.val = @bridge.value((v_t : @bridge.V) => {
    @bridge.promise(() => {
      let v_root : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "mkdtemp"), [
          @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
            @bridge.checked_invoke(@bridge.get(bindings, "tmpdir"), []),
            @bridge.value("moondesk-release-verifier-"),
          ]),
        ]),
      )
      @bridge.checked_call(v_t, "after", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "rm"), [
            v_root,
            @bridge.object([
              ("recursive", @bridge.value(true)),
              ("force", @bridge.value(true)),
            ]),
          ])
        }),
      ])
      |> ignore
      let v_runtime_path : @bridge.V = @bridge.value(
        "MoonDesk.app/Contents/Resources/lepusa/runtime.json",
      )
      let v_archive_path : @bridge.V = @bridge.value("MoonDesk.app.zip")
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "mkdir"), [
          @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
            v_root,
            @bridge.checked_call(@bridge.get(bindings, "path"), "dirname", [
              v_runtime_path,
            ]),
          ]),
          @bridge.object([("recursive", @bridge.value(true))]),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
          @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
            v_root, v_runtime_path,
          ]),
          @bridge.value("runtime\n"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
          @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
            v_root, v_archive_path,
          ]),
          @bridge.value("archive\n"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
          @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
            v_root,
            @bridge.value("RELEASE_NOTES.md"),
          ]),
          @bridge.value("# Preview\n"),
        ]),
      )
      |> ignore
      let v_archive_sha : @bridge.V = @bridge.checked_invoke(v_digest.val, [
        @bridge.value("archive\n"),
      ])
      let v_runtime_sha : @bridge.V = @bridge.checked_invoke(v_digest.val, [
        @bridge.value("runtime\n"),
      ])
      let v_manifest : @bridge.V = @bridge.object([
        ("kind", @bridge.value("moondesk-release-manifest.v1")),
        ("app", @bridge.value("MoonDesk.app")),
        ("app_name", @bridge.value("MoonDesk.app")),
        ("archive", v_archive_path),
        ("archive_sha256", v_archive_sha),
        ("runtime_manifest", v_runtime_path),
        ("runtime_manifest_sha256", v_runtime_sha),
        ("dmg", @bridge.value("")),
        ("dmg_created", @bridge.value(false)),
        ("dmg_sha256", @bridge.value("")),
        ("update_manifest", @bridge.value("updates.json")),
        ("release_notes", @bridge.value("RELEASE_NOTES.md")),
        ("version", @bridge.value("0.1.0-preview.4")),
        ("channel", @bridge.value("preview")),
        ("distribution_mode", @bridge.value("self-contained-local-app")),
        ("shell_policy", @bridge.value("lepusa")),
        ("native_host", @bridge.value("lepusa")),
        ("native_window", @bridge.value(true)),
        ("signed", @bridge.value(false)),
        ("notary_profile_supplied", @bridge.value(false)),
        ("notarized", @bridge.value(false)),
        ("installer", @bridge.value("zip")),
      ])
      let v_updates : @bridge.V = @bridge.object([
        ("kind", @bridge.value("moondesk-update-manifest.v1")),
        ("name", @bridge.value("MoonDesk")),
        ("version", @bridge.get(v_manifest, "version")),
        ("channel", @bridge.get(v_manifest, "channel")),
        ("notarized", @bridge.value(false)),
        ("release_notes", @bridge.get(v_manifest, "release_notes")),
        (
          "artifacts",
          @bridge.list([
            @bridge.object([
              ("kind", @bridge.value("zip")),
              ("path", v_archive_path),
              ("sha256", v_archive_sha),
            ]),
            @bridge.object([
              ("kind", @bridge.value("runtime-manifest")),
              ("path", v_runtime_path),
              ("sha256", v_runtime_sha),
            ]),
          ]),
        ),
      ])
      @bridge.resolve(
        @bridge.checked_invoke(v_write_json.val, [
          @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
            v_root,
            @bridge.value("release-manifest.json"),
          ]),
          v_manifest,
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_write_json.val, [
          @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
            v_root,
            @bridge.value("updates.json"),
          ]),
          v_updates,
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "writeReleaseChecksums"), [
          v_root,
        ]),
      )
      |> ignore
      return @bridge.object([
        ("root", v_root),
        ("manifest", v_manifest),
        ("updates", v_updates),
        ("archivePath", v_archive_path),
        ("runtimePath", v_runtime_path),
      ])
    })
  })
  v_run.val = @bridge.variadic(
    @bridge.value((all_args : @bridge.V) => {
      let v_root : @bridge.V = @bridge.get(all_args, "0")
      let v_prefix : @bridge.V = @bridge.call(all_args, "slice", [
        @bridge.value(1),
      ])
      return @bridge.invoke(@bridge.get(bindings, "spawnSync"), [
        @bridge.get(@bridge.global("process"), "execPath"),
        @bridge.list(
          @bridge.spread([
            @bridge.list([v_script.val]),
            @bridge.call(@bridge.global("Array"), "from", [v_prefix]),
            @bridge.list([v_root]),
          ]),
        ),
        @bridge.object([("encoding", @bridge.value("utf8"))]),
      ])
    }),
  )
  v_script.val = @bridge.invoke(@bridge.get(bindings, "fileURLToPath"), [
    @bridge.construct(@bridge.global("URL"), [
      @bridge.value("./verify_release.mjs"),
      @bridge.get(@bridge.get(bindings, "meta"), "url"),
    ]),
  ])
  v_digest.val = @bridge.value((v_value : @bridge.V) => {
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
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("positive fixture verifies twice without mutation"),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        let v_release : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_fixture.val, [v_t]),
        )
        let v_before : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              @bridge.get(v_release, "root"),
              @bridge.value("SHA256SUMS"),
            ]),
            @bridge.value("utf8"),
          ]),
        )
        let v_first : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "verifyRelease"), [
            @bridge.get(v_release, "root"),
          ]),
        )
        let v_second : @bridge.V = @bridge.checked_invoke(v_run.val, [
          @bridge.get(v_release, "root"),
        ])
        let v_after : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              @bridge.get(v_release, "root"),
              @bridge.value("SHA256SUMS"),
            ]),
            @bridge.value("utf8"),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_first, "checksumCount"),
          @bridge.value(5),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_second, "status"),
          @bridge.value(0),
          @bridge.get(v_second, "stderr"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_second, "stdout"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("verified 5 files"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_after, v_before,
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("checksum generation refuses an existing checksum file"),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        let v_release : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_fixture.val, [v_t]),
        )
        let v_result : @bridge.V = @bridge.checked_invoke(v_run.val, [
          @bridge.get(v_release, "root"),
          @bridge.value("--write-checksums"),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_result, "status"),
          @bridge.value(69),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_result, "stderr"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("refusing overwrite"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("artifact hash mismatch exits with digest drift"),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        let v_release : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_fixture.val, [v_t]),
        )
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              @bridge.get(v_release, "root"),
              @bridge.get(v_release, "archivePath"),
            ]),
            @bridge.value("changed\n"),
          ]),
        )
        |> ignore
        let v_result : @bridge.V = @bridge.checked_invoke(v_run.val, [
          @bridge.get(v_release, "root"),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_result, "status"),
          @bridge.value(68),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_result, "stderr"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("hash mismatch"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("absolute artifact path exits with unsafe contract"),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        let v_release : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_fixture.val, [v_t]),
        )
        @bridge.put(
          @bridge.get(v_release, "manifest"),
          "archive",
          @bridge.value("/tmp/escape.zip"),
        )
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(@bridge.get(v_release, "updates"), "artifacts"),
            @bridge.text(@bridge.value(0)),
          ),
          "path",
          @bridge.value("/tmp/escape.zip"),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_write_json.val, [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              @bridge.get(v_release, "root"),
              @bridge.value("release-manifest.json"),
            ]),
            @bridge.get(v_release, "manifest"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_write_json.val, [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              @bridge.get(v_release, "root"),
              @bridge.value("updates.json"),
            ]),
            @bridge.get(v_release, "updates"),
          ]),
        )
        |> ignore
        let v_result : @bridge.V = @bridge.checked_invoke(v_run.val, [
          @bridge.get(v_release, "root"),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_result, "status"),
          @bridge.value(66),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_result, "stderr"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("safe portable path"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("parent traversal exits with unsafe contract"),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        let v_release : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_fixture.val, [v_t]),
        )
        @bridge.put(
          @bridge.get(v_release, "manifest"),
          "runtime_manifest",
          @bridge.value("../runtime.json"),
        )
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(@bridge.get(v_release, "updates"), "artifacts"),
            @bridge.text(@bridge.value(1)),
          ),
          "path",
          @bridge.value("../runtime.json"),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_write_json.val, [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              @bridge.get(v_release, "root"),
              @bridge.value("release-manifest.json"),
            ]),
            @bridge.get(v_release, "manifest"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_write_json.val, [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              @bridge.get(v_release, "root"),
              @bridge.value("updates.json"),
            ]),
            @bridge.get(v_release, "updates"),
          ]),
        )
        |> ignore
        let v_result : @bridge.V = @bridge.checked_invoke(v_run.val, [
          @bridge.get(v_release, "root"),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_result, "status"),
          @bridge.value(66),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_result, "stderr"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("safe portable path"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("missing declared artifact exits with missing evidence"),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        let v_release : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_fixture.val, [v_t]),
        )
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "rm"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              @bridge.get(v_release, "root"),
              @bridge.get(v_release, "archivePath"),
            ]),
          ]),
        )
        |> ignore
        let v_result : @bridge.V = @bridge.checked_invoke(v_run.val, [
          @bridge.get(v_release, "root"),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_result, "status"),
          @bridge.value(67),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_result, "stderr"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("missing zip artifact"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("inconsistent notarization exits with unsafe contract"),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        let v_release : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_fixture.val, [v_t]),
        )
        @bridge.put(
          @bridge.get(v_release, "manifest"),
          "notarized",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_release, "updates"),
          "notarized",
          @bridge.value(true),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_write_json.val, [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              @bridge.get(v_release, "root"),
              @bridge.value("release-manifest.json"),
            ]),
            @bridge.get(v_release, "manifest"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_write_json.val, [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              @bridge.get(v_release, "root"),
              @bridge.value("updates.json"),
            ]),
            @bridge.get(v_release, "updates"),
          ]),
        )
        |> ignore
        let v_result : @bridge.V = @bridge.checked_invoke(v_run.val, [
          @bridge.get(v_release, "root"),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_result, "status"),
          @bridge.value(66),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_result, "stderr"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("require signing, credentials, and a DMG"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("extra checksum entry exits with checksum drift"),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        let v_release : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_fixture.val, [v_t]),
        )
        let v_sums : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              @bridge.get(v_release, "root"),
              @bridge.value("SHA256SUMS"),
            ]),
            @bridge.value("utf8"),
          ]),
        )
        let v_lines : @bridge.V = @bridge.checked_call(
          @bridge.checked_call(v_sums, "trimEnd", []),
          "split",
          [@bridge.value("\n")],
        )
        @bridge.checked_call(v_lines, "push", [
          @bridge.value(
            "" +
            @bridge.text(
              @bridge.checked_call(@bridge.value("0"), "repeat", [
                @bridge.value(64),
              ]),
            ) +
            "  extra.bin",
          ),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              @bridge.get(v_release, "root"),
              @bridge.value("SHA256SUMS"),
            ]),
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.checked_call(
                  @bridge.checked_call(v_lines, "sort", []),
                  "join",
                  [@bridge.value("\n")],
                ),
              ) +
              "\n",
            ),
          ]),
        )
        |> ignore
        let v_result : @bridge.V = @bridge.checked_invoke(v_run.val, [
          @bridge.get(v_release, "root"),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_result, "status"),
          @bridge.value(68),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_result, "stderr"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("extra checksum entry"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
