///|
/// scripts/phase9_release.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_exit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fail : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_object : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_string : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sha : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_portable : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_version_for_channel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_required_environment : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_json_file : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_digest : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_write_fresh : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_run : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_command_identity : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_command_channel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_command_validate_channel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_command_sign_metadata : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_credentialed_command_plan : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reconcile_release : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_command_credentialed : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_command_plan : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_main : Ref[@bridge.V] = Ref(@bridge.missing)
  v_fail.val = @bridge.value((v_code : @bridge.V, v_message : @bridge.V) => {
    let v_error : @bridge.V = @bridge.construct(@bridge.global("Error"), [
      v_message,
    ])
    @bridge.put(v_error, "exitCode", v_code) |> ignore
    return @bridge.throw_error(v_error)
  })
  v_object.val = @bridge.value((v_value : @bridge.V, v_label : @bridge.V) => {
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
      @bridge.invoke(v_fail.val, [
        @bridge.get(v_exit.val, "invalid"),
        @bridge.value("" + @bridge.text(v_label) + " must be an object"),
      ])
      |> ignore
    }
    return v_value
  })
  v_string.val = @bridge.value((v_value : @bridge.V, v_label : @bridge.V) => {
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
      @bridge.invoke(v_fail.val, [
        @bridge.get(v_exit.val, "invalid"),
        @bridge.value(
          "" + @bridge.text(v_label) + " must be a non-empty string",
        ),
      ])
      |> ignore
    }
    return v_value
  })
  v_sha.val = @bridge.value((v_value : @bridge.V, v_label : @bridge.V) => {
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
      @bridge.invoke(v_fail.val, [
        @bridge.get(v_exit.val, "invalid"),
        @bridge.value(
          "" + @bridge.text(v_label) + " must be a lowercase SHA-256",
        ),
      ])
      |> ignore
    }
    return v_value
  })
  v_portable.val = @bridge.value((v_value : @bridge.V, v_label : @bridge.V) => {
    @bridge.invoke(v_string.val, [v_value, v_label]) |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.call(v_value, "includes", [@bridge.value("\\")]),
              () => {
                @bridge.call(v_value, "includes", [@bridge.value("\u{0000}")])
              },
            ),
            () => {
              @bridge.call(
                @bridge.get(@bridge.get(bindings, "path"), "posix"),
                "isAbsolute",
                [v_value],
              )
            },
          ),
          () => {
            @bridge.call(
              @bridge.call(v_value, "split", [@bridge.value("/")]),
              "some",
              [
                @bridge.value((v_part : @bridge.V) => {
                  @bridge.alternative(
                    @bridge.alternative(@bridge.value(!@bridge.truth(v_part)), () => {
                      @bridge.value(@bridge.equal(v_part, @bridge.value(".")))
                    }),
                    () => {
                      @bridge.value(@bridge.equal(v_part, @bridge.value("..")))
                    },
                  )
                }),
              ],
            )
          },
        ),
      ) {
      @bridge.invoke(v_fail.val, [
        @bridge.get(v_exit.val, "unsafe"),
        @bridge.value(
          "" + @bridge.text(v_label) + " must be a safe portable path",
        ),
      ])
      |> ignore
    }
    return v_value
  })
  v_version_for_channel.val = @bridge.value((
    v_version : @bridge.V,
    v_channel : @bridge.V,
  ) => {
    @bridge.invoke(v_string.val, [v_version, @bridge.value("version")])
    |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_channel, @bridge.value("preview"))),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("^\\d+\\.\\d+\\.\\d+-preview\\.\\d+$"),
                    @bridge.value(""),
                  ]),
                  "test",
                  [v_version],
                ),
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_fail.val, [
        @bridge.get(v_exit.val, "invalid"),
        @bridge.value(
          "preview channel requires MAJOR.MINOR.PATCH-preview.NUMBER",
        ),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_channel, @bridge.value("stable"))),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("^\\d+\\.\\d+\\.\\d+$"),
                    @bridge.value(""),
                  ]),
                  "test",
                  [v_version],
                ),
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_fail.val, [
        @bridge.get(v_exit.val, "invalid"),
        @bridge.value("stable channel requires MAJOR.MINOR.PATCH"),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(!@bridge.equal(v_channel, @bridge.value("preview"))),
          () => {
            @bridge.value(!@bridge.equal(v_channel, @bridge.value("stable")))
          },
        ),
      ) {
      @bridge.invoke(v_fail.val, [
        @bridge.get(v_exit.val, "invalid"),
        @bridge.value("channel must be stable or preview"),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_required_environment.val = @bridge.value((v_name : @bridge.V) => {
    let v_value : @bridge.V = @bridge.get(
      @bridge.get(@bridge.global("process"), "env"),
      @bridge.text(v_name),
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_value))) {
      @bridge.invoke(v_fail.val, [
        @bridge.get(v_exit.val, "missing"),
        @bridge.value(
          "protected environment input " + @bridge.text(v_name) + " is required",
        ),
      ])
      |> ignore
    }
    return v_value
  })
  v_json_file.val = @bridge.value((v_file : @bridge.V) => {
    @bridge.promise(() => {
      match
        @bridge.attempt_async(() => {
          return Some(
            @bridge.checked_invoke(v_object.val, [
              @bridge.checked_call(@bridge.global("JSON"), "parse", [
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                    v_file,
                    @bridge.value("utf8"),
                  ]),
                ),
              ]),
              @bridge.checked_call(@bridge.get(bindings, "path"), "basename", [
                v_file,
              ]),
            ]),
          )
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
            @bridge.checked_invoke(v_fail.val, [
              @bridge.get(v_exit.val, "missing"),
              @bridge.value("missing " + @bridge.text(v_file) + ""),
            ])
            |> ignore
          }
          if @bridge.truth(@bridge.get(v_error, "exitCode")) {
            return @bridge.invalid(v_error)
          }
          @bridge.checked_invoke(v_fail.val, [
            @bridge.get(v_exit.val, "invalid"),
            @bridge.value(
              "" +
              @bridge.text(v_file) +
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
  v_digest.val = @bridge.value((v_file : @bridge.V) => {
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
  v_write_fresh.val = @bridge.value((v_file : @bridge.V, v_value : @bridge.V) => {
    @bridge.promise(() => {
      match
        @bridge.attempt_async(() => {
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "stat"), [v_file]),
          )
          |> ignore
          @bridge.checked_invoke(v_fail.val, [
            @bridge.get(v_exit.val, "immutable"),
            @bridge.value("refusing overwrite: " + @bridge.text(v_file) + ""),
          ])
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_error, "code"),
                  @bridge.value("ENOENT"),
                ),
              ),
            ) {
            return @bridge.invalid(v_error)
          }
        }
      }
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "mkdir"), [
          @bridge.checked_call(@bridge.get(bindings, "path"), "dirname", [
            v_file,
          ]),
          @bridge.object([("recursive", @bridge.value(true))]),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
          v_file,
          v_value,
          @bridge.object([
            ("flag", @bridge.value("wx")),
            ("mode", @bridge.value(384)),
          ]),
        ]),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_run.val = @bridge.value((
    v_command : @bridge.V,
    v_args : @bridge.V,
    v_label : @bridge.V,
  ) => {
    let v_result : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "spawnSync"),
      [v_command, v_args, @bridge.object([("stdio", @bridge.value("inherit"))])],
    )
    if @bridge.truth(@bridge.get(v_result, "error")) {
      @bridge.invoke(v_fail.val, [
        @bridge.get(v_exit.val, "missing"),
        @bridge.value(
          "" +
          @bridge.text(v_label) +
          ": " +
          @bridge.text(@bridge.get(@bridge.get(v_result, "error"), "message")) +
          "",
        ),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_result, "status"), @bridge.value(0)),
        ),
      ) {
      @bridge.invoke(v_fail.val, [
        @bridge.get(v_exit.val, "invalid"),
        @bridge.value(
          "" +
          @bridge.text(v_label) +
          " exited " +
          @bridge.text(@bridge.get(v_result, "status")) +
          "",
        ),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_command_identity.val = @bridge.value((v_args : @bridge.V) => {
    @bridge.promise(() => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(@bridge.get(v_args, "length"), @bridge.value(4)),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_args, @bridge.text(@bridge.value(0))),
                    @bridge.value("--root"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_args, @bridge.text(@bridge.value(2))),
                  @bridge.value("--source-commit"),
                ),
              )
            },
          ),
        ) {
        @bridge.checked_invoke(v_fail.val, [
          @bridge.get(v_exit.val, "usage"),
          @bridge.value("identity --root DIR --source-commit COMMIT"),
        ])
        |> ignore
      }
      let v_root : @bridge.V = @bridge.checked_call(
        @bridge.get(bindings, "path"),
        "resolve",
        [@bridge.get(v_args, @bridge.text(@bridge.value(1)))],
      )
      let v_manifest_path : @bridge.V = @bridge.checked_call(
        @bridge.get(bindings, "path"),
        "join",
        [v_root, @bridge.value("release-manifest.json")],
      )
      let v_manifest : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_json_file.val, [v_manifest_path]),
      )
      let v_updates_path : @bridge.V = @bridge.checked_call(
        @bridge.get(bindings, "path"),
        "join",
        [
          v_root,
          @bridge.checked_invoke(v_portable.val, [
            @bridge.get(v_manifest, "update_manifest"),
            @bridge.value("manifest.update_manifest"),
          ]),
        ],
      )
      let v_updates : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_json_file.val, [v_updates_path]),
      )
      @bridge.checked_invoke(v_version_for_channel.val, [
        @bridge.get(v_manifest, "version"),
        @bridge.get(v_manifest, "channel"),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_updates, "version"),
                @bridge.get(v_manifest, "version"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_updates, "channel"),
                  @bridge.get(v_manifest, "channel"),
                ),
              )
            },
          ),
        ) {
        @bridge.checked_invoke(v_fail.val, [
          @bridge.get(v_exit.val, "drift"),
          @bridge.value("release and update manifest identity mismatch"),
        ])
        |> ignore
      }
      let v_identity : @bridge.V = @bridge.object([
        ("kind", @bridge.value("moondesk-release-identity.v1")),
        ("product", @bridge.value("MoonDesk")),
        ("version", @bridge.get(v_manifest, "version")),
        ("channel", @bridge.get(v_manifest, "channel")),
        (
          "source_commit",
          @bridge.checked_invoke(v_string.val, [
            @bridge.get(v_args, @bridge.text(@bridge.value(3))),
            @bridge.value("source commit"),
          ]),
        ),
        ("release_manifest", @bridge.value("release-manifest.json")),
        (
          "release_manifest_sha256",
          @bridge.resolve(
            @bridge.checked_invoke(v_digest.val, [v_manifest_path]),
          ),
        ),
        ("update_manifest", @bridge.get(v_manifest, "update_manifest")),
        (
          "update_manifest_sha256",
          @bridge.resolve(
            @bridge.checked_invoke(v_digest.val, [v_updates_path]),
          ),
        ),
      ])
      @bridge.resolve(
        @bridge.checked_invoke(v_write_fresh.val, [
          @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
            v_root,
            @bridge.value("release-identity.json"),
          ]),
          @bridge.value(
            "" +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_identity,
                @bridge.null_value,
                @bridge.value(2),
              ]),
            ) +
            "\n",
          ),
        ]),
      )
      |> ignore
      @bridge.checked_call(@bridge.global("console"), "log", [
        @bridge.value(
          "release identity written: " +
          @bridge.text(@bridge.get(v_identity, "version")) +
          " " +
          @bridge.text(@bridge.get(v_identity, "channel")) +
          "",
        ),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_command_channel.val = @bridge.value((v_args : @bridge.V) => {
    @bridge.promise(() => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_args, "length"),
                      @bridge.value(8),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_args, @bridge.text(@bridge.value(0))),
                        @bridge.value("--release-root"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_args, @bridge.text(@bridge.value(2))),
                      @bridge.value("--channel"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_args, @bridge.text(@bridge.value(4))),
                    @bridge.value("--targets"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_args, @bridge.text(@bridge.value(6))),
                  @bridge.value("--out"),
                ),
              )
            },
          ),
        ) {
        @bridge.checked_invoke(v_fail.val, [
          @bridge.get(v_exit.val, "usage"),
          @bridge.value(
            "channel --release-root DIR --channel stable|preview --targets FILE --out FILE",
          ),
        ])
        |> ignore
      }
      let v_release_root : @bridge.V = @bridge.checked_call(
        @bridge.get(bindings, "path"),
        "resolve",
        [@bridge.get(v_args, @bridge.text(@bridge.value(1)))],
      )
      let v_channel : @bridge.V = @bridge.get(
        v_args,
        @bridge.text(@bridge.value(3)),
      )
      let v_targets : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_json_file.val, [
          @bridge.checked_call(@bridge.get(bindings, "path"), "resolve", [
            @bridge.get(v_args, @bridge.text(@bridge.value(5))),
          ]),
        ]),
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_targets, "kind"),
                        @bridge.value("moondesk-supported-targets.v1"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_targets, "platform"),
                          @bridge.value("macos"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_call(
                          @bridge.construct(@bridge.global("RegExp"), [
                            @bridge.value("^\\d+\\.\\d+$"),
                            @bridge.value(""),
                          ]),
                          "test",
                          [@bridge.get(v_targets, "minimum_macos")],
                        ),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_call(@bridge.global("Array"), "isArray", [
                        @bridge.get(v_targets, "architectures"),
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.get(v_targets, "architectures"),
                      "length",
                    ),
                    @bridge.value(0),
                  ),
                )
              },
            ),
            () => {
              @bridge.checked_call(
                @bridge.get(v_targets, "architectures"),
                "some",
                [
                  @bridge.value((v_value : @bridge.V) => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(
                          @bridge.construct(@bridge.global("RegExp"), [
                            @bridge.value("^[a-z0-9_]+$"),
                            @bridge.value(""),
                          ]),
                          "test",
                          [v_value],
                        ),
                      ),
                    )
                  }),
                ],
              )
            },
          ),
        ) {
        @bridge.checked_invoke(v_fail.val, [
          @bridge.get(v_exit.val, "invalid"),
          @bridge.value("supported target policy is invalid"),
        ])
        |> ignore
      }
      let v_identity : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_json_file.val, [
          @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
            v_release_root,
            @bridge.value("release-identity.json"),
          ]),
        ]),
      )
      let v_manifest_path : @bridge.V = @bridge.checked_call(
        @bridge.get(bindings, "path"),
        "join",
        [v_release_root, @bridge.value("release-manifest.json")],
      )
      let v_manifest : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_json_file.val, [v_manifest_path]),
      )
      @bridge.checked_invoke(v_version_for_channel.val, [
        @bridge.get(v_identity, "version"),
        v_channel,
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(@bridge.get(v_identity, "channel"), v_channel),
          ),
        ) {
        @bridge.checked_invoke(v_fail.val, [
          @bridge.get(v_exit.val, "drift"),
          @bridge.value("requested channel differs from release identity"),
        ])
        |> ignore
      }
      let v_update_manifest : @bridge.V = @bridge.checked_invoke(
        v_portable.val,
        [
          @bridge.get(v_identity, "update_manifest"),
          @bridge.value("identity.update_manifest"),
        ],
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_manifest, "update_manifest"),
              v_update_manifest,
            ),
          ),
        ) {
        @bridge.checked_invoke(v_fail.val, [
          @bridge.get(v_exit.val, "drift"),
          @bridge.value("release identity update manifest mismatch"),
        ])
        |> ignore
      }
      let v_updates_path : @bridge.V = @bridge.checked_call(
        @bridge.get(bindings, "path"),
        "join",
        [v_release_root, v_update_manifest],
      )
      let v_updates : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_json_file.val, [v_updates_path]),
      )
      if @bridge.truth(
          {
            let check_0 = @bridge.value(
              !@bridge.equal(
                @bridge.checked_invoke(v_sha.val, [
                  @bridge.get(v_identity, "release_manifest_sha256"),
                  @bridge.value("identity.release_manifest_sha256"),
                ]),
                @bridge.resolve(
                  @bridge.checked_invoke(v_digest.val, [v_manifest_path]),
                ),
              ),
            )
            if @bridge.truth(check_0) {
              check_0
            } else {
              @bridge.value(
                !@bridge.equal(
                  @bridge.checked_invoke(v_sha.val, [
                    @bridge.get(v_identity, "update_manifest_sha256"),
                    @bridge.value("identity.update_manifest_sha256"),
                  ]),
                  @bridge.resolve(
                    @bridge.checked_invoke(v_digest.val, [v_updates_path]),
                  ),
                ),
              )
            }
          },
        ) {
        @bridge.checked_invoke(v_fail.val, [
          @bridge.get(v_exit.val, "drift"),
          @bridge.value("release identity digest drift"),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_updates, "version"),
                @bridge.get(v_identity, "version"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(@bridge.get(v_updates, "channel"), v_channel),
              )
            },
          ),
        ) {
        @bridge.checked_invoke(v_fail.val, [
          @bridge.get(v_exit.val, "drift"),
          @bridge.value(
            "release identity and update manifest identity mismatch",
          ),
        ])
        |> ignore
      }
      let v_metadata : @bridge.V = @bridge.object([
        ("kind", @bridge.value("moondesk-update-channel.v1")),
        ("channel", v_channel),
        ("version", @bridge.get(v_identity, "version")),
        (
          "compatibility",
          @bridge.object([
            ("platform", @bridge.get(v_targets, "platform")),
            ("architectures", @bridge.get(v_targets, "architectures")),
            ("minimum_macos", @bridge.get(v_targets, "minimum_macos")),
          ]),
        ),
        ("hosted", @bridge.value(false)),
        ("release_identity", @bridge.value("release-identity.json")),
        (
          "release_identity_sha256",
          @bridge.resolve(
            @bridge.checked_invoke(v_digest.val, [
              @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
                v_release_root,
                @bridge.value("release-identity.json"),
              ]),
            ]),
          ),
        ),
        ("update_manifest", @bridge.get(v_identity, "update_manifest")),
        (
          "update_manifest_sha256",
          @bridge.checked_invoke(v_sha.val, [
            @bridge.get(v_identity, "update_manifest_sha256"),
            @bridge.value("identity.update_manifest_sha256"),
          ]),
        ),
        ("artifacts", @bridge.get(v_updates, "artifacts")),
        (
          "rollback",
          @bridge.value(
            "Install the preceding immutable release after preserving user libraries and settings; never downgrade user data without a tested migration path.",
          ),
        ),
      ])
      @bridge.resolve(
        @bridge.checked_invoke(v_write_fresh.val, [
          @bridge.checked_call(@bridge.get(bindings, "path"), "resolve", [
            @bridge.get(v_args, @bridge.text(@bridge.value(7))),
          ]),
          @bridge.value(
            "" +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_metadata,
                @bridge.null_value,
                @bridge.value(2),
              ]),
            ) +
            "\n",
          ),
        ]),
      )
      |> ignore
      @bridge.checked_call(@bridge.global("console"), "log", [
        @bridge.value(
          "channel metadata written without hosting claim: " +
          @bridge.text(@bridge.get(v_args, @bridge.text(@bridge.value(7)))) +
          "",
        ),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_command_validate_channel.val = @bridge.value((v_args : @bridge.V) => {
    @bridge.promise(() => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(@bridge.get(v_args, "length"), @bridge.value(1)),
          ),
        ) {
        @bridge.checked_invoke(v_fail.val, [
          @bridge.get(v_exit.val, "usage"),
          @bridge.value("validate-channel FILE"),
        ])
        |> ignore
      }
      let v_metadata : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_json_file.val, [
          @bridge.checked_call(@bridge.get(bindings, "path"), "resolve", [
            @bridge.get(v_args, @bridge.text(@bridge.value(0))),
          ]),
        ]),
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_metadata, "kind"),
              @bridge.value("moondesk-update-channel.v1"),
            ),
          ),
        ) {
        @bridge.checked_invoke(v_fail.val, [
          @bridge.get(v_exit.val, "invalid"),
          @bridge.value("unexpected channel metadata kind"),
        ])
        |> ignore
      }
      @bridge.checked_invoke(v_version_for_channel.val, [
        @bridge.get(v_metadata, "version"),
        @bridge.get(v_metadata, "channel"),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_metadata, "hosted"),
              @bridge.value(false),
            ),
          ),
        ) {
        @bridge.checked_invoke(v_fail.val, [
          @bridge.get(v_exit.val, "invalid"),
          @bridge.value(
            "repository-local channel metadata must not claim hosting",
          ),
        ])
        |> ignore
      }
      @bridge.checked_invoke(v_sha.val, [
        @bridge.get(v_metadata, "release_identity_sha256"),
        @bridge.value("release identity digest"),
      ])
      |> ignore
      @bridge.checked_invoke(v_sha.val, [
        @bridge.get(v_metadata, "update_manifest_sha256"),
        @bridge.value("update manifest digest"),
      ])
      |> ignore
      @bridge.checked_invoke(v_object.val, [
        @bridge.get(v_metadata, "compatibility"),
        @bridge.value("compatibility"),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(@bridge.global("Array"), "isArray", [
                  @bridge.get(v_metadata, "artifacts"),
                ]),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_metadata, "artifacts"), "length"),
                  @bridge.value(0),
                ),
              )
            },
          ),
        ) {
        @bridge.checked_invoke(v_fail.val, [
          @bridge.get(v_exit.val, "invalid"),
          @bridge.value("channel artifacts must be non-empty"),
        ])
        |> ignore
      }
      for
        item_7610 in @bridge.entries(
          @bridge.checked_call(
            @bridge.get(v_metadata, "artifacts"),
            "entries",
            [],
          ),
        ) {
        let group_7621 : @bridge.V = item_7610
        let v_index : @bridge.V = @bridge.get(group_7621, "0")
        let v_artifact : @bridge.V = @bridge.get(group_7621, "1")
        @bridge.checked_invoke(v_object.val, [
          v_artifact,
          @bridge.value("artifacts[" + @bridge.text(v_index) + "]"),
        ])
        |> ignore
        @bridge.checked_invoke(v_portable.val, [
          @bridge.get(v_artifact, "path"),
          @bridge.value("artifacts[" + @bridge.text(v_index) + "].path"),
        ])
        |> ignore
        @bridge.checked_invoke(v_sha.val, [
          @bridge.get(v_artifact, "sha256"),
          @bridge.value("artifacts[" + @bridge.text(v_index) + "].sha256"),
        ])
        |> ignore
      }
      @bridge.checked_call(@bridge.global("console"), "log", [
        @bridge.value(
          "channel metadata verified: " +
          @bridge.text(@bridge.get(v_metadata, "channel")) +
          " " +
          @bridge.text(@bridge.get(v_metadata, "version")) +
          "",
        ),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_command_sign_metadata.val = @bridge.value((v_args : @bridge.V) => {
    @bridge.promise(() => {
      let v_key : Ref[@bridge.V] = Ref(@bridge.missing)
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(@bridge.get(v_args, "length"), @bridge.value(4)),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_args, @bridge.text(@bridge.value(0))),
                    @bridge.value("--input"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_args, @bridge.text(@bridge.value(2))),
                  @bridge.value("--out"),
                ),
              )
            },
          ),
        ) {
        @bridge.checked_invoke(v_fail.val, [
          @bridge.get(v_exit.val, "usage"),
          @bridge.value("sign-metadata --input FILE --out FILE"),
        ])
        |> ignore
      }
      v_key.val = @bridge.checked_invoke(
        @bridge.get(bindings, "createPrivateKey"),
        [
          @bridge.object([
            (
              "key",
              @bridge.resolve(
                @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                  @bridge.checked_invoke(v_required_environment.val, [
                    @bridge.value("MOONDESK_UPDATE_PRIVATE_KEY_FILE"),
                  ]),
                ]),
              ),
            ),
            (
              "passphrase",
              @bridge.get(
                @bridge.get(@bridge.global("process"), "env"),
                "MOONDESK_UPDATE_PRIVATE_KEY_PASSPHRASE",
              ),
            ),
          ]),
        ],
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_key.val, "asymmetricKeyType"),
              @bridge.value("ed25519"),
            ),
          ),
        ) {
        @bridge.checked_invoke(v_fail.val, [
          @bridge.get(v_exit.val, "invalid"),
          @bridge.value("update signing key must be Ed25519"),
        ])
        |> ignore
      }
      let v_input : @bridge.V = @bridge.checked_call(
        @bridge.get(bindings, "path"),
        "resolve",
        [@bridge.get(v_args, @bridge.text(@bridge.value(1)))],
      )
      let v_payload : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [v_input]),
      )
      let v_envelope : @bridge.V = @bridge.object([
        ("kind", @bridge.value("moondesk-update-signature.v1")),
        ("algorithm", @bridge.value("Ed25519")),
        (
          "payload",
          @bridge.checked_call(@bridge.get(bindings, "path"), "basename", [
            v_input,
          ]),
        ),
        (
          "payload_sha256",
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_invoke(@bridge.get(bindings, "createHash"), [
                @bridge.value("sha256"),
              ]),
              "update",
              [v_payload],
            ),
            "digest",
            [@bridge.value("hex")],
          ),
        ),
        (
          "signature_base64",
          @bridge.checked_call(
            @bridge.checked_invoke(@bridge.get(bindings, "sign"), [
              @bridge.null_value,
              v_payload,
              v_key.val,
            ]),
            "toString",
            [@bridge.value("base64")],
          ),
        ),
      ])
      @bridge.resolve(
        @bridge.checked_invoke(v_write_fresh.val, [
          @bridge.checked_call(@bridge.get(bindings, "path"), "resolve", [
            @bridge.get(v_args, @bridge.text(@bridge.value(3))),
          ]),
          @bridge.value(
            "" +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_envelope,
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
  v_credentialed_command_plan.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_8815 : @bridge.V = arg_0
    let v_app : @bridge.V = @bridge.get(group_8815, "app")
    let v_upload_archive : @bridge.V = @bridge.get(group_8815, "uploadArchive")
    let v_archive : @bridge.V = @bridge.get(group_8815, "archive")
    let v_dmg : @bridge.V = @bridge.get(group_8815, "dmg")
    let v_identity : @bridge.V = @bridge.get(group_8815, "identity")
    let v_profile : @bridge.V = @bridge.get(group_8815, "profile")
    let v_entitlements : @bridge.V = @bridge.get(group_8815, "entitlements")
    return @bridge.list([
      @bridge.list([
        @bridge.value("codesign"),
        @bridge.list([
          @bridge.value("--force"),
          @bridge.value("--deep"),
          @bridge.value("--options"),
          @bridge.value("runtime"),
          @bridge.value("--timestamp"),
          @bridge.value("--entitlements"),
          v_entitlements,
          @bridge.value("--sign"),
          v_identity,
          v_app,
        ]),
        @bridge.value("Developer ID signing"),
      ]),
      @bridge.list([
        @bridge.value("codesign"),
        @bridge.list([
          @bridge.value("--verify"),
          @bridge.value("--deep"),
          @bridge.value("--strict"),
          v_app,
        ]),
        @bridge.value("app signature verification"),
      ]),
      @bridge.list([
        @bridge.value("ditto"),
        @bridge.list([
          @bridge.value("-c"),
          @bridge.value("-k"),
          @bridge.value("--keepParent"),
          v_app,
          v_upload_archive,
        ]),
        @bridge.value("temporary app notary upload creation"),
      ]),
      @bridge.list([
        @bridge.value("xcrun"),
        @bridge.list([
          @bridge.value("notarytool"),
          @bridge.value("submit"),
          v_upload_archive,
          @bridge.value("--keychain-profile"),
          v_profile,
          @bridge.value("--wait"),
        ]),
        @bridge.value("app notarization"),
      ]),
      @bridge.list([
        @bridge.value("xcrun"),
        @bridge.list([@bridge.value("stapler"), @bridge.value("staple"), v_app]),
        @bridge.value("app stapling"),
      ]),
      @bridge.list([
        @bridge.value("xcrun"),
        @bridge.list([
          @bridge.value("stapler"),
          @bridge.value("validate"),
          v_app,
        ]),
        @bridge.value("app staple validation"),
      ]),
      @bridge.list([
        @bridge.value("ditto"),
        @bridge.list([
          @bridge.value("-c"),
          @bridge.value("-k"),
          @bridge.value("--keepParent"),
          v_app,
          v_archive,
        ]),
        @bridge.value("distributed ZIP creation from stapled app"),
      ]),
      @bridge.list([
        @bridge.value("hdiutil"),
        @bridge.list([
          @bridge.value("create"),
          @bridge.value("-volname"),
          @bridge.value("MoonDesk"),
          @bridge.value("-srcfolder"),
          v_app,
          @bridge.value("-ov"),
          @bridge.value("-format"),
          @bridge.value("UDZO"),
          v_dmg,
        ]),
        @bridge.value("DMG creation from stapled app"),
      ]),
      @bridge.list([
        @bridge.value("codesign"),
        @bridge.list([
          @bridge.value("--force"),
          @bridge.value("--timestamp"),
          @bridge.value("--sign"),
          v_identity,
          v_dmg,
        ]),
        @bridge.value("DMG signing"),
      ]),
      @bridge.list([
        @bridge.value("xcrun"),
        @bridge.list([
          @bridge.value("notarytool"),
          @bridge.value("submit"),
          v_dmg,
          @bridge.value("--keychain-profile"),
          v_profile,
          @bridge.value("--wait"),
        ]),
        @bridge.value("DMG notarization"),
      ]),
      @bridge.list([
        @bridge.value("xcrun"),
        @bridge.list([@bridge.value("stapler"), @bridge.value("staple"), v_dmg]),
        @bridge.value("DMG stapling"),
      ]),
      @bridge.list([
        @bridge.value("xcrun"),
        @bridge.list([
          @bridge.value("stapler"),
          @bridge.value("validate"),
          v_dmg,
        ]),
        @bridge.value("DMG staple validation"),
      ]),
      @bridge.list([
        @bridge.value("internal"),
        @bridge.list([
          @bridge.value("reconcile-release-manifests"),
          v_archive,
          v_dmg,
        ]),
        @bridge.value("internal manifest/checksum reconciliation"),
      ]),
    ])
  })
  v_reconcile_release.val = @bridge.value((
    v_release_root : @bridge.V,
    v_app : @bridge.V,
    v_archive : @bridge.V,
    v_dmg : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_manifest_path : @bridge.V = @bridge.checked_call(
        @bridge.get(bindings, "path"),
        "join",
        [v_release_root, @bridge.value("release-manifest.json")],
      )
      let v_updates_path : @bridge.V = @bridge.checked_call(
        @bridge.get(bindings, "path"),
        "join",
        [v_release_root, @bridge.value("updates.json")],
      )
      let v_manifest : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_json_file.val, [v_manifest_path]),
      )
      let v_updates : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_json_file.val, [v_updates_path]),
      )
      let v_runtime_path : @bridge.V = @bridge.checked_invoke(v_portable.val, [
        @bridge.get(v_manifest, "runtime_manifest"),
        @bridge.value("manifest.runtime_manifest"),
      ])
      let v_archive_sha : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_digest.val, [v_archive]),
      )
      let v_runtime_sha : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_digest.val, [
          @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
            v_release_root, v_runtime_path,
          ]),
        ]),
      )
      let v_dmg_sha : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_digest.val, [v_dmg]),
      )
      let v_final_manifest : @bridge.V = {
        let object_10732 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_10732, v_manifest,
        ])
        |> ignore
        @bridge.put(
          object_10732,
          "app",
          @bridge.checked_call(@bridge.get(bindings, "path"), "basename", [
            v_app,
          ]),
        )
        |> ignore
        @bridge.put(
          object_10732,
          "app_name",
          @bridge.checked_call(@bridge.get(bindings, "path"), "basename", [
            v_app,
          ]),
        )
        |> ignore
        @bridge.put(
          object_10732,
          "archive",
          @bridge.checked_call(@bridge.get(bindings, "path"), "basename", [
            v_archive,
          ]),
        )
        |> ignore
        @bridge.put(object_10732, "archive_sha256", v_archive_sha) |> ignore
        @bridge.put(object_10732, "runtime_manifest_sha256", v_runtime_sha)
        |> ignore
        @bridge.put(
          object_10732,
          "dmg",
          @bridge.checked_call(@bridge.get(bindings, "path"), "basename", [
            v_dmg,
          ]),
        )
        |> ignore
        @bridge.put(object_10732, "dmg_created", @bridge.value(true)) |> ignore
        @bridge.put(object_10732, "dmg_sha256", v_dmg_sha) |> ignore
        @bridge.put(object_10732, "signed", @bridge.value(true)) |> ignore
        @bridge.put(
          object_10732,
          "notary_profile_supplied",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(object_10732, "notarized", @bridge.value(true)) |> ignore
        @bridge.put(object_10732, "installer", @bridge.value("dmg")) |> ignore
        object_10732
      }
      let v_final_updates : @bridge.V = {
        let object_11069 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_11069, v_updates,
        ])
        |> ignore
        @bridge.put(object_11069, "notarized", @bridge.value(true)) |> ignore
        @bridge.put(
          object_11069,
          "artifacts",
          @bridge.list([
            @bridge.object([
              ("kind", @bridge.value("zip")),
              (
                "path",
                @bridge.checked_call(
                  @bridge.get(bindings, "path"),
                  "basename",
                  [v_archive],
                ),
              ),
              ("sha256", v_archive_sha),
            ]),
            @bridge.object([
              ("kind", @bridge.value("dmg")),
              (
                "path",
                @bridge.checked_call(
                  @bridge.get(bindings, "path"),
                  "basename",
                  [v_dmg],
                ),
              ),
              ("sha256", v_dmg_sha),
            ]),
            @bridge.object([
              ("kind", @bridge.value("runtime-manifest")),
              ("path", v_runtime_path),
              ("sha256", v_runtime_sha),
            ]),
          ]),
        )
        |> ignore
        object_11069
      }
      let v_temporaries : @bridge.V = @bridge.list([
        @bridge.value("" + @bridge.text(v_manifest_path) + ".phase9-new"),
        @bridge.value("" + @bridge.text(v_updates_path) + ".phase9-new"),
      ])
      {
        let outcome = @bridge.attempt_async(() => {
          for item_11405 in @bridge.entries(v_temporaries) {
            let v_temporary : @bridge.V = item_11405
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "rm"), [
                v_temporary,
                @bridge.object([("force", @bridge.value(true))]),
              ]),
            )
            |> ignore
          }
          for
            item_11484 in @bridge.entries(
              @bridge.list([
                @bridge.list([v_manifest_path, v_final_manifest]),
                @bridge.list([v_updates_path, v_final_updates]),
              ]),
            ) {
            let group_11495 : @bridge.V = item_11484
            let v_file : @bridge.V = @bridge.get(group_11495, "0")
            let v_value : @bridge.V = @bridge.get(group_11495, "1")
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
                @bridge.value("" + @bridge.text(v_file) + ".phase9-new"),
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
                @bridge.object([("flag", @bridge.value("wx"))]),
              ]),
            )
            |> ignore
          }
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "rename"), [
              @bridge.get(v_temporaries, @bridge.text(@bridge.value(0))),
              v_manifest_path,
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "rename"), [
              @bridge.get(v_temporaries, @bridge.text(@bridge.value(1))),
              v_updates_path,
            ]),
          )
          |> ignore
          None
        })
        for item_11777 in @bridge.entries(v_temporaries) {
          let v_temporary : @bridge.V = item_11777
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "rm"), [
              v_temporary,
              @bridge.object([("force", @bridge.value(true))]),
            ]),
          )
          |> ignore
        }
        match outcome {
          Ok(_) => ()
          Err(cause) => @bridge.throw_error(cause) |> ignore
        }
      }
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "rm"), [
          @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
            v_release_root,
            @bridge.value("SHA256SUMS"),
          ]),
          @bridge.object([("force", @bridge.value(true))]),
        ]),
      )
      |> ignore
      let v_verifier : @bridge.V = @bridge.checked_call(
        @bridge.get(bindings, "path"),
        "resolve",
        [
          @bridge.checked_call(@bridge.get(bindings, "path"), "dirname", [
            @bridge.checked_invoke(@bridge.get(bindings, "fileURLToPath"), [
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
          ]),
          @bridge.value("verify_release.mjs"),
        ],
      )
      @bridge.checked_invoke(v_run.val, [
        @bridge.get(@bridge.global("process"), "execPath"),
        @bridge.list([
          v_verifier,
          @bridge.value("--write-checksums"),
          v_release_root,
        ]),
        @bridge.value("final checksum generation"),
      ])
      |> ignore
      @bridge.checked_invoke(v_run.val, [
        @bridge.get(@bridge.global("process"), "execPath"),
        @bridge.list([v_verifier, v_release_root]),
        @bridge.value("final release verification"),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_command_credentialed.val = @bridge.value((v_args : @bridge.V) => {
    @bridge.promise(() => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_args, "length"),
                    @bridge.value(6),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_args, @bridge.text(@bridge.value(0))),
                      @bridge.value("--app"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_args, @bridge.text(@bridge.value(2))),
                    @bridge.value("--archive"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_args, @bridge.text(@bridge.value(4))),
                  @bridge.value("--dmg"),
                ),
              )
            },
          ),
        ) {
        @bridge.checked_invoke(v_fail.val, [
          @bridge.get(v_exit.val, "usage"),
          @bridge.value("credentialed --app APP --archive ZIP --dmg DMG"),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(@bridge.global("process"), "platform"),
              @bridge.value("darwin"),
            ),
          ),
        ) {
        @bridge.checked_invoke(v_fail.val, [
          @bridge.get(v_exit.val, "missing"),
          @bridge.value("credentialed distribution requires macOS"),
        ])
        |> ignore
      }
      let v_identity : @bridge.V = @bridge.checked_invoke(
        v_required_environment.val,
        [@bridge.value("MOONDESK_DEVELOPER_ID_APPLICATION")],
      )
      let v_profile : @bridge.V = @bridge.checked_invoke(
        v_required_environment.val,
        [@bridge.value("MOONDESK_NOTARY_KEYCHAIN_PROFILE")],
      )
      @bridge.checked_invoke(v_required_environment.val, [
        @bridge.value("MOONDESK_UPDATE_PRIVATE_KEY_FILE"),
      ])
      |> ignore
      let v_app : @bridge.V = @bridge.checked_call(
        @bridge.get(bindings, "path"),
        "resolve",
        [@bridge.get(v_args, @bridge.text(@bridge.value(1)))],
      )
      let v_archive : @bridge.V = @bridge.checked_call(
        @bridge.get(bindings, "path"),
        "resolve",
        [@bridge.get(v_args, @bridge.text(@bridge.value(3)))],
      )
      let v_dmg : @bridge.V = @bridge.checked_call(
        @bridge.get(bindings, "path"),
        "resolve",
        [@bridge.get(v_args, @bridge.text(@bridge.value(5)))],
      )
      let v_release_root : @bridge.V = @bridge.checked_call(
        @bridge.get(bindings, "path"),
        "dirname",
        [v_app],
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.checked_call(@bridge.get(bindings, "path"), "dirname", [
                  v_archive,
                ]),
                v_release_root,
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.checked_call(
                    @bridge.get(bindings, "path"),
                    "dirname",
                    [v_dmg],
                  ),
                  v_release_root,
                ),
              )
            },
          ),
        ) {
        @bridge.checked_invoke(v_fail.val, [
          @bridge.get(v_exit.val, "unsafe"),
          @bridge.value(
            "app, archive, and DMG must be direct entries in one release root",
          ),
        ])
        |> ignore
      }
      let v_upload_archive : @bridge.V = @bridge.value(
        "" + @bridge.text(v_archive) + ".notary-upload.zip",
      )
      let v_plan : @bridge.V = @bridge.checked_invoke(
        v_credentialed_command_plan.val,
        [
          @bridge.object([
            ("app", v_app),
            ("uploadArchive", v_upload_archive),
            ("archive", v_archive),
            ("dmg", v_dmg),
            ("identity", v_identity),
            ("profile", v_profile),
            (
              "entitlements",
              @bridge.checked_call(@bridge.get(bindings, "path"), "resolve", [
                @bridge.checked_call(@bridge.get(bindings, "path"), "dirname", [
                  @bridge.checked_invoke(
                    @bridge.get(bindings, "fileURLToPath"),
                    [@bridge.get(@bridge.get(bindings, "meta"), "url")],
                  ),
                ]),
                @bridge.value("../packaging/macos/MoonDesk.entitlements"),
              ]),
            ),
          ]),
        ],
      )
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "rm"), [
          v_upload_archive,
          @bridge.object([("force", @bridge.value(true))]),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "rm"), [
          v_archive,
          @bridge.object([("force", @bridge.value(true))]),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "rm"), [
          v_dmg,
          @bridge.object([("force", @bridge.value(true))]),
        ]),
      )
      |> ignore
      {
        let outcome = @bridge.attempt_async(() => {
          for
            item_13436 in @bridge.entries(
              @bridge.checked_call(v_plan, "slice", [
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ]),
            ) {
            let group_13447 : @bridge.V = item_13436
            let v_command : @bridge.V = @bridge.get(group_13447, "0")
            let v_command_args : @bridge.V = @bridge.get(group_13447, "1")
            let v_label : @bridge.V = @bridge.get(group_13447, "2")
            @bridge.checked_invoke(v_run.val, [
              v_command, v_command_args, v_label,
            ])
            |> ignore
          }
          @bridge.resolve(
            @bridge.checked_invoke(v_reconcile_release.val, [
              v_release_root, v_app, v_archive, v_dmg,
            ]),
          )
          |> ignore
          None
        })
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "rm"), [
            v_upload_archive,
            @bridge.object([("force", @bridge.value(true))]),
          ]),
        )
        |> ignore
        match outcome {
          Ok(_) => ()
          Err(cause) => @bridge.throw_error(cause) |> ignore
        }
      }
      @bridge.checked_call(@bridge.global("console"), "log", [
        @bridge.value(
          "credentialed artifacts and existing release manifests finalized",
        ),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_command_plan.val = @bridge.value((v_args : @bridge.V) => {
    @bridge.promise(() => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_args, "length"),
                    @bridge.value(6),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_args, @bridge.text(@bridge.value(0))),
                      @bridge.value("--app"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_args, @bridge.text(@bridge.value(2))),
                    @bridge.value("--archive"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_args, @bridge.text(@bridge.value(4))),
                  @bridge.value("--dmg"),
                ),
              )
            },
          ),
        ) {
        @bridge.checked_invoke(v_fail.val, [
          @bridge.get(v_exit.val, "usage"),
          @bridge.value("plan --app APP --archive ZIP --dmg DMG"),
        ])
        |> ignore
      }
      let v_plan : @bridge.V = @bridge.checked_invoke(
        v_credentialed_command_plan.val,
        [
          @bridge.object([
            ("app", @bridge.get(v_args, @bridge.text(@bridge.value(1)))),
            (
              "uploadArchive",
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.get(v_args, @bridge.text(@bridge.value(3))),
                ) +
                ".notary-upload.zip",
              ),
            ),
            ("archive", @bridge.get(v_args, @bridge.text(@bridge.value(3)))),
            ("dmg", @bridge.get(v_args, @bridge.text(@bridge.value(5)))),
            ("identity", @bridge.value("${MOONDESK_DEVELOPER_ID_APPLICATION}")),
            ("profile", @bridge.value("${MOONDESK_NOTARY_KEYCHAIN_PROFILE}")),
            (
              "entitlements",
              @bridge.value("packaging/macos/MoonDesk.entitlements"),
            ),
          ]),
        ],
      )
      @bridge.checked_call(@bridge.global("console"), "log", [
        @bridge.checked_call(@bridge.global("JSON"), "stringify", [
          @bridge.checked_call(v_plan, "map", [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_14254 : @bridge.V = arg_0
              let v_command : @bridge.V = @bridge.get(group_14254, "0")
              let v_command_args : @bridge.V = @bridge.get(group_14254, "1")
              let v_label : @bridge.V = @bridge.get(group_14254, "2")
              @bridge.object([
                ("command", v_command),
                ("args", v_command_args),
                ("label", v_label),
              ])
            }),
          ]),
          @bridge.null_value,
          @bridge.value(2),
        ]),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_main.val = @bridge.value(() => {
    @bridge.promise(() => {
      let group_14376 : @bridge.V = @bridge.checked_call(
        @bridge.get(@bridge.global("process"), "argv"),
        "slice",
        [@bridge.value(2)],
      )
      let v_command : @bridge.V = @bridge.get(group_14376, "0")
      let v_args : @bridge.V = @bridge.call(group_14376, "slice", [
        @bridge.value(1),
      ])
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_command, @bridge.value("identity"))),
        ) {
        @bridge.resolve(
          @bridge.checked_invoke(v_command_identity.val, [v_args]),
        )
        |> ignore
      } else if @bridge.truth(
          @bridge.value(@bridge.equal(v_command, @bridge.value("channel"))),
        ) {
        @bridge.resolve(@bridge.checked_invoke(v_command_channel.val, [v_args]))
        |> ignore
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(v_command, @bridge.value("validate-channel")),
          ),
        ) {
        @bridge.resolve(
          @bridge.checked_invoke(v_command_validate_channel.val, [v_args]),
        )
        |> ignore
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(v_command, @bridge.value("sign-metadata")),
          ),
        ) {
        @bridge.resolve(
          @bridge.checked_invoke(v_command_sign_metadata.val, [v_args]),
        )
        |> ignore
      } else if @bridge.truth(
          @bridge.value(@bridge.equal(v_command, @bridge.value("credentialed"))),
        ) {
        @bridge.resolve(
          @bridge.checked_invoke(v_command_credentialed.val, [v_args]),
        )
        |> ignore
      } else if @bridge.truth(
          @bridge.value(@bridge.equal(v_command, @bridge.value("plan"))),
        ) {
        @bridge.resolve(@bridge.checked_invoke(v_command_plan.val, [v_args]))
        |> ignore
      } else {
        @bridge.checked_invoke(v_fail.val, [
          @bridge.get(v_exit.val, "usage"),
          @bridge.value(
            "commands: identity, channel, validate-channel, sign-metadata, plan, credentialed",
          ),
        ])
        |> ignore
      }
      @bridge.missing
    })
  })
  v_exit.val = @bridge.call(@bridge.global("Object"), "freeze", [
    @bridge.object([
      ("usage", @bridge.value(64)),
      ("invalid", @bridge.value(65)),
      ("unsafe", @bridge.value(66)),
      ("missing", @bridge.value(67)),
      ("drift", @bridge.value(68)),
      ("immutable", @bridge.value(69)),
    ]),
  ])
  @bridge.call(@bridge.invoke(v_main.val, []), "catch", [
    @bridge.value((v_error : @bridge.V) => {
      @bridge.call(@bridge.global("console"), "error", [
        @bridge.value(
          "phase9 release: " +
          @bridge.text(@bridge.get(v_error, "message")) +
          "",
        ),
      ])
      |> ignore
      @bridge.put(
        @bridge.global("process"),
        "exitCode",
        @bridge.or_else(@bridge.get(v_error, "exitCode"), () => @bridge.value(1)),
      )
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([("credentialedCommandPlan", v_credentialed_command_plan.val)])
}
