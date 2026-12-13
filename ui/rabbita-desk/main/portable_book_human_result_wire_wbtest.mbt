///|
#cfg(target="js")
fn portable_human_wire_encode(text : String) -> String {
  @bridge.invoke(
    @bridge.value((v_text : @bridge.V) => {
      let v_bytes : @bridge.V = @bridge.call(
        @bridge.construct(@bridge.global("TextEncoder"), []),
        "encode",
        [v_text],
      )
      let mut v_binary : @bridge.V = @bridge.value("")
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        while @bridge.truth(
                @bridge.value(
                  @bridge.compare(v_i, @bridge.get(v_bytes, "length"), "<"),
                ),
              ) {
          ({
            v_binary = @bridge.add(
              v_binary,
              @bridge.call(
                @bridge.global("String"),
                "fromCharCode",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.call(v_bytes, "subarray", [
                      v_i,
                      @bridge.add(v_i, @bridge.value(8192)),
                    ]),
                  ]),
                ]),
              ),
            )
            v_binary
          })
          |> ignore
          ({
            v_i = @bridge.add(v_i, @bridge.value(8192))
            v_i
          })
          |> ignore
        }
      }
      return @bridge.invoke(@bridge.global("btoa"), [v_binary])
    }),
    [@bridge.value(text)],
  ).cast()
}

///|
fn portable_human_wire_fixture() -> Json {
  let digest = portable_book_test_sha()
  {
    "contract_version": "moonproj.accepted-human-result.v1",
    "source_product": "moonproj",
    "provenance_scope": "captured_accepted_human_revision",
    "authenticity": "unsigned_source_observation",
    "authorizing": false,
    "task": {
      "record_id": "task:alpha",
      "record_version": "3",
      "record_digest": digest,
    },
    "report": {
      "record_id": "report:alpha",
      "record_version": "1",
      "record_digest": digest,
    },
    "revision": {
      "revision_id": "revision-1",
      "original_run_id": "run:1",
      "session_id": "session:1",
      "original_command_id": "command:1",
      "output_command_id": "command:2",
      "output_evidence_id": "report/result.txt:sha256:captured",
      "revision_snapshot_digest": digest,
    },
    "content": {
      "encoding": "base64",
      "media_type": "text/plain;charset=utf-8",
      "size_bytes": 5,
      "sha256": "sha256:2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824",
      "data": "aGVsbG8=",
    },
  }
}

///|
fn portable_human_wire_change(
  section : String,
  field : String,
  value : Json,
) -> String {
  guard portable_human_wire_fixture() is Object(source) else {
    abort("fixture")
  }
  if section == "" {
    source[field] = value
  } else {
    guard source[section] is Object(fields) else { abort("fixture section") }
    fields[field] = value
  }
  Json::object(source).stringify()
}

///|
// Shared with the evidence harness and normal UI regression scheduler.
async fn portable_human_check_exact_wire() -> Unit {
  let wire = " \n" + portable_human_wire_fixture().stringify(indent=2) + "\r\n"
  let raw = portable_human_wire_encode(wire)
  guard validate_portable_book_human_result(raw, "source.json") is Ok(source) else {
    fail("valid unsigned captured observation must be previewable")
  }
  assert_eq(source.raw_base64, raw)
  assert_eq(source.raw_size_bytes, wire.length())
  assert_eq(source.content_text, "hello")
  assert_eq(source.content_size_bytes, 5)
  assert_eq(source.task.record_version, "3")
  assert_eq(
    source.revision.output_evidence_id,
    "report/result.txt:sha256:captured",
  )
  assert_true(portable_book_sha_valid(source.raw_sha256))
}

///|
async fn portable_human_check_empty_content() -> Unit {
  guard portable_human_wire_fixture() is Object(source) else { fail("fixture") }
  source["content"] = {
    "encoding": "base64",
    "media_type": "text/plain;charset=utf-8",
    "size_bytes": 0,
    "sha256": "sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    "data": "",
  }
  let result = validate_portable_book_human_result(
    portable_human_wire_encode(Json::object(source).stringify()),
    "empty.json",
  )
  guard result is Ok(empty) else { fail("empty content is allowed") }
  assert_eq(empty.content_text, "")
  assert_eq(empty.content_size_bytes, 0)
}

