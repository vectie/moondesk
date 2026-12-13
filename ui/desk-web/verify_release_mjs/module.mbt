///|
/// scripts/verify_release.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_release_exit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__release_contract_error : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reject : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_compare_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_require_object : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_require_string : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_require_boolean : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_require_sha256 : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_require_portable_path : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_read_json : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_release_root : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_confined_entry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sha256 : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_artifact_map : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_require_matching_artifact : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_inspect_release : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_parse_checksums : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_write_release_checksums : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_verify_release : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cli : Ref[@bridge.V] = Ref(@bridge.missing)
  v_reject.val = @bridge.value((v_code : @bridge.V, v_message : @bridge.V) => {
    return @bridge.throw_error(
      @bridge.construct(v__release_contract_error.val, [v_code, v_message]),
    )
  })
  v_compare_text.val = @bridge.value((v_left : @bridge.V, v_right : @bridge.V) => {
    return if @bridge.truth(
        @bridge.value(@bridge.compare(v_left, v_right, "<")),
      ) {
      @bridge.value(-@bridge.number(@bridge.value(1)))
    } else if @bridge.truth(
        @bridge.value(@bridge.compare(v_left, v_right, ">")),
      ) {
      @bridge.value(1)
    } else {
      @bridge.value(0)
    }
  })
  v_require_object.val = @bridge.value((
    v_value : @bridge.V,
    v_label : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_value)), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.value(@bridge.kind(v_value)),
                @bridge.value("object"),
              ),
            )
          }),
          () => @bridge.call(@bridge.global("Array"), "isArray", [v_value]),
        ),
      ) {
      @bridge.invoke(v_reject.val, [
        @bridge.get(v_release_exit.val, "malformed"),
        @bridge.value("" + @bridge.text(v_label) + " must be an object"),
      ])
      |> ignore
    }
    return v_value
  })
  v_require_string.val = @bridge.value((
    v_value : @bridge.V,
    v_label : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.value(@bridge.kind(v_value)),
              @bridge.value("string"),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_value, "length"), @bridge.value(0)),
            )
          },
        ),
      ) {
      @bridge.invoke(v_reject.val, [
        @bridge.get(v_release_exit.val, "malformed"),
        @bridge.value(
          "" + @bridge.text(v_label) + " must be a non-empty string",
        ),
      ])
      |> ignore
    }
    return v_value
  })
  v_require_boolean.val = @bridge.value((
    v_value : @bridge.V,
    v_label : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.value(@bridge.kind(v_value)),
            @bridge.value("boolean"),
          ),
        ),
      ) {
      @bridge.invoke(v_reject.val, [
        @bridge.get(v_release_exit.val, "malformed"),
        @bridge.value("" + @bridge.text(v_label) + " must be a boolean"),
      ])
      |> ignore
    }
    return v_value
  })
  v_require_sha256.val = @bridge.value((
    v_value : @bridge.V,
    v_label : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.value(@bridge.kind(v_value)),
              @bridge.value("string"),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("^[0-9a-f]{64}$"),
                    @bridge.value(""),
                  ]),
                  "test",
                  [v_value],
                ),
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_reject.val, [
        @bridge.get(v_release_exit.val, "unsafe"),
        @bridge.value(
          "" + @bridge.text(v_label) + " must be a lowercase SHA-256",
        ),
      ])
      |> ignore
    }
    return v_value
  })
  v_require_portable_path.val = @bridge.value((
    v_value : @bridge.V,
    v_label : @bridge.V,
  ) => {
    let v_relative : @bridge.V = @bridge.invoke(v_require_string.val, [
      v_value, v_label,
    ])
    let v_segments : @bridge.V = @bridge.call(v_relative, "split", [
      @bridge.value("/"),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.call(v_relative, "includes", [@bridge.value("\\")]),
              () => {
                @bridge.call(v_relative, "includes", [@bridge.value("\u{0000}")])
              },
            ),
            () => {
              @bridge.call(
                @bridge.get(@bridge.get(bindings, "path"), "posix"),
                "isAbsolute",
                [v_relative],
              )
            },
          ),
          () => {
            @bridge.call(v_segments, "some", [
              @bridge.value((v_segment : @bridge.V) => {
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(@bridge.equal(v_segment, @bridge.value(""))),
                    () => {
                      @bridge.value(
                        @bridge.equal(v_segment, @bridge.value(".")),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(@bridge.equal(v_segment, @bridge.value("..")))
                  },
                )
              }),
            ])
          },
        ),
      ) {
      @bridge.invoke(v_reject.val, [
        @bridge.get(v_release_exit.val, "unsafe"),
        @bridge.value(
          "" +
          @bridge.text(v_label) +
          " is not a safe portable path: " +
          @bridge.text(v_relative) +
          "",
        ),
      ])
      |> ignore
    }
    return v_relative
  })
  v_read_json.val = @bridge.value((v_root : @bridge.V, v_name : @bridge.V) => {
    @bridge.promise(() => {
      let mut v_text : @bridge.V = @bridge.missing
      match
        @bridge.attempt_async(() => {
          ({
            v_text = @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
                  v_root, v_name,
                ]),
                @bridge.value("utf8"),
              ]),
            )
            v_text
          })
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_error, "code"),
                  @bridge.value("ENOENT"),
                ),
              ),
            ) {
            @bridge.checked_invoke(v_reject.val, [
              @bridge.get(v_release_exit.val, "missing"),
              @bridge.value("missing " + @bridge.text(v_name) + ""),
            ])
            |> ignore
          }
          @bridge.checked_invoke(v_reject.val, [
            @bridge.get(v_release_exit.val, "malformed"),
            @bridge.value(
              "" +
              @bridge.text(v_name) +
              ": " +
              @bridge.text(@bridge.get(v_error, "message")) +
              "",
            ),
          ])
          |> ignore
        }
      }
      match
        @bridge.attempt(() => {
          return Some(
            @bridge.invoke(v_require_object.val, [
              @bridge.call(@bridge.global("JSON"), "parse", [v_text]),
              v_name,
            ]),
          )
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          if @bridge.truth(
              @bridge.call(
                @bridge.get(v__release_contract_error.val, "prototype"),
                "isPrototypeOf",
                [v_error],
              ),
            ) {
            return @bridge.invalid(v_error)
          }
          @bridge.checked_invoke(v_reject.val, [
            @bridge.get(v_release_exit.val, "malformed"),
            @bridge.value(
              "" +
              @bridge.text(v_name) +
              ": " +
              @bridge.text(@bridge.get(v_error, "message")) +
              "",
            ),
          ])
          |> ignore
        }
      }
      @bridge.missing
    })
  })
  v_release_root.val = @bridge.value((v_root : @bridge.V) => {
    @bridge.promise(() => {
      let v_absolute : @bridge.V = @bridge.checked_call(
        @bridge.get(bindings, "path"),
        "resolve",
        [v_root],
      )
      match
        @bridge.attempt_async(() => {
          let v_info : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "stat"), [v_absolute]),
          )
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(@bridge.checked_call(v_info, "isDirectory", [])),
              ),
            ) {
            @bridge.checked_invoke(v_reject.val, [
              @bridge.get(v_release_exit.val, "missing"),
              @bridge.value("release root is not a directory"),
            ])
            |> ignore
          }
          return Some(
            @bridge.object([
              ("absolute", v_absolute),
              (
                "real",
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "realpath"), [
                    v_absolute,
                  ]),
                ),
              ),
            ]),
          )
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          if @bridge.truth(
              @bridge.call(
                @bridge.get(v__release_contract_error.val, "prototype"),
                "isPrototypeOf",
                [v_error],
              ),
            ) {
            return @bridge.invalid(v_error)
          }
          @bridge.checked_invoke(v_reject.val, [
            @bridge.get(v_release_exit.val, "missing"),
            @bridge.value(
              "release root is unavailable: " + @bridge.text(v_absolute) + "",
            ),
          ])
          |> ignore
        }
      }
      @bridge.missing
    })
  })
  v_confined_entry.val = @bridge.value((
    v_root : @bridge.V,
    v_relative : @bridge.V,
    v_label : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_expected_type : @bridge.V = @bridge.defaulted(arg_3, () => {
        @bridge.value("file")
      })
      let v_portable : @bridge.V = @bridge.checked_invoke(
        v_require_portable_path.val,
        [v_relative, v_label],
      )
      let v_lexical : @bridge.V = @bridge.checked_call(
        @bridge.get(bindings, "path"),
        "resolve",
        @bridge.spread([
          @bridge.list([@bridge.get(v_root, "absolute")]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.checked_call(v_portable, "split", [@bridge.value("/")]),
          ]),
        ]),
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.checked_call(v_lexical, "startsWith", [
                @bridge.value(
                  "" +
                  @bridge.text(@bridge.get(v_root, "absolute")) +
                  "" +
                  @bridge.text(
                    @bridge.get(@bridge.get(bindings, "path"), "sep"),
                  ) +
                  "",
                ),
              ]),
            ),
          ),
        ) {
        @bridge.checked_invoke(v_reject.val, [
          @bridge.get(v_release_exit.val, "unsafe"),
          @bridge.value(
            "" + @bridge.text(v_label) + " escapes the release root",
          ),
        ])
        |> ignore
      }
      let mut v_resolved : @bridge.V = @bridge.missing
      let mut v_info : @bridge.V = @bridge.missing
      match
        @bridge.attempt_async(() => {
          ({
            v_resolved = @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "realpath"), [
                v_lexical,
              ]),
            )
            v_resolved
          })
          |> ignore
          ({
            v_info = @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "stat"), [v_resolved]),
            )
            v_info
          })
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) =>
          @bridge.checked_invoke(v_reject.val, [
            @bridge.get(v_release_exit.val, "missing"),
            @bridge.value(
              "missing " +
              @bridge.text(v_label) +
              ": " +
              @bridge.text(v_portable) +
              "",
            ),
          ])
          |> ignore
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              !@bridge.equal(v_resolved, @bridge.get(v_root, "real")),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(v_resolved, "startsWith", [
                    @bridge.value(
                      "" +
                      @bridge.text(@bridge.get(v_root, "real")) +
                      "" +
                      @bridge.text(
                        @bridge.get(@bridge.get(bindings, "path"), "sep"),
                      ) +
                      "",
                    ),
                  ]),
                ),
              )
            },
          ),
        ) {
        @bridge.checked_invoke(v_reject.val, [
          @bridge.get(v_release_exit.val, "unsafe"),
          @bridge.value(
            "" + @bridge.text(v_label) + " resolves outside the release root",
          ),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_expected_type, @bridge.value("file"))),
            () => {
              @bridge.value(
                !@bridge.truth(@bridge.checked_call(v_info, "isFile", [])),
              )
            },
          ),
        ) {
        @bridge.checked_invoke(v_reject.val, [
          @bridge.get(v_release_exit.val, "missing"),
          @bridge.value(
            "" +
            @bridge.text(v_label) +
            " is not a file: " +
            @bridge.text(v_portable) +
            "",
          ),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(v_expected_type, @bridge.value("directory")),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(@bridge.checked_call(v_info, "isDirectory", [])),
              )
            },
          ),
        ) {
        @bridge.checked_invoke(v_reject.val, [
          @bridge.get(v_release_exit.val, "missing"),
          @bridge.value(
            "" +
            @bridge.text(v_label) +
            " is not a directory: " +
            @bridge.text(v_portable) +
            "",
          ),
        ])
        |> ignore
      }
      return @bridge.object([("portable", v_portable), ("resolved", v_resolved)])
    })
  })
  v_sha256.val = @bridge.value((v_file : @bridge.V) => {
    @bridge.promise(() => {
      return @bridge.checked_call(
        @bridge.checked_call(
          @bridge.checked_invoke(@bridge.get(bindings, "createHash"), [
            @bridge.value("sha256"),
          ]),
          "update",
          [
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [v_file]),
            ),
          ],
        ),
        "digest",
        [@bridge.value("hex")],
      )
    })
  })
  v_artifact_map.val = @bridge.value((v_updates : @bridge.V) => {
    let v_artifacts : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("Array"), "isArray", [
                @bridge.get(v_updates, "artifacts"),
              ]),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_updates, "artifacts"), "length"),
                @bridge.value(0),
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_reject.val, [
        @bridge.get(v_release_exit.val, "malformed"),
        @bridge.value("updates.artifacts must be a non-empty array"),
      ])
      |> ignore
    }
    v_artifacts.val = @bridge.construct(@bridge.global("Map"), [])
    for
      item_4205 in @bridge.entries(
        @bridge.call(@bridge.get(v_updates, "artifacts"), "entries", []),
      ) {
      let group_4216 : @bridge.V = item_4205
      let v_index : @bridge.V = @bridge.get(group_4216, "0")
      let v_candidate : @bridge.V = @bridge.get(group_4216, "1")
      let v_kind : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_artifact : @bridge.V = @bridge.invoke(v_require_object.val, [
        v_candidate,
        @bridge.value("updates.artifacts[" + @bridge.text(v_index) + "]"),
      ])
      v_kind.val = @bridge.invoke(v_require_string.val, [
        @bridge.get(v_artifact, "kind"),
        @bridge.value("updates.artifacts[" + @bridge.text(v_index) + "].kind"),
      ])
      if @bridge.truth(@bridge.call(v_artifacts.val, "has", [v_kind.val])) {
        @bridge.invoke(v_reject.val, [
          @bridge.get(v_release_exit.val, "unsafe"),
          @bridge.value(
            "duplicate artifact kind: " + @bridge.text(v_kind.val) + "",
          ),
        ])
        |> ignore
      }
      @bridge.call(v_artifacts.val, "set", [
        v_kind.val,
        @bridge.object([
          ("kind", v_kind.val),
          (
            "path",
            @bridge.invoke(v_require_portable_path.val, [
              @bridge.get(v_artifact, "path"),
              @bridge.value(
                "updates.artifacts[" + @bridge.text(v_index) + "].path",
              ),
            ]),
          ),
          (
            "sha256",
            @bridge.invoke(v_require_sha256.val, [
              @bridge.get(v_artifact, "sha256"),
              @bridge.value(
                "updates.artifacts[" + @bridge.text(v_index) + "].sha256",
              ),
            ]),
          ),
        ]),
      ])
      |> ignore
    }
    return v_artifacts.val
  })
  v_require_matching_artifact.val = @bridge.value((
    v_artifacts : @bridge.V,
    v_kind : @bridge.V,
    v_relative : @bridge.V,
    v_digest : @bridge.V,
  ) => {
    let v_artifact : @bridge.V = @bridge.call(v_artifacts, "get", [v_kind])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_artifact))) {
      @bridge.invoke(v_reject.val, [
        @bridge.get(v_release_exit.val, "unsafe"),
        @bridge.value(
          "missing " + @bridge.text(v_kind) + " artifact declaration",
        ),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(@bridge.get(v_artifact, "path"), v_relative),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(@bridge.get(v_artifact, "sha256"), v_digest),
            )
          },
        ),
      ) {
      @bridge.invoke(v_reject.val, [
        @bridge.get(v_release_exit.val, "unsafe"),
        @bridge.value(
          "" +
          @bridge.text(v_kind) +
          " artifact disagrees with release manifest",
        ),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_inspect_release.val = @bridge.value((v_root_path : @bridge.V) => {
    @bridge.promise(() => {
      let v_version : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_channel : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_app : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_archive : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_signed : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_notarized : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_root : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_release_root.val, [v_root_path]),
      )
      let v_manifest : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_read_json.val, [
          @bridge.get(v_root, "absolute"),
          @bridge.value("release-manifest.json"),
        ]),
      )
      let v_updates : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_read_json.val, [
          @bridge.get(v_root, "absolute"),
          @bridge.value("updates.json"),
        ]),
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_manifest, "kind"),
              @bridge.value("moondesk-release-manifest.v1"),
            ),
          ),
        ) {
        @bridge.checked_invoke(v_reject.val, [
          @bridge.get(v_release_exit.val, "malformed"),
          @bridge.value("unsupported release manifest kind"),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_updates, "kind"),
              @bridge.value("moondesk-update-manifest.v1"),
            ),
          ),
        ) {
        @bridge.checked_invoke(v_reject.val, [
          @bridge.get(v_release_exit.val, "malformed"),
          @bridge.value("unsupported update manifest kind"),
        ])
        |> ignore
      }
      v_version.val = @bridge.checked_invoke(v_require_string.val, [
        @bridge.get(v_manifest, "version"),
        @bridge.value("manifest.version"),
      ])
      v_channel.val = @bridge.checked_invoke(v_require_string.val, [
        @bridge.get(v_manifest, "channel"),
        @bridge.value("manifest.channel"),
      ])
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_updates, "version"), v_version.val),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(@bridge.get(v_updates, "channel"), v_channel.val),
              )
            },
          ),
        ) {
        @bridge.checked_invoke(v_reject.val, [
          @bridge.get(v_release_exit.val, "unsafe"),
          @bridge.value("release/update version or channel disagreement"),
        ])
        |> ignore
      }
      v_app.val = @bridge.checked_invoke(v_require_portable_path.val, [
        @bridge.get(v_manifest, "app"),
        @bridge.value("manifest.app"),
      ])
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(@bridge.get(v_manifest, "app_name"), v_app.val),
          ),
        ) {
        @bridge.checked_invoke(v_reject.val, [
          @bridge.get(v_release_exit.val, "unsafe"),
          @bridge.value("manifest app and app_name disagree"),
        ])
        |> ignore
      }
      @bridge.resolve(
        @bridge.checked_invoke(v_confined_entry.val, [
          v_root,
          v_app.val,
          @bridge.value("app bundle"),
          @bridge.value("directory"),
        ]),
      )
      |> ignore
      v_archive.val = @bridge.checked_invoke(v_require_portable_path.val, [
        @bridge.get(v_manifest, "archive"),
        @bridge.value("manifest.archive"),
      ])
      let v_archive_sha : @bridge.V = @bridge.checked_invoke(
        v_require_sha256.val,
        [
          @bridge.get(v_manifest, "archive_sha256"),
          @bridge.value("manifest.archive_sha256"),
        ],
      )
      let v_runtime : @bridge.V = @bridge.checked_invoke(
        v_require_portable_path.val,
        [
          @bridge.get(v_manifest, "runtime_manifest"),
          @bridge.value("manifest.runtime_manifest"),
        ],
      )
      let v_runtime_sha : @bridge.V = @bridge.checked_invoke(
        v_require_sha256.val,
        [
          @bridge.get(v_manifest, "runtime_manifest_sha256"),
          @bridge.value("manifest.runtime_manifest_sha256"),
        ],
      )
      let v_release_notes : @bridge.V = @bridge.checked_invoke(
        v_require_portable_path.val,
        [
          @bridge.get(v_manifest, "release_notes"),
          @bridge.value("manifest.release_notes"),
        ],
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_manifest, "update_manifest"),
              @bridge.value("updates.json"),
            ),
          ),
        ) {
        @bridge.checked_invoke(v_reject.val, [
          @bridge.get(v_release_exit.val, "unsafe"),
          @bridge.value("manifest.update_manifest must be updates.json"),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_updates, "release_notes"),
              v_release_notes,
            ),
          ),
        ) {
        @bridge.checked_invoke(v_reject.val, [
          @bridge.get(v_release_exit.val, "unsafe"),
          @bridge.value("release-note path disagreement"),
        ])
        |> ignore
      }
      v_signed.val = @bridge.checked_invoke(v_require_boolean.val, [
        @bridge.get(v_manifest, "signed"),
        @bridge.value("manifest.signed"),
      ])
      v_notarized.val = @bridge.checked_invoke(v_require_boolean.val, [
        @bridge.get(v_manifest, "notarized"),
        @bridge.value("manifest.notarized"),
      ])
      let v_notary_profile_supplied : @bridge.V = @bridge.checked_invoke(
        v_require_boolean.val,
        [
          @bridge.get(v_manifest, "notary_profile_supplied"),
          @bridge.value("manifest.notary_profile_supplied"),
        ],
      )
      let v_dmg_created : @bridge.V = @bridge.checked_invoke(
        v_require_boolean.val,
        [
          @bridge.get(v_manifest, "dmg_created"),
          @bridge.value("manifest.dmg_created"),
        ],
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(@bridge.get(v_updates, "notarized"), v_notarized.val),
          ),
        ) {
        @bridge.checked_invoke(v_reject.val, [
          @bridge.get(v_release_exit.val, "unsafe"),
          @bridge.value("notarization disagreement"),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.and_then(v_notarized.val, () => {
            @bridge.alternative(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_signed.val)), () => {
                @bridge.value(!@bridge.truth(v_notary_profile_supplied))
              }),
              () => @bridge.value(!@bridge.truth(v_dmg_created)),
            )
          }),
        ) {
        @bridge.checked_invoke(v_reject.val, [
          @bridge.get(v_release_exit.val, "unsafe"),
          @bridge.value(
            "notarized releases require signing, credentials, and a DMG",
          ),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_manifest, "installer"),
              if @bridge.truth(v_dmg_created) {
                @bridge.value("dmg")
              } else {
                @bridge.value("zip")
              },
            ),
          ),
        ) {
        @bridge.checked_invoke(v_reject.val, [
          @bridge.get(v_release_exit.val, "unsafe"),
          @bridge.value("installer selection disagrees with DMG state"),
        ])
        |> ignore
      }
      let v_artifacts : @bridge.V = @bridge.checked_invoke(v_artifact_map.val, [
        v_updates,
      ])
      @bridge.checked_invoke(v_require_matching_artifact.val, [
        v_artifacts,
        @bridge.value("zip"),
        v_archive.val,
        v_archive_sha,
      ])
      |> ignore
      @bridge.checked_invoke(v_require_matching_artifact.val, [
        v_artifacts,
        @bridge.value("runtime-manifest"),
        v_runtime,
        v_runtime_sha,
      ])
      |> ignore
      if @bridge.truth(v_dmg_created) {
        let v_dmg : Ref[@bridge.V] = Ref(@bridge.missing)
        v_dmg.val = @bridge.checked_invoke(v_require_portable_path.val, [
          @bridge.get(v_manifest, "dmg"),
          @bridge.value("manifest.dmg"),
        ])
        let v_dmg_sha : @bridge.V = @bridge.checked_invoke(
          v_require_sha256.val,
          [
            @bridge.get(v_manifest, "dmg_sha256"),
            @bridge.value("manifest.dmg_sha256"),
          ],
        )
        @bridge.checked_invoke(v_require_matching_artifact.val, [
          v_artifacts,
          @bridge.value("dmg"),
          v_dmg.val,
          v_dmg_sha,
        ])
        |> ignore
      } else if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_manifest, "dmg"),
                  @bridge.value(""),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_manifest, "dmg_sha256"),
                    @bridge.value(""),
                  ),
                )
              },
            ),
            () => {
              @bridge.checked_call(v_artifacts, "has", [@bridge.value("dmg")])
            },
          ),
        ) {
        @bridge.checked_invoke(v_reject.val, [
          @bridge.get(v_release_exit.val, "unsafe"),
          @bridge.value("non-DMG release declares DMG data"),
        ])
        |> ignore
      }
      let v_expected_kinds : @bridge.V = if @bridge.truth(v_dmg_created) {
        @bridge.list([
          @bridge.value("dmg"),
          @bridge.value("runtime-manifest"),
          @bridge.value("zip"),
        ])
      } else {
        @bridge.list([@bridge.value("runtime-manifest"), @bridge.value("zip")])
      }
      let v_actual_kinds : @bridge.V = @bridge.checked_call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.checked_call(v_artifacts, "keys", []),
            ]),
          ]),
        ),
        "sort",
        [],
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.checked_call(v_actual_kinds, "join", [@bridge.value("\n")]),
              @bridge.checked_call(v_expected_kinds, "join", [
                @bridge.value("\n"),
              ]),
            ),
          ),
        ) {
        @bridge.checked_invoke(v_reject.val, [
          @bridge.get(v_release_exit.val, "unsafe"),
          @bridge.value("unexpected artifact kind"),
        ])
        |> ignore
      }
      let v_declared : @bridge.V = @bridge.checked_construct(
        @bridge.global("Map"),
        [],
      )
      for
        item_8699 in @bridge.entries(
          @bridge.checked_call(v_artifacts, "values", []),
        ) {
        let v_artifact : @bridge.V = item_8699
        let v_entry : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_confined_entry.val, [
            v_root,
            @bridge.get(v_artifact, "path"),
            @bridge.value(
              "" + @bridge.text(@bridge.get(v_artifact, "kind")) + " artifact",
            ),
          ]),
        )
        let v_actual : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_sha256.val, [
            @bridge.get(v_entry, "resolved"),
          ]),
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(v_actual, @bridge.get(v_artifact, "sha256")),
            ),
          ) {
          @bridge.checked_invoke(v_reject.val, [
            @bridge.get(v_release_exit.val, "drift"),
            @bridge.value(
              "hash mismatch: " +
              @bridge.text(@bridge.get(v_artifact, "path")) +
              "",
            ),
          ])
          |> ignore
        }
        @bridge.checked_call(v_declared, "set", [
          @bridge.get(v_artifact, "path"),
          @bridge.get(v_artifact, "sha256"),
        ])
        |> ignore
      }
      for
        item_9075 in @bridge.entries(
          @bridge.list([
            @bridge.value("release-manifest.json"),
            @bridge.value("updates.json"),
            v_release_notes,
          ]),
        ) {
        let v_metadata : @bridge.V = item_9075
        let v_entry : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_confined_entry.val, [
            v_root, v_metadata, v_metadata,
          ]),
        )
        @bridge.checked_call(v_declared, "set", [
          v_metadata,
          @bridge.resolve(
            @bridge.checked_invoke(v_sha256.val, [
              @bridge.get(v_entry, "resolved"),
            ]),
          ),
        ])
        |> ignore
      }
      return @bridge.object([
        ("root", v_root),
        ("manifest", v_manifest),
        ("updates", v_updates),
        ("version", v_version.val),
        ("channel", v_channel.val),
        ("declared", v_declared),
      ])
    })
  })
  v_parse_checksums.val = @bridge.value((v_text : @bridge.V) => {
    let v_lines : @bridge.V = if @bridge.truth(
        @bridge.call(v_text, "endsWith", [@bridge.value("\n")]),
      ) {
      @bridge.call(
        @bridge.call(v_text, "slice", [
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ]),
        "split",
        [@bridge.value("\n")],
      )
    } else {
      @bridge.call(v_text, "split", [@bridge.value("\n")])
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(@bridge.get(v_lines, "length"), @bridge.value(1)),
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_lines, @bridge.text(@bridge.value(0))),
                @bridge.value(""),
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_reject.val, [
        @bridge.get(v_release_exit.val, "drift"),
        @bridge.value("SHA256SUMS is empty"),
      ])
      |> ignore
    }
    let v_sorted : @bridge.V = @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [v_lines]),
        ]),
      ),
      "sort",
      [v_compare_text.val],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.call(v_lines, "join", [@bridge.value("\n")]),
            @bridge.call(v_sorted, "join", [@bridge.value("\n")]),
          ),
        ),
      ) {
      @bridge.invoke(v_reject.val, [
        @bridge.get(v_release_exit.val, "drift"),
        @bridge.value("SHA256SUMS is not sorted"),
      ])
      |> ignore
    }
    let v_sums : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    for item_9789 in @bridge.entries(v_lines) {
      let v_line : @bridge.V = item_9789
      let v_match : @bridge.V = @bridge.call(
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("^([0-9a-f]{64})  (.+)$"),
          @bridge.value(""),
        ]),
        "exec",
        [v_line],
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_match))) {
        @bridge.invoke(v_reject.val, [
          @bridge.get(v_release_exit.val, "drift"),
          @bridge.value("invalid SHA256SUMS line"),
        ])
        |> ignore
      }
      let v_relative : @bridge.V = @bridge.invoke(v_require_portable_path.val, [
        @bridge.get(v_match, @bridge.text(@bridge.value(2))),
        @bridge.value("SHA256SUMS path"),
      ])
      if @bridge.truth(@bridge.call(v_sums, "has", [v_relative])) {
        @bridge.invoke(v_reject.val, [
          @bridge.get(v_release_exit.val, "drift"),
          @bridge.value("duplicate checksum: " + @bridge.text(v_relative) + ""),
        ])
        |> ignore
      }
      @bridge.call(v_sums, "set", [
        v_relative,
        @bridge.get(v_match, @bridge.text(@bridge.value(1))),
      ])
      |> ignore
    }
    return v_sums
  })
  v_write_release_checksums.val = @bridge.value((v_root_path : @bridge.V) => {
    @bridge.promise(() => {
      let v_inspected : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_inspect_release.val, [v_root_path]),
      )
      let v_checksum_path : @bridge.V = @bridge.checked_call(
        @bridge.get(bindings, "path"),
        "join",
        [
          @bridge.get(@bridge.get(v_inspected, "root"), "absolute"),
          @bridge.value("SHA256SUMS"),
        ],
      )
      match
        @bridge.attempt_async(() => {
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "access"), [
              v_checksum_path,
            ]),
          )
          |> ignore
          @bridge.checked_invoke(v_reject.val, [
            @bridge.get(v_release_exit.val, "immutable"),
            @bridge.value("SHA256SUMS already exists; refusing overwrite"),
          ])
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          if @bridge.truth(
              @bridge.call(
                @bridge.get(v__release_contract_error.val, "prototype"),
                "isPrototypeOf",
                [v_error],
              ),
            ) {
            return @bridge.invalid(v_error)
          }
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_error, "code"),
                  @bridge.value("ENOENT"),
                ),
              ),
            ) {
            @bridge.checked_invoke(v_reject.val, [
              @bridge.get(v_release_exit.val, "immutable"),
              @bridge.value(
                "cannot establish checksum freshness: " +
                @bridge.text(@bridge.get(v_error, "message")) +
                "",
              ),
            ])
            |> ignore
          }
        }
      }
      let v_lines : @bridge.V = @bridge.checked_call(
        @bridge.checked_call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.checked_call(
                  @bridge.get(v_inspected, "declared"),
                  "entries",
                  [],
                ),
              ]),
            ]),
          ),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_10744 : @bridge.V = arg_0
              let v_relative : @bridge.V = @bridge.get(group_10744, "0")
              let v_digest : @bridge.V = @bridge.get(group_10744, "1")
              @bridge.value(
                "" +
                @bridge.text(v_digest) +
                "  " +
                @bridge.text(v_relative) +
                "",
              )
            }),
          ],
        ),
        "sort",
        [v_compare_text.val],
      )
      let v_temporary : @bridge.V = @bridge.value(
        "" +
        @bridge.text(v_checksum_path) +
        ".tmp-" +
        @bridge.text(@bridge.get(@bridge.global("process"), "pid")) +
        "",
      )
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
          v_temporary,
          @bridge.value(
            "" +
            @bridge.text(
              @bridge.checked_call(v_lines, "join", [@bridge.value("\n")]),
            ) +
            "\n",
          ),
          @bridge.object([
            ("flag", @bridge.value("wx")),
            ("mode", @bridge.value(420)),
          ]),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "rename"), [
          v_temporary, v_checksum_path,
        ]),
      )
      |> ignore
      return {
        let object_11009 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_11009, v_inspected,
        ])
        |> ignore
        @bridge.put(
          object_11009,
          "checksumCount",
          @bridge.get(v_lines, "length"),
        )
        |> ignore
        object_11009
      }
    })
  })
  v_verify_release.val = @bridge.value((v_root_path : @bridge.V) => {
    @bridge.promise(() => {
      let v_inspected : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_inspect_release.val, [v_root_path]),
      )
      let mut v_text : @bridge.V = @bridge.missing
      match
        @bridge.attempt_async(() => {
          ({
            v_text = @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
                  @bridge.get(@bridge.get(v_inspected, "root"), "absolute"),
                  @bridge.value("SHA256SUMS"),
                ]),
                @bridge.value("utf8"),
              ]),
            )
            v_text
          })
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) =>
          @bridge.checked_invoke(v_reject.val, [
            @bridge.get(v_release_exit.val, "missing"),
            @bridge.value("missing SHA256SUMS"),
          ])
          |> ignore
      }
      let v_sums : @bridge.V = @bridge.checked_invoke(v_parse_checksums.val, [
        v_text,
      ])
      for item_11393 in @bridge.entries(@bridge.get(v_inspected, "declared")) {
        let group_11404 : @bridge.V = item_11393
        let v_relative : @bridge.V = @bridge.get(group_11404, "0")
        let v_digest : @bridge.V = @bridge.get(group_11404, "1")
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.checked_call(v_sums, "get", [v_relative]),
                v_digest,
              ),
            ),
          ) {
          @bridge.checked_invoke(v_reject.val, [
            @bridge.get(v_release_exit.val, "drift"),
            @bridge.value(
              "missing or drifting checksum: " + @bridge.text(v_relative) + "",
            ),
          ])
          |> ignore
        }
      }
      for
        item_11579 in @bridge.entries(@bridge.checked_call(v_sums, "keys", [])) {
        let v_relative : @bridge.V = item_11579
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(
                  @bridge.get(v_inspected, "declared"),
                  "has",
                  [v_relative],
                ),
              ),
            ),
          ) {
          @bridge.checked_invoke(v_reject.val, [
            @bridge.get(v_release_exit.val, "drift"),
            @bridge.value(
              "extra checksum entry: " + @bridge.text(v_relative) + "",
            ),
          ])
          |> ignore
        }
      }
      return {
        let object_11751 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_11751, v_inspected,
        ])
        |> ignore
        @bridge.put(object_11751, "checksumCount", @bridge.get(v_sums, "size"))
        |> ignore
        object_11751
      }
    })
  })
  v_cli.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_args : @bridge.V = @bridge.checked_call(
        @bridge.get(@bridge.global("process"), "argv"),
        "slice",
        [@bridge.value(2)],
      )
      let v_write : @bridge.V = @bridge.value(
        @bridge.equal(
          @bridge.get(v_args, @bridge.text(@bridge.value(0))),
          @bridge.value("--write-checksums"),
        ),
      )
      let v_root : @bridge.V = if @bridge.truth(v_write) {
        @bridge.get(v_args, @bridge.text(@bridge.value(1)))
      } else {
        @bridge.get(v_args, @bridge.text(@bridge.value(0)))
      }
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_root)), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_args, "length"),
                if @bridge.truth(v_write) {
                  @bridge.value(2)
                } else {
                  @bridge.value(1)
                },
              ),
            )
          }),
        ) {
        @bridge.checked_invoke(v_reject.val, [
          @bridge.get(v_release_exit.val, "usage"),
          @bridge.value(
            "usage: verify_release.mjs [--write-checksums] RELEASE_ROOT",
          ),
        ])
        |> ignore
      }
      let v_result : @bridge.V = if @bridge.truth(v_write) {
        @bridge.resolve(
          @bridge.checked_invoke(v_write_release_checksums.val, [v_root]),
        )
      } else {
        @bridge.resolve(@bridge.checked_invoke(v_verify_release.val, [v_root]))
      }
      let v_verb : @bridge.V = if @bridge.truth(v_write) {
        @bridge.value("wrote and checked")
      } else {
        @bridge.value("verified")
      }
      @bridge.checked_call(
        @bridge.get(@bridge.global("process"), "stdout"),
        "write",
        [
          @bridge.value(
            "" +
            @bridge.text(v_verb) +
            " " +
            @bridge.text(@bridge.get(v_result, "checksumCount")) +
            " files for " +
            @bridge.text(@bridge.get(v_result, "version")) +
            " (" +
            @bridge.text(@bridge.get(v_result, "channel")) +
            ")\n",
          ),
        ],
      )
      |> ignore
      @bridge.missing
    })
  })
  v_release_exit.val = @bridge.call(@bridge.global("Object"), "freeze", [
    @bridge.object([
      ("usage", @bridge.value(64)),
      ("malformed", @bridge.value(65)),
      ("unsafe", @bridge.value(66)),
      ("missing", @bridge.value(67)),
      ("drift", @bridge.value(68)),
      ("immutable", @bridge.value(69)),
    ]),
  ])
  v__release_contract_error.val = @bridge.factory(
    arguments => {
      let instance_381 = @bridge.inherit_instance(
        @bridge.global("Error"),
        @bridge.invoke(
          @bridge.value((_v_code : @bridge.V, v_message : @bridge.V) => {
            @bridge.list([v_message])
          }),
          arguments,
        ),
      )
      @bridge.invoke(
        @bridge.value((v_code : @bridge.V, _v_message : @bridge.V) => {
          @bridge.put(
            instance_381,
            "name",
            @bridge.value("ReleaseContractError"),
          )
          |> ignore
          @bridge.put(instance_381, "exitCode", v_code) |> ignore
          @bridge.missing
        }),
        arguments,
      )
      |> ignore
      instance_381
    },
    base=@bridge.global("Error"),
  )
  let v_invoked_path : @bridge.V = if @bridge.truth(
      @bridge.get(
        @bridge.get(@bridge.global("process"), "argv"),
        @bridge.text(@bridge.value(1)),
      ),
    ) {
    @bridge.get(
      @bridge.invoke(@bridge.get(bindings, "pathToFileURL"), [
        @bridge.call(@bridge.get(bindings, "path"), "resolve", [
          @bridge.get(
            @bridge.get(@bridge.global("process"), "argv"),
            @bridge.text(@bridge.value(1)),
          ),
        ]),
      ]),
      "href",
    )
  } else {
    @bridge.value("")
  }
  if @bridge.truth(
      @bridge.value(
        @bridge.equal(
          @bridge.get(@bridge.get(bindings, "meta"), "url"),
          v_invoked_path,
        ),
      ),
    ) {
    @bridge.call(@bridge.invoke(v_cli.val, []), "catch", [
      @bridge.value((v_error : @bridge.V) => {
        let v_code : @bridge.V = if @bridge.truth(
            @bridge.call(
              @bridge.get(v__release_contract_error.val, "prototype"),
              "isPrototypeOf",
              [v_error],
            ),
          ) {
          @bridge.get(v_error, "exitCode")
        } else {
          @bridge.get(v_release_exit.val, "malformed")
        }
        @bridge.call(
          @bridge.get(@bridge.global("process"), "stderr"),
          "write",
          [
            @bridge.value(
              "release verifier: " +
              @bridge.text(@bridge.get(v_error, "message")) +
              "\n",
            ),
          ],
        )
        |> ignore
        @bridge.call(@bridge.global("process"), "exit", [v_code]) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
  }
  @bridge.object([
    ("releaseExit", v_release_exit.val),
    ("ReleaseContractError", v__release_contract_error.val),
    ("requirePortablePath", v_require_portable_path.val),
    ("writeReleaseChecksums", v_write_release_checksums.val),
    ("verifyRelease", v_verify_release.val),
  ])
}
