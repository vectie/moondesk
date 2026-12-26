///|
test "typing coalesces durable writes and keeps the latest text per session" {
  let timers : Array[() -> Unit] = []
  let writes : Array[(String, String)] = []
  let drafts : DraftWrites = {
    pending: None,
    scheduled: false,
    save: (key, value) => writes.push((key, value)),
    schedule: flush => timers.push(flush),
  }
  drafts.write("a", "你")
  drafts.write("a", "你好")
  assert_eq(timers.length(), 1)
  assert_true(writes.is_empty())
  drafts.write("b", "next")
  assert_eq(writes, [("a", "你好")])
  drafts.write("b", "next turn")
  timers[0]()
  assert_eq(writes, [("a", "你好"), ("b", "next turn")])
  drafts.write("b", "clear")
  drafts.write("b", "")
  assert_eq(writes[2], ("b", ""))
  timers[1]()
  assert_eq(writes.length(), 3)
  drafts.write("a", "follow up")
  drafts.flush()
  timers[2]()
  assert_eq(writes[3], ("a", "follow up"))
  assert_eq(writes.length(), 4)
}
