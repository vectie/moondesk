///|
test "watch compares all content including older tool output and extensions" {
  let parse = fn(text : String) {
    @bridge.call(@bridge.global("JSON"), "parse", [@bridge.value(text)])
  }
  let original = parse(
    (
      #|{"id":"s","steps":[{"output":"one"}],"approval":true,"extra":null}
    ),
  )
  assert_true(
    same_value(
      original,
      parse(
        (
          #|{"id":"s","steps":[{"output":"one"}],"approval":true,"extra":null}
        ),
      ),
      0,
    ),
  )
  for
    update in [
      (
        #|{"id":"s","steps":[{"output":"two"}],"approval":true,"extra":null}
      ),
      (
        #|{"id":"s","steps":[{"output":"one"}],"approval":false,"extra":null}
      ),
      (
        #|{"id":"s","steps":[{"output":"one"}],"approval":true,"other":null}
      ),
      (
        #|{"id":"s","steps":[{"output":"one"}],"approval":true}
      ),
      (
        #|{"id":"s","steps":[],"approval":true,"extra":null}
      ),
      (
        #|{"id":"s","steps":[{"output":"one"}],"approval":true,"extra":{}}
      ),
    ] {
    assert_false(same_value(original, parse(update), 0))
  }
  assert_false(same_value(parse("[]"), parse("{}"), 0))
  assert_false(same_value(parse("0"), parse("-0"), 0))
}

///|
test "worker reuses exact turns across snapshots and forgets removed positions" {
  let host = @bridge.global("globalThis")
  let original = @bridge.get(host, "self")
  defer (if original.is_undefined() {
    @bridge.remove(host, "self") |> ignore
  } else {
    host.set_with_string("self", original)
  })
  let mut reply = @bridge.missing
  let scope = @bridge.object([
    ("postMessage", @bridge.value((root : @bridge.V) => reply = root)),
  ])
  host.set_with_string("self", scope)
  initialize(@bridge.missing) |> ignore
  let send = fn(turns : Json) {
    let body : Json = {
      "snapshot": { "mooncode_conversation": { "turns": turns } },
    }
    @bridge.call(scope, "onmessage", [
      @bridge.object([("data", @bridge.value(body.stringify()))]),
    ])
    |> ignore
    let snapshot = @bridge.get(reply, "snapshot")
    @bridge.get(@bridge.get(snapshot, "mooncode_conversation"), "turns")
  }
  let first = send([{ "output": "old" }, "last"])
  assert_true(@bridge.present(first.get_with_index(0)))
  let next = send([{ "output": "changed" }, "last", null])
  assert_eq(
    @bridge.text(@bridge.get(next.get_with_index(0), "output")),
    "changed",
  )
  let same : @bridge.V = next.get_with_index(1)
  let blank : @bridge.V = next.get_with_index(2)
  assert_true(same.is_undefined())
  assert_true(blank.is_null())
  send([{ "output": "changed" }]) |> ignore
  let restored = send([{ "output": "changed" }, "last"])
  let reused : @bridge.V = restored.get_with_index(0)
  assert_true(reused.is_undefined())
  assert_eq(@bridge.text(restored.get_with_index(1)), "last")
}
