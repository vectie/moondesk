///|
pub fn pattern(source : String, flags : String) -> V {
  construct(global("RegExp"), [value(source), value(flags)])
}

///|
pub fn as_array(source : V) -> V {
  call(global("Array"), "from", [source])
}

///|
pub fn merge(objects : FixedArray[V]) -> V {
  let target = object([])
  for item in objects {
    ignore(call(global("Object"), "assign", [target, item]))
  }
  target
}

///|
pub fn has(target : V, key : V) -> Bool {
  call(global("Reflect"), "has", [target, key]).cast()
}

///|
pub fn instance(target : V, ctor : V) -> Bool {
  call(get(ctor, "prototype"), "isPrototypeOf", [target]).cast()
}

///|
pub fn error_value(error : Error) -> V {
  match error {
    @js.Error_(cause) => cause
    Invalid(cause) => cause
    _ => construct(global("Error"), [value(error.to_string())])
  }
}

///|
