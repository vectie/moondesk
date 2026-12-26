///|
test "WebKit reflow alone cannot disconnect the live tail" {
  // As the trailing skill moved, height grew 200 px and scrollTop fell
  // 50 px before the queued pin. No wheel, pointer or keyboard input.
  assert_false(leave_transcript_tail(true, false, true))
  assert_false(leave_transcript_tail(false, false, true))
  assert_true(leave_transcript_tail(true, true, true))
  assert_true(leave_transcript_tail(true, false, false))
  assert_true(leave_transcript_tail(false, true, false))
}

///|
test "only mutations inside the observed tail can skip workspace layout" {
  let inside = @bridge.object([])
  let outside = @bridge.object([])
  let tail = @bridge.object([
    (
      "contains",
      @bridge.value((node : @bridge.V) => {
        @bridge.value(physical_equal(node, inside))
      }),
    ),
  ])
  let inner = @bridge.object([("target", inside)])
  let other = @bridge.object([("target", outside)])
  assert_true(mutations_inside_tail(tail, @bridge.list([inner, inner])))
  assert_false(mutations_inside_tail(tail, @bridge.list([inner, other])))
  assert_false(mutations_inside_tail(tail, @bridge.list([])))
  assert_false(mutations_inside_tail(tail, @bridge.missing))
}
