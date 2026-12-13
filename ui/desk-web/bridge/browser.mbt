///|
/// Browser and Node interop. All control flow, callbacks and domain logic
/// live in MoonBit. Values crossing the host boundary use Rabbita's JS API.
pub type V = @js.Value

///|
pub fn[T] value(item : T) -> V {
  @js.Value::cast_from(item)
}

///|
pub let null_value : V = value((@js.Nullable::null() : @js.Nullable[V]))

///|
pub let missing : V = global("undefined")

///|
pub fn global(name : String) -> V {
  @js.globalThis.get_with_string(name)
}

///|
pub fn present(item : V) -> Bool {
  !item.is_undefined() && !item.is_null()
}

///|
pub fn get(target : V, key : String) -> V {
  if present(target) {
    target.get_with_string(key)
  } else {
    missing
  }
}

///|
pub fn put(target : V, key : String, item : V) -> V {
  target.set_with_string(key, item)
  item
}

///|
pub fn call(target : V, name : String, args : FixedArray[V]) -> V {
  target.apply_with_string(name, args)
}

///|
pub fn invoke(target : V, args : FixedArray[V]) -> V {
  target.apply(args)
}

///|
pub fn construct(target : V, args : FixedArray[V]) -> V {
  target.new(args)
}

///|
pub fn method_if(target : V, name : String, args : FixedArray[V]) -> V {
  if present(get(target, name)) {
    call(target, name, args)
  } else {
    missing
  }
}

///|
pub fn invoke_if(target : V, args : FixedArray[V]) -> V {
  if present(target) {
    invoke(target, args)
  } else {
    missing
  }
}

///|
pub fn text(item : V) -> String {
  if item.is_string() {
    item.cast()
  } else {
    global("String").apply([item])
  }
}

///|
pub fn number(item : V) -> Double {
  if item.is_number() {
    item.cast()
  } else {
    global("Number").apply([item])
  }
}

///|
pub fn truth(item : V) -> Bool {
  if item.is_bool() {
    item.cast()
  } else {
    global("Boolean").apply([item])
  }
}

///|
pub fn equal(a : V, b : V) -> Bool {
  if a.is_number() && b.is_number() {
    number(a) == number(b)
  } else {
    global("Object").apply_with_string("is", [a, b])
  }
}

///|
pub fn add(a : V, b : V) -> V {
  if a.is_string() || b.is_string() {
    value(text(a) + text(b))
  } else {
    value(number(a) + number(b))
  }
}

///|
pub fn alternative(item : V, f : () -> V raise?) -> V raise? {
  if truth(item) {
    item
  } else {
    f()
  }
}

///|
pub fn or_else(item : V, f : () -> V raise?) -> V raise? {
  if present(item) {
    item
  } else {
    f()
  }
}

///|
pub fn and_then(item : V, f : () -> V raise?) -> V raise? {
  if truth(item) {
    f()
  } else {
    item
  }
}

///|
pub fn defaulted(item : V, f : () -> V raise?) -> V raise? {
  if item.is_undefined() {
    f()
  } else {
    item
  }
}

///|
pub fn object(items : Array[(String, V)]) -> V {
  let obj = @js.Object::new()
  for (k, v) in items {
    obj[k] = v
  }
  obj.to_value()
}

///|
pub fn list(items : FixedArray[V]) -> V {
  value(items)
}

///|
pub fn entries(item : V) -> Array[V] {
  let items = call(global("Array"), "from", [item])
  Array::makei(items.get_with_string("length"), i => items.get_with_index(i))
}

///|
pub fn spread(items : FixedArray[V]) -> FixedArray[V] {
  call(list(items), "flat", []).cast()
}

///|
pub fn kind(item : V) -> String {
  if item.is_string() {
    "string"
  } else if item.is_bool() {
    "boolean"
  } else if item.is_number() {
    "number"
  } else if item.is_undefined() {
    "undefined"
  } else if item.is_symbol() {
    "symbol"
  } else if present(get(item, "call")) {
    "function"
  } else {
    "object"
  }
}

///|
pub fn attempt(action : () -> V?) -> Result[V?, V] {
  let result : V? = @js.Error_::wrap(() => value(action())) catch {
    @js.Error_(cause) => return Err(cause)
  }
  Ok(result)
}

///|
pub fn throw_error(error : V) -> V {
  let signal = call(global("AbortSignal"), "abort", [error])
  call(signal, "throwIfAborted", [])
}

///|
pub fn checked(action : () -> V) -> V raise {
  @js.Error_::wrap(action)
}

///|
pub async fn wait(action : () -> V) -> V {
  let promise : @js.Promise[V] = call(global("Promise"), "resolve", [
    checked(action),
  ]).cast()
  let guarded : @js.Promise[V] = call(value(promise), "then", [
    value((data : V) => list([value(true), data])),
    value((cause : V) => list([value(false), cause])),
  ]).cast()
  let result = guarded.wait()
  if truth(get(result, "0")) {
    get(result, "1")
  } else {
    invalid(get(result, "1"))
  }
}

///|
pub fn promise(action : async () -> V) -> V {
  value(
    @js.Promise::from_async(() => {
      action() catch {
        @js.Error_(cause) | Invalid(cause) => reject(cause)
        err => reject(construct(global("Error"), [value(err.to_string())]))
      }
    }),
  )
}

///|
pub fn loader(path : String) -> V {
  call(
    call(global("process"), "getBuiltinModule", [value("module")]),
    "createRequire",
    [value(path)],
  )
}

