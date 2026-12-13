///|
/// Probe arguments are structured CDP values, never executable text.
fn binding(packet : V, index : Int32) -> V {
  get(packet, "arguments").get_with_index(index)
}