///|
async fn portable_human_check_invalid_schema() -> Unit {
  for
    (section, field, value) in [
      ("", "contract_version", ToJson::to_json("wrong")),
      ("", "source_product", ToJson::to_json("other")),
      ("", "provenance_scope", ToJson::to_json("live")),
      ("", "authenticity", ToJson::to_json("signed")),
      ("", "authorizing", ToJson::to_json(true)),
      ("", "workspace_path", ToJson::to_json("/private/workspace")),
      ("task", "record_id", ToJson::to_json("../task")),
      ("task", "record_id", ToJson::to_json("..")),
      ("task", "record_version", ToJson::to_json("0")),
      ("task", "record_version", ToJson::to_json("01")),
      ("task", "record_version", ToJson::to_json("2147483648")),
      ("task", "record_version", ToJson::to_json(3)),
      ("report", "record_digest", ToJson::to_json("sha256:bad")),
      ("revision", "revision_id", ToJson::to_json("revision:1")),
      ("revision", "original_run_id", ToJson::to_json("/run")),
      ("revision", "output_evidence_id", ToJson::to_json("/absolute/path")),
      ("revision", "output_evidence_id", ToJson::to_json("C:/absolute/path")),
      ("revision", "output_evidence_id", ToJson::to_json("FiLe:secret")),
      ("revision", "output_evidence_id", ToJson::to_json("path\\secret")),
      ("revision", "output_evidence_id", ToJson::to_json("a\nsecret")),
      ("revision", "output_evidence_id", ToJson::to_json(" ")),
      ("content", "encoding", ToJson::to_json("utf8")),
      ("content", "media_type", ToJson::to_json("text/html")),
    ] {
    let wire = portable_human_wire_change(section, field, value)
    assert_true(
      validate_portable_book_human_result(
        portable_human_wire_encode(wire),
        "invalid.json",
      )
      is Err(_),
      msg=section + "." + field + " must be rejected",
    )
  }
}

///|
async fn portable_human_check_invalid_bytes() -> Unit {
  let wire = portable_human_wire_fixture().stringify()
  let duplicate = wire.replace_all(
    old="\"authorizing\":false",
    new="\"authorizing\":true,\"authorizing\":false",
  )
  assert_true(duplicate != wire)
  assert_true(
    validate_portable_book_human_result(
      portable_human_wire_encode(duplicate),
      "duplicate.json",
    )
    is Err(_),
  )
  for
    (field, value) in [
      ("data", ToJson::to_json("aGVsbG8")),
      ("data", ToJson::to_json("aGVsbG8=\n")),
      ("data", ToJson::to_json("aGVsbG9=")),
      ("data", ToJson::to_json("aGVsbG8_")),
      ("data", ToJson::to_json("aGVsAG8=")),
      ("data", ToJson::to_json("//////8=")),
      ("size_bytes", ToJson::to_json(4)),
      ("size_bytes", ToJson::to_json(-1)),
      ("size_bytes", ToJson::to_json(262145)),
      ("sha256", ToJson::to_json(portable_book_test_sha())),
    ] {
    let invalid = portable_human_wire_change("content", field, value)
    assert_true(
      validate_portable_book_human_result(
        portable_human_wire_encode(invalid),
        "invalid.json",
      )
      is Err(_),
    )
  }
  for
    raw in ["", "////", "e30", "e31=", portable_human_wire_encode(wire) + "\n"] {
    assert_true(
      validate_portable_book_human_result(raw, "invalid.json") is Err(_),
    )
  }
  assert_true(
    validate_portable_book_human_result(
      portable_human_wire_encode("\uFEFF" + wire),
      "bom.json",
    )
    is Err(_),
  )
}

