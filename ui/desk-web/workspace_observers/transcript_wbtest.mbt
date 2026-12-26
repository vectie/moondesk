///|
test "editor observers skip transcript mutations but process mixed and replacement batches" {
  let card = @bridge.object([
    (
      "closest",
      @bridge.value((name : String) => name == ".mooncode-transcript-list"),
    ),
  ])
  let text = @bridge.object([("parentElement", card)])
  let outer = @bridge.object([
    ("closest", @bridge.value((_ : String) => @bridge.null_value)),
  ])
  let record = fn(target) { @bridge.object([("target", target)]) }
  let mut calls = 0
  let refresh = outside_transcript(@bridge.value(() => calls += 1))
  let notify = fn(batch) { @bridge.invoke(refresh, [batch]) |> ignore }
  notify(@bridge.list([record(card), record(text)]))
  assert_eq(calls, 0)
  notify(@bridge.list([record(text), record(outer)]))
  notify(@bridge.list([record(outer)]))
  notify(@bridge.list([]))
  notify(@bridge.missing)
  assert_eq(calls, 4)
}
