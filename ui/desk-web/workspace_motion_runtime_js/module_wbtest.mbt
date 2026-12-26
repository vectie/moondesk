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
