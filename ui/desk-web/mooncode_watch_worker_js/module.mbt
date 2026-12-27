///|
// Only compare JSON.parse results. Inspect every enumerable field, including
// extensions. Different key order is an acceptable cache miss.
fn same_value(a : @bridge.V, b : @bridge.V, depth : Int32) -> Bool {
  if physical_equal(a, b) {
    return !a.is_number() ||
      @bridge.global("Object").apply_with_string("is", [a, b])
  }
  if depth > 256 ||
    !a.is_object() ||
    !b.is_object() ||
    a.is_null() ||
    b.is_null() {
    return false
  }
  let array = @bridge.global("Array")
  let is_array : Bool = array.apply_with_string("isArray", [a])
  if is_array != array.apply_with_string("isArray", [b]) {
    return false
  }
  if is_array {
    let n : Int32 = a.get_with_string("length")
    if n != b.get_with_string("length") {
      return false
    }
    for i in 0..<n {
      if !same_value(a.get_with_index(i), b.get_with_index(i), depth + 1) {
        return false
      }
    }
    return true
  }
  let object = @bridge.global("Object")
  let keys = @bridge.call(object, "keys", [a])
  let old_keys = @bridge.call(object, "keys", [b])
  let n : Int32 = keys.get_with_string("length")
  if n != old_keys.get_with_string("length") {
    return false
  }
  for i in 0..<n {
    let key : String = keys.get_with_index(i)
    if key != old_keys.get_with_index(i) ||
      !same_value(a.get_with_string(key), b.get_with_string(key), depth + 1) {
      return false
    }
  }
  true
}

///|
// The worker belongs to one watch. Only the last turns array survives.
// Never replace actual JSON null, missing fields or changed content with
// a reference. The receiving codec still validates the complete snapshot.
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let scope = @bridge.global("self")
  let mut previous = @bridge.list([])
  @bridge.put(
    scope,
    "onmessage",
    @bridge.value((event : @bridge.V) => {
      // Blob is immutable and remains readable on the main thread if this
      // worker fails. Keep UTF-8 decoding here alongside JSON parsing.
      let data = @bridge.get(event, "data")
      let text = if data.is_string() {
        data
      } else {
        let reader = @bridge.construct(@bridge.global("FileReaderSync"), [])
        @bridge.call(reader, "readAsText", [data, @bridge.value("UTF-8")])
      }
      let root = @bridge.call(@bridge.global("JSON"), "parse", [text])
      let conversation = @bridge.get(
        @bridge.get(root, "snapshot"),
        "mooncode_conversation",
      )
      let turns = @bridge.get(conversation, "turns")
      if @bridge.truth(
          @bridge.call(@bridge.global("Array"), "isArray", [turns]),
        ) {
        let count : Int32 = turns.get_with_string("length")
        let old_count : Int32 = previous.get_with_string("length")
        let delta = @bridge.call(turns, "slice", [])
        for i in 0..<count.min(old_count) {
          if same_value(turns.get_with_index(i), previous.get_with_index(i), 0) {
            delta.set_with_index(i, @bridge.missing)
          }
        }
        previous = turns
        conversation.set_with_string("turns", delta)
      }
      @bridge.call(scope, "postMessage", [root])
    }),
  )
}
