///|
using @js {type Value}

///|
fn[T] arg(v : T) -> Value {
  Value::cast_from(v)
}

///|
fn absent(v : Value) -> Bool {
  v.is_null() || v.is_undefined()
}

///|
fn get(obj : Value, name : String) -> Value {
  if absent(obj) {
    obj
  } else {
    obj.get_with_string(name)
  }
}

///|
fn field(obj : Value, name : String) -> String {
  let v = get(obj, name)
  if v.is_string() {
    v.cast()
  } else {
    ""
  }
}

///|
fn call(obj : Value, name : String, args : FixedArray[Value]) -> Value {
  obj.apply_with_string(name, args)
}

///|
fn global(name : String) -> Value {
  get(@js.globalThis, name)
}

///|
fn url(path : String, base : String) -> Value {
  global("URL").new([arg(path), arg(base)])
}

///|
fn encoded(path : String) -> String {
  global("encodeURIComponent").apply([path])
}

///|
fn response(data : Value, status : Int32) -> Value {
  let headers = @js.Object::new()
  headers.set("content-type", "application/json; charset=utf-8")
  headers.set("x-portable-api-snapshot", "true")
  let init = @js.Object::new()
  init.set("status", status)
  init.set("headers", headers)
  global("Response").new([
    call(global("JSON"), "stringify", [data]),
    init.to_value(),
  ])
}

///|
fn reply(data : Json, status~ : Int32 = 200) -> Value {
  response(
    Value::from_json(data) catch {
      _ => abort("Invalid snapshot response")
    },
    status,
  )
}

///|
fn resolved(v : Value) -> Value {
  call(global("Promise"), "resolve", [v])
}

///|
fn rejected(message : String) -> Value {
  call(global("Promise"), "reject", [global("TypeError").new([message])])
}

///|
priv struct Runtime {
  responses : Value
  fetch : Value
  base : String
  location : String
}

///|
fn Runtime::forward(self : Runtime, input : Value, init : Value) -> Value {
  if absent(self.fetch) {
    return rejected(
      "fetch is unavailable and no portable API snapshot route matched.",
    )
  }
  call(self.fetch, "call", [@js.globalThis, input, init])
}

///|
fn preview(id : String, path : String, key : String, result : Value) -> Value {
  if !get(result, "ok").cast() {
    let status : Int32 = get(result, "status").cast()
    return reply(
      { "ok": false, "status": "not_found", "route": key, "path": path },
      status=if status == 0 { 404 } else { status },
    )
  }
  let kind = content_kind(path)
  let render = fn(body : String) {
    reply({
      "workspace_id": id,
      "entry": {
        "workspace_id": id,
        "path": path,
        "kind": kind,
        "writable": false,
      },
      "body": body,
      "warnings": [],
    })
  }
  if kind == "image" || kind == "spreadsheet" {
    return render(
      "/api/workspaces/" + encoded(id) + "/raw?path=" + encoded(path),
    )
  }
  call(call(result, "text", []), "then", [arg(render)])
}

///|
fn Runtime::workspace(self : Runtime, parsed : Value, key : String) -> Value? {
  let parts = field(parsed, "pathname")
    .split("/")
    .filter(s => s != "")
    .map(s => s.to_owned())
    .to_array()
  guard parts is ["api", "workspaces", id, action, .. rest] else { return None }
  let raw : String = match action {
    "raw" | "preview" | "entries" => {
      let query = call(get(parsed, "searchParams"), "get", [arg("path")])
      if query.is_string() {
        query.cast()
      } else {
        ""
      }
    }
    "file" => rest.to_owned().join("/")
    "site" => "book/site/generated/" + rest.to_owned().join("/")
    _ => return None
  }
  guard clean(raw) is Some(relative) else {
    return Some(
      reply({ "ok": false, "status": "invalid_path", "route": key }, status=400),
    )
  }
  if action == "entries" {
    let name = relative.split("/").to_array().last().unwrap().to_owned()
    return Some(
      reply([
        {
          "workspace_id": id,
          "path": relative,
          "name": name,
          "kind": content_kind(relative),
          "writable": false,
        },
      ]),
    )
  }
  if absent(self.fetch) {
    return Some(rejected("fetch is unavailable for portable bundle assets."))
  }
  let path = relative
    .split("/")
    .map(s => encoded(s.to_owned()))
    .to_array()
    .join("/")
  let request = call(self.fetch, "call", [
    @js.globalThis,
    get(url(path, self.base), "href"),
  ])
  if action == "preview" {
    Some(
      call(request, "then", [
        arg(fn(result : Value) { preview(id, relative, key, result) }),
      ]),
    )
  } else {
    Some(request)
  }
}

///|
fn Runtime::handle(self : Runtime, input : Value, init : Value) -> Value {
  let mut method_ = field(init, "method")
  if method_ == "" {
    method_ = field(input, "method")
  }
  if method_ != "" && method_.to_upper() != "GET" {
    return self.forward(input, init)
  }
  let raw : String = if input.is_string() {
    input.cast()
  } else {
    field(input, "url")
  }
  if raw == "" ||
    (
      !absent(get(global("URL"), "canParse")) &&
      !call(global("URL"), "canParse", [arg(raw), arg(self.location)]).cast()
    ) {
    return self.forward(input, init)
  }
  let parsed = url(raw, self.location)
  let path = field(parsed, "pathname")
  if !path.has_prefix("/api/") {
    return self.forward(input, init)
  }
  let key = path + field(parsed, "search")
  for candidate in [key, path] {
    if !absent(self.responses) &&
      call(global("Object"), "hasOwn", [self.responses, arg(candidate)]).cast() {
      return resolved(response(get(self.responses, candidate), 200))
    }
  }
  if path.has_prefix("/api/workspaces/") &&
    self.workspace(parsed, key) is Some(result) {
    return resolved(result)
  }
  resolved(
    reply(
      {
        "ok": false,
        "status": "offline_snapshot_miss",
        "route": key,
        "message": "This portable app-tool bundle does not include an offline snapshot for the requested API route.",
      },
      status=404,
    ),
  )
}

///|
fn main {
  if absent(global("document")) {
    return
  }
  let snapshot = Value::from_json_string("__MOONDESK_PORTABLE_SNAPSHOT_V1__") catch {
    _ => return
  }
  let location = field(global("location"), "href")
  let script = field(get(global("document"), "currentScript"), "src")
  let runtime : Runtime = {
    responses: get(snapshot, "responses"),
    fetch: global("fetch"),
    base: field(url(".", if script == "" { location } else { script }), "href"),
    location,
  }
  @js.globalThis.set_with_string("__PORTABLE_APP_API_SNAPSHOT__", snapshot)
  @js.globalThis.set_with_string("fetch", fn(input : Value, init : Value) {
    runtime.handle(input, init)
  })
}
