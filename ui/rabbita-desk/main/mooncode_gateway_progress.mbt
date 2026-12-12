///|
// The URL is reconstructed, not accepted from provider content.
fn gateway_round_link(origin : String, key : String) -> String? {
  guard key.length() == 36 &&
    key.all(c => c.is_ascii_digit() || c is ('a'..<='f' | '-')) else {
    return None
  }
  for prefix in ["http://127.0.0.1:", "http://localhost:", "http://[::1]:"] {
    if origin.has_prefix(prefix) {
      let port = origin[prefix.length():].to_owned()
      if port.length() > 0 &&
        port.length() <= 5 &&
        port.all(c => c.is_ascii_digit()) {
        return Some(origin + "/ui/rabbita#round/" + key)
      }
    }
  }
  None
}

///|
fn render_gateway_progress(status : String, gateway : Json?) -> @rabbita.Html {
  guard gateway
    is Some(
      {
        "origin": String(origin),
        "round": String(key),
        "phase": String(phase),
        ..
      },
    ) &&
    gateway_round_link(origin, key) is Some(url) else {
    return @html.nothing
  }
  let label = match (status, phase) {
    ("running", "waiting") => "Waiting for the model’s first output"
    ("running", "received") => "MoonGate received the request"
    ("running", "forwarding") => "MoonGate is forwarding output"
    ("running", "unobserved") => "No matching request observed by MoonGate"
    ("failed", "failed") => ""
    _ => return @html.nothing
  }
  div(
    class="mooncode-gateway-progress",
    attrs=@html.Attrs::build().data_set("testid", "gateway-progress"),
    [
      if label == "" {
        @html.nothing
      } else {
        span(
          attrs=@html.Attrs::build().data_set("i18n", "code.gate_" + phase),
          label,
        )
      },
      a(
        href=url,
        target=Blank,
        rel="noreferrer",
        attrs=@html.Attrs::build().data_set("i18n", "code.gate_inspect"),
        "View in MoonGate",
      ),
    ],
  )
}
