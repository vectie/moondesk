///|
fn app_tool_has_api_dependency_outside_portable_runtime_text(
  text : String,
) -> Bool {
  let lower = text.to_lower()
  lower.contains("href=\"/api") ||
  lower.contains("href='/api") ||
  lower.contains("src=\"/api") ||
  lower.contains("src='/api") ||
  lower.contains("action=\"/api") ||
  lower.contains("action='/api") ||
  lower.contains("url(/api") ||
  lower.contains("url('/api") ||
  lower.contains("url(\"/api")
}

///|
fn app_tool_has_unsupported_api_route_text(
  text : String,
  api_unsupported_routes : Array[String],
) -> Bool {
  for route in api_unsupported_routes {
    if text.contains(route) {
      return true
    }
  }
  false
}

///|
async fn app_tool_inject_portable_runtime(
  bundle_root : String,
  relative : String,
  api_offline_paths : Array[String],
) -> Unit {
  let path = @pathx.join(bundle_root, relative)
  let html = @fs.read_file(path).text() catch { _ => return }
  let injected = app_tool_inject_html_portable_runtime(
    html,
    app_tool_api_runtime_src_for_relative(relative),
  )
  if injected != html {
    @fsx.write_to_file(path, injected, create=0o644) catch {
      _ => return
    }
  }
  app_tool_push_unique(api_offline_paths, relative)
}

///|
fn app_tool_api_runtime_src_for_relative(relative : String) -> String {
  let pieces = relative.split("/").to_array()
  let mut depth = if pieces.length() > 0 { pieces.length() - 1 } else { 0 }
  let prefixes : Array[String] = []
  while depth > 0 {
    prefixes.push("..")
    depth -= 1
  }
  if prefixes.length() == 0 {
    "./portable-runtime.js"
  } else {
    prefixes.join("/") + "/portable-runtime.js"
  }
}

///|
fn app_tool_inject_html_portable_runtime(
  html : String,
  runtime_src : String,
) -> String {
  if html.contains("portable-runtime.js") {
    return html
  }
  let tag = "<script src=\"\{app_tool_html_escape(runtime_src)}\" data-portable-app-runtime></script>\n"
  let lower = html.to_lower()
  match lower.find("<script") {
    Some(index) => html[:index].to_owned() + tag + html[index:].to_owned()
    None =>
      match lower.find("</head>") {
        Some(index) => html[:index].to_owned() + tag + html[index:].to_owned()
        None =>
          match lower.find("<body") {
            Some(index) =>
              html[:index].to_owned() + tag + html[index:].to_owned()
            None => tag + html
          }
      }
  }
}

///|
fn app_tool_portable_api_runtime_js(api_snapshot : Json) -> String {
  let data = Json::string(api_snapshot.stringify())
    .stringify()
    .replace_all(old="<", new="\\u003c")
    .replace_all(old="\u{2028}", new="\\u2028")
    .replace_all(old="\u{2029}", new="\\u2029")
  "// Generated from ui/portable-runtime/browser.\n" +
  portable_runtime_source.replace_all(
    old="\"__MOONDESK_PORTABLE_SNAPSHOT_V1__\"",
    new=data,
  )
}