///|
/// Test-only fixture builder uses the same standard browser crypto API to
/// create boundary-size bytes; the product still independently checks them.
#cfg(target="js")
fn portable_human_boundary_fixture(
  wire : String,
  mode : String,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((v_wire : @bridge.V, v_mode : @bridge.V) => {
      @bridge.promise(() => {
        let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_source : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [v_wire],
        )
        let v_encode : @bridge.V = @bridge.value((v_bytes : @bridge.V) => {
          let mut v_b : @bridge.V = @bridge.value("")
          {
            let mut v_i : @bridge.V = @bridge.value(0)
            while @bridge.truth(
                    @bridge.value(
                      @bridge.compare(v_i, @bridge.get(v_bytes, "length"), "<"),
                    ),
                  ) {
              ({
                v_b = @bridge.add(
                  v_b,
                  @bridge.call(
                    @bridge.global("String"),
                    "fromCharCode",
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        @bridge.call(v_bytes, "subarray", [
                          v_i,
                          @bridge.add(v_i, @bridge.value(8192)),
                        ]),
                      ]),
                    ]),
                  ),
                )
                v_b
              })
              |> ignore
              ({
                v_i = @bridge.add(v_i, @bridge.value(8192))
                v_i
              })
              |> ignore
            }
          }
          return @bridge.invoke(@bridge.global("btoa"), [v_b])
        })
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(@bridge.equal(v_mode, @bridge.value("body-max"))),
                () => {
                  @bridge.value(
                    @bridge.equal(v_mode, @bridge.value("body-over")),
                  )
                },
              ),
              () => {
                @bridge.value(@bridge.equal(v_mode, @bridge.value("unicode")))
              },
            ),
          ) {
          let v_text : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_mode, @bridge.value("unicode"))),
            ) {
            @bridge.value("﻿完整文本\r\n<script>&\"")
          } else {
            @bridge.checked_call(@bridge.value("x"), "repeat", [
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_mode, @bridge.value("body-max")),
                  ),
                ) {
                @bridge.value(262144)
              } else {
                @bridge.value(262145)
              },
            ])
          }
          let v_bytes : @bridge.V = @bridge.checked_call(
            @bridge.checked_construct(@bridge.global("TextEncoder"), []),
            "encode",
            [v_text],
          )
          @bridge.put(
            @bridge.get(v_source, "content"),
            "size_bytes",
            @bridge.get(v_bytes, "length"),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_source, "content"),
            "data",
            @bridge.checked_invoke(v_encode, [v_bytes]),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_source, "content"),
            "sha256",
            @bridge.add(
              @bridge.value("sha256:"),
              @bridge.checked_call(
                @bridge.checked_call(@bridge.global("Array"), "from", [
                  @bridge.checked_construct(@bridge.global("Uint8Array"), [
                    @bridge.resolve(
                      @bridge.checked_call(
                        @bridge.get(@bridge.global("crypto"), "subtle"),
                        "digest",
                        [@bridge.value("SHA-256"), v_bytes],
                      ),
                    ),
                  ]),
                  @bridge.value((v_b : @bridge.V) => {
                    @bridge.call(
                      @bridge.call(v_b, "toString", [@bridge.value(16)]),
                      "padStart",
                      [@bridge.value(2), @bridge.value("0")],
                    )
                  }),
                ]),
                "join",
                [@bridge.value("")],
              ),
            ),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_mode, @bridge.value("id-over"))),
          ) {
          @bridge.put(
            @bridge.get(v_source, "task"),
            "record_id",
            @bridge.checked_call(@bridge.value("a"), "repeat", [
              @bridge.value(129),
            ]),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_mode, @bridge.value("evidence-max"))),
          ) {
          @bridge.put(
            @bridge.get(v_source, "revision"),
            "output_evidence_id",
            @bridge.add(
              @bridge.checked_call(@bridge.value("文"), "repeat", [
                @bridge.value(1365),
              ]),
              @bridge.value("a"),
            ),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_mode, @bridge.value("evidence-over"))),
          ) {
          @bridge.put(
            @bridge.get(v_source, "revision"),
            "output_evidence_id",
            @bridge.checked_call(@bridge.value("文"), "repeat", [
              @bridge.value(1366),
            ]),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_mode, @bridge.value("version-max"))),
          ) {
          @bridge.put(
            @bridge.get(v_source, "task"),
            "record_version",
            @bridge.value("2147483647"),
          )
          |> ignore
        }
        v_text.val = @bridge.checked_call(@bridge.global("JSON"), "stringify", [
          v_source,
        ])
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_mode, @bridge.value("raw-max"))),
              () => {
                @bridge.value(@bridge.equal(v_mode, @bridge.value("raw-over")))
              },
            ),
          ) {
          ({
            v_text.val = @bridge.add(
              v_text.val,
              @bridge.checked_call(@bridge.value(" "), "repeat", [
                @bridge.value(
                  @bridge.number(
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_mode, @bridge.value("raw-max")),
                        ),
                      ) {
                      @bridge.value(524288)
                    } else {
                      @bridge.value(524289)
                    },
                  ) -
                  @bridge.number(@bridge.get(v_text.val, "length")),
                ),
              ]),
            )
            v_text.val
          })
          |> ignore
        }
        return @bridge.checked_invoke(v_encode, [
          @bridge.checked_call(
            @bridge.checked_construct(@bridge.global("TextEncoder"), []),
            "encode",
            [v_text.val],
          ),
        ])
      })
    }),
    [@bridge.value(wire), @bridge.value(mode)],
  ).cast()
}

///|
async fn portable_human_check_byte_boundaries() -> Unit {
  let wire = portable_human_wire_fixture().stringify()
  for mode in ["body-max", "raw-max", "evidence-max", "version-max", "unicode"] {
    let raw : String = portable_human_boundary_fixture(wire, mode).wait().cast()
    guard validate_portable_book_human_result(raw, "boundary.json")
      is Ok(source) else {
      fail("valid boundary rejected: " + mode)
    }
    assert_eq(source.raw_base64, raw)
    if mode == "body-max" {
      assert_eq(source.content_size_bytes, 262144)
    }
    if mode == "raw-max" {
      assert_eq(source.raw_size_bytes, 524288)
    }
    if mode == "unicode" {
      assert_eq(source.content_text, "\uFEFF完整文本\r\n<script>&\"")
    }
  }
  for mode in ["body-over", "raw-over", "evidence-over", "id-over"] {
    let raw : String = portable_human_boundary_fixture(wire, mode).wait().cast()
    assert_true(
      validate_portable_book_human_result(raw, "boundary.json") is Err(_),
      msg="oversize must be rejected: " + mode,
    )
  }
}

