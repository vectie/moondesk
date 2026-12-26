///|
/// Nested tool output can change hundreds of times while the surrounding
/// editor, popups and column handles stay put. A replaced transcript still
/// triggers a refresh because its mutation target is the parent surface.
pub fn in_transcript(target : @bridge.V) -> Bool {
  let element = if @bridge.present(@bridge.get(target, "closest")) {
    target
  } else {
    @bridge.get(target, "parentElement")
  }
  @bridge.truth(
    @bridge.method_if(element, "closest", [
      @bridge.value(".mooncode-transcript-list"),
    ]),
  )
}

///|
/// Treat missing or mixed batches as workspace changes. Only skip if every
/// record is local to the transcript, including changes to text nodes.
pub fn transcript_only(records : @bridge.V) -> Bool {
  let size = @bridge.get(records, "length")
  if !size.is_number() {
    return false
  }
  let count : Int32 = size.cast()
  for i in 0..<count {
    if !in_transcript(@bridge.get(records.get_with_index(i), "target")) {
      return false
    }
  }
  count > 0
}

///|
/// Use only for observers with no responsibilities inside the transcript.
pub fn outside_transcript(callback : @bridge.V) -> @bridge.V {
  @bridge.value((records : @bridge.V) => {
    if transcript_only(records) {
      return @bridge.missing
    }
    @bridge.invoke(callback, [])
  })
}
