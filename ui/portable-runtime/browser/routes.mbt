///|
/// Decode a percent-escaped path component while retaining literal plus signs.
fn decode(component : StringView) -> String raise {
  let bytes : Array[Byte] = []
  let pieces = component.split("%")
  if pieces.next() is Some(first) {
    for b in @utf8.encode(first) {
      bytes.push(b)
    }
  }
  for part in pieces {
    guard part.length() >= 2 &&
      part[:2].to_owned().all(c => c is ('0'..<='9' | 'a'..<='f' | 'A'..<='F')) else {
      fail("Invalid URL encoding")
    }
    bytes.push(@string.parse_int(part[:2], radix=16).to_byte())
    for b in @utf8.encode(part[2:]) {
      bytes.push(b)
    }
  }
  @utf8.decode(Bytes::from_array(bytes))
}

///|
/// The result must stay relative to the runtime script's directory.
/// Never forward a decoded URL scheme, a Windows path or a parent step.
fn clean(raw : String) -> String? {
  let path = decode(raw[:]) catch { _ => raw }
  let parts : Array[String] = []
  for part in path.split("/") {
    if part == "" || part == "." {
      continue
    }
    if part == ".." ||
      part.contains("\\") ||
      part.contains(":") ||
      part.contains("\u{0}") {
      return None
    }
    parts.push(part.to_owned())
  }
  if parts.is_empty() {
    None
  } else {
    Some(parts.join("/"))
  }
}

///|
fn content_kind(path : String) -> String {
  let suffix = path.to_lower().split(".").to_array()
  if suffix.length() < 2 {
    return "text"
  }
  match suffix.last().unwrap() {
    "md" | "markdown" => "markdown"
    "json" => "json"
    "html" | "htm" => "html"
    "csv" | "tsv" => "table"
    "xlsx" | "xls" => "spreadsheet"
    "png" | "jpg" | "jpeg" | "gif" | "webp" | "svg" => "image"
    _ => "text"
  }
}

///|
test "asset paths stay in the exported bundle" {
  assert_eq(clean("//a/./notes/%E6%B5%8B%20+.md"), Some("a/notes/测 +.md"))
  for
    path in [
      "", ".", "../outside", "a/..%2fb", "a\\b", "https://example.com", "c:/file",
      "%00",
    ] {
    assert_eq(clean(path), None)
  }
}

///|
test "preview kinds" {
  for
    (name, kind) in [
      ("a.md", "markdown"),
      ("a.JSON", "json"),
      ("a.htm", "html"),
      ("a.tsv", "table"),
      ("a.XLSX", "spreadsheet"),
      ("a.webp", "image"),
      ("a", "text"),
    ] {
    assert_eq(content_kind(name), kind)
  }
}