///|
pub fn factory(build : (FixedArray[V]) -> V, base~ : V = global("Object")) -> V {
  let host = call(global("Object"), "bind", [null_value])
  let proto = call(global("Object"), "create", [get(base, "prototype")])
  ignore(put(host, "prototype", proto))
  let init = value((_ : V, args : FixedArray[V]) => {
    let instance = build(args)
    call(global("Object"), "setPrototypeOf", [instance, proto])
  })
  construct(global("Proxy"), [host, object([("construct", init)])])
}

///|
pub fn inherit_instance(base : V, args : V) -> V {
  construct(base, args.cast())
}

///|
/// Compare decimal magnitudes and table totals without losing large integers.
pub fn exact(a : V, b : V, operation : String) -> V {
  let left = try! @string.parse_bigint(text(a))
  let right = try! @string.parse_bigint(text(b))
  if operation == "<" {
    return value(left < right)
  }
  let n = if operation == "+" { left + right } else { left - right }
  invoke(global("BigInt"), [value(n.to_string())])
}

///|
pub fn compare(a : V, b : V, op : String) -> Bool {
  if a.is_string() && b.is_string() {
    let order = String::lexical_compare(text(a), text(b))
    match op {
      "<" => order < 0
      ">" => order > 0
      "<=" => order <= 0
      _ => order >= 0
    }
  } else {
    let x = number(a)
    let y = number(b)
    match op {
      "<" => x < y
      ">" => x > y
      "<=" => x <= y
      _ => x >= y
    }
  }
}

///|
/// Preserve key omission without mutating the host's reference.
pub fn omit(input : V, keys : Array[String]) -> V {
  let result = call(global("Object"), "assign", [object([]), input])
  for key in keys {
    ignore(call(global("Reflect"), "deleteProperty", [result, value(key)]))
  }
  result
}

///|
pub fn reject(error : V) -> V {
  call(global("Promise"), "reject", [error])
}

///|
pub fn loose_equal(a : V, b : V) -> Bool {
  if !present(a) || !present(b) {
    !present(a) && !present(b)
  } else if a.is_number() || b.is_number() {
    number(a) == number(b)
  } else {
    equal(a, b)
  }
}

///|
fn bits(a : V) -> UInt32 {
  number(a).to_int64().to_int().reinterpret_as_uint()
}

///|
pub fn bit_and(a : V, b : V) -> V {
  value((bits(a) & bits(b)).reinterpret_as_int())
}

///|
pub fn bit_xor(a : V, b : V) -> V {
  value((bits(a) ^ bits(b)).reinterpret_as_int())
}

///|
pub fn shift(a : V, b : V) -> V {
  value(bits(a).reinterpret_as_int() >> (bits(b).reinterpret_as_int() & 31))
}

///|
pub fn unsigned_shift(a : V, b : V) -> V {
  value((bits(a) >> (bits(b).reinterpret_as_int() & 31)).to_double())
}

///|
/// Propagate a synchronous host exception into the surrounding async block.
pub fn checked_invoke(callback : V, args : FixedArray[V]) -> V raise {
  checked(() => invoke(callback, args))
}

///|
priv suberror Invalid {
  Invalid(V)
}

///|
pub async fn attempt_async(action : async () -> V?) -> Result[V?, V] {
  let result = action() catch {
    @js.Error_(cause) => return Err(cause)
    Invalid(cause) => return Err(cause)
    reason =>
      return Err(construct(global("Error"), [value(reason.to_string())]))
  }
  Ok(result)
}

///|
pub fn invalid(error : V) -> V raise {
  raise Invalid(error)
}

///|
pub async fn resolve(item : V) -> V {
  wait(() => item)
}

///|
/// Collect the argument list used by DOM append/replaceChildren test doubles.
pub fn variadic(f : V) -> V {
  construct(global("Proxy"), [
    f,
    object([("apply", value((_ : V, _ : V, args : V) => invoke(f, [args])))]),
  ])
}

///|
pub fn remove(target : V, key : String) -> V {
  if present(target) {
    call(global("Reflect"), "deleteProperty", [target, value(key)])
  } else {
    value(true)
  }
}

///|
pub fn bind_method(bind : (V) -> V) -> V {
  let invoke_method = value((_ : V, context : V, args : FixedArray[V]) => {
    invoke(bind(context), args)
  })
  construct(global("Proxy"), [
    value(() => missing),
    object([("apply", invoke_method)]),
  ])
}

///|
pub fn subclass(base : V, adapt : V) -> V {
  let init = value((target : V, args : FixedArray[V]) => {
    let parts : FixedArray[V] = invoke(adapt, args).cast()
    construct(target, parts)
  })
  construct(global("Proxy"), [base, object([("construct", init)])])
}

///|
pub fn checked_call(target : V, key : String, args : FixedArray[V]) -> V raise {
  checked(() => call(target, key, args))
}

///|
pub fn checked_method_if(
  target : V,
  key : String,
  args : FixedArray[V],
) -> V raise {
  checked(() => method_if(target, key, args))
}

///|
pub fn checked_invoke_if(target : V, args : FixedArray[V]) -> V raise {
  checked(() => invoke_if(target, args))
}

///|
pub fn checked_construct(target : V, args : FixedArray[V]) -> V raise {
  checked(() => construct(target, args))
}

///|
/// A browser realm can be supplied explicitly when constructing an isolated
/// view. This keeps each document, language, selection and event loop local.
pub fn environment(bindings : V, name : String) -> V {
  let host = get(bindings, "realm")
  if !present(host) {
    return global(name)
  }
  if name == "globalThis" {
    return host
  }
  if truth(call(global("Reflect"), "has", [host, value(name)])) {
    return get(host, name)
  }
  global(name)
}
