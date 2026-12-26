///|
// Keep live text in the session map. Only the durable copy can lag, and
// only until the next timer, focus change or submission.
priv struct DraftWrites {
  mut pending : (String, String)?
  mut scheduled : Bool
  save : (String, String) -> Unit
  schedule : (() -> Unit) -> Unit
}

///|
fn DraftWrites::flush(self : DraftWrites) -> Unit {
  if self.pending is Some((key, value)) {
    self.pending = None
    (self.save)(key, value)
  }
}

///|
fn DraftWrites::write(self : DraftWrites, key : String, value : String) -> Unit {
  if self.pending is Some((previous, _)) && key != previous {
    self.flush()
  }
  self.pending = Some((key, value))
  if value.is_empty() {
    self.flush()
  } else if !self.scheduled {
    self.scheduled = true
    (self.schedule)(fn() {
      self.scheduled = false
      self.flush()
    })
  }
}