///|
/// Opt-in source evidence from the real MoonProj export handler. Node and
/// filesystem access are confined to this test-only fixture reader.
#cfg(target="js")
fn portable_human_producer_fixture(name : String) -> String {
  @bridge.invoke(
    @bridge.value((v_name : @bridge.V) => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              @bridge.equal(
                @bridge.value(@bridge.kind(@bridge.global("process"))),
                @bridge.value("undefined"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(
                    @bridge.get(@bridge.global("process"), "env"),
                    "MOONDESK_HUMAN_RESULT_FIXTURES",
                  ),
                ),
              )
            },
          ),
        ) {
        return @bridge.value("")
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.list([
                  @bridge.value("unicode"),
                  @bridge.value("unicode-v2"),
                  @bridge.value("empty"),
                  @bridge.value("max"),
                ]),
                "includes",
                [v_name],
              ),
            ),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value("Unknown fixture"),
          ]),
        )
      }
      let v_fs : @bridge.V = @bridge.call(
        @bridge.global("process"),
        "getBuiltinModule",
        [@bridge.value("fs")],
      )
      let v_root : @bridge.V = @bridge.get(
        @bridge.get(@bridge.global("process"), "env"),
        "MOONDESK_HUMAN_RESULT_FIXTURES",
      )
      return @bridge.call(@bridge.global("JSON"), "stringify", [
        @bridge.object([
          (
            "raw_base64",
            @bridge.call(
              @bridge.call(v_fs, "readFileSync", [
                @bridge.add(
                  @bridge.add(@bridge.add(v_root, @bridge.value("/")), v_name),
                  @bridge.value(".json"),
                ),
              ]),
              "toString",
              [@bridge.value("base64")],
            ),
          ),
          (
            "body_text",
            @bridge.call(
              @bridge.call(v_fs, "readFileSync", [
                @bridge.add(
                  @bridge.add(@bridge.add(v_root, @bridge.value("/")), v_name),
                  @bridge.value(".body.txt"),
                ),
              ]),
              "toString",
              [@bridge.value("utf8")],
            ),
          ),
        ]),
      ])
    }),
    [@bridge.value(name)],
  ).cast()
}

///|
async fn portable_human_check_actual_producer() -> Unit {
  for
    (name, raw_digest) in [
      (
        "unicode", "9bb4d2fedb6dd09d614458b7407a3899be088e85b948ebfe483fbfb3b2ab0589",
      ),
      (
        "unicode-v2", "b6f3897249402758d5bfee2c8adfac2e90c0cf1cc2464c7ed4431fb64dd1dc23",
      ),
      (
        "empty", "17fa9d1f60f6d1d0512235a3e7335dcfd3261f94e22b0ee34c41e75aae34c266",
      ),
      (
        "max", "72b24fba8fb92050c4ea07c65b2959f9edfcb2f5496388bdb0eda25ac1b45b07",
      ),
    ] {
    let fixture = portable_human_producer_fixture(name)
    if fixture == "" {
      return
    }
    guard @json.parse(fixture)
      is { "raw_base64": String(raw), "body_text": String(body), .. } else {
      fail("invalid fixture envelope")
    }
    guard validate_portable_book_human_result(raw, name + ".json") is Ok(source) else {
      fail("real exported source rejected: " + name)
    }
    assert_eq(source.raw_base64, raw)
    assert_eq(source.raw_sha256, "sha256:" + raw_digest)
    assert_eq(source.content_text, body)
    if name == "empty" {
      assert_eq(source.content_size_bytes, 0)
    }
    if name == "max" {
      assert_eq(source.content_size_bytes, 262144)
    }
    let request = portable_book_prepare_body(
      "/library-a",
      portable_book_test_id(),
      "1.2.3",
      [],
      accepted_human_result_base64=source.raw_base64,
    )
    assert_eq(handoff_text(request, "accepted_human_result_base64"), raw)
  }
}

///|
async test "accepted human result wire preserves bytes and rejects invalid boundaries" {
  portable_human_check_exact_wire()
  portable_human_check_empty_content()
  portable_human_check_invalid_schema()
  portable_human_check_invalid_bytes()
  portable_human_check_byte_boundaries()
  // This helper additionally verifies retained real exports when the
  // existing opt-in fixture directory is supplied by the evidence runner.
  portable_human_check_actual_producer()
}
