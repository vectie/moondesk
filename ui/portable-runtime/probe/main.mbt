///|
using @js {type Value}

///|
fn[T] arg(x : T) -> Value {
  Value::cast_from(x)
}

///|
fn global(name : String) -> Value {
  @js.globalThis.get_with_string(name)
}

///|
fn call(obj : Value, name : String, args : FixedArray[Value]) -> Value {
  obj.apply_with_string(name, args)
}

///|
priv struct Probe {
  root : Value
  mut pending : Int32
}

///|
fn Probe::check(
  self : Probe,
  path : String,
  status : Int32,
  needle : String,
  snapshot~ : Bool,
  post~ : Bool = false,
  request~ : Bool = false,
) -> Unit {
  self.pending += 1
  let options = @js.Object::new()
  if post {
    options.set("method", "POST")
  }
  let input : Value = if request {
    global("Request").new([arg(path)])
  } else {
    arg(path)
  }
  let result = call(@js.globalThis, "fetch", [input, options.to_value()])
  let receive = fn(response : Value) {
    let code : Int32 = response.get_with_string("status")
    let marker = call(response.get_with_string("headers"), "get", [
      arg("x-portable-api-snapshot"),
    ])
    let signed = marker.is_string() && marker.cast() == "true"
    let finish = fn(body : String) {
      if code != status || !body.contains(needle) || signed != snapshot {
        self.root.set_with_string("id", "failed \{path} HTTP \{code} " + body)
        return
      }
      self.pending -= 1
      if self.pending == 0 {
        self.root.set_with_string("id", "verified")
      }
    }
    ignore(call(call(response, "text", []), "then", [arg(finish)]))
  }
  ignore(call(result, "then", [arg(receive)]))
}

///|
fn main {
  if global("document").is_undefined() {
    return
  }
  let p : Probe = {
    root: global("document").get_with_string("documentElement"),
    pending: 0,
  }
  p.check("/api/books?key=1", 200, "exact", snapshot=true)
  p.check("/api/books?key=2", 200, "fallback", snapshot=true, request=true)
  p.check("/api/missing", 404, "offline_snapshot_miss", snapshot=true)
  p.check("/api/books", 405, "", snapshot=false, post=true)
  p.check("/plain.txt", 200, "plain", snapshot=false)
  let base = "/api/workspaces/sample/"
  p.check(
    base + "preview?path=notes/test.md",
    200,
    "hello reader",
    snapshot=true,
  )
  p.check(
    base + "preview?path=notes/logo.png",
    200,
    "raw?path=notes%2Flogo.png",
    snapshot=true,
  )
  p.check(base + "preview?path=missing", 404, "not_found", snapshot=true)
  p.check(base + "raw?path=notes/test.md", 200, "hello reader", snapshot=false)
  p.check(
    base + "file/notes/%E6%B5%8B%20%2B.md",
    200,
    "unicode",
    snapshot=false,
  )
  p.check(base + "site/index.html", 200, "website", snapshot=false)
  p.check(base + "entries?path=docs/file.csv", 200, "table", snapshot=true)
  p.check(base + "raw?path=..%2Fescape", 400, "invalid_path", snapshot=true)
  p.check(
    base + "raw?path=https%3A%2F%2Finvalid.invalid",
    400,
    "invalid_path",
    snapshot=true,
  )
}
