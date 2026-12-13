///|
fn run_capability_scale_evidence_96(packet : V) -> V {
  value(
    equal(
      get(
        get(
          call(global("document"), "querySelector", [binding(packet, 0)]),
          "dataset",
        ),
        "state",
      ),
      binding(packet, 1),
    ),
  )
}

///|
fn run_capability_scale_evidence_97() -> V {
  object([
    ("scrollY", global("scrollY")),
    ("width", global("innerWidth")),
    ("height", global("innerHeight")),
  ])
}
