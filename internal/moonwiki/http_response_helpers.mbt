///|
fn http_transport_headers(values : Map[String, String]) -> @http.Headers {
  let headers : @http.Headers = Map([])
  for name, value in values {
    headers[CaseInsensitiveString(name)] = value
  }
  headers
}

///|
async fn send_file(
  conn : @http.ServerConnection,
  method_ : @http.RequestMethod,
  path : String,
  code : Int32,
  reason : String,
  cache_control~ : String = "",
) -> Unit {
  if cache_control != "" {
    conn.send_response(code, reason, extra_headers={
      "content-type": @preview.content_type(path),
      "cache-control": cache_control,
    })
  } else {
    conn.send_response(code, reason, extra_headers={
      "content-type": @preview.content_type(path),
    })
  }
  if method_ is Head {
    conn.end_response()
    return
  }
  conn.write(@fs.read_file(path).binary())
  conn.end_response()
}

///|
async fn send_isolated_preview_file(
  conn : @http.ServerConnection,
  method_ : @http.RequestMethod,
  path : String,
  code : Int32,
  reason : String,
) -> Unit {
  conn.send_response(
    code,
    reason,
    extra_headers=http_transport_headers(
      @preview.isolated_preview_headers(path),
    ),
  )
  if method_ is Head {
    conn.end_response()
    return
  }
  if @pathx.ext(path) == ".html" {
    conn.write(@fs.read_file(path).text() + isolated_preview_observer_bridge())
  } else {
    conn.write(@fs.read_file(path).binary())
  }
  conn.end_response()
}

///|
fn isolated_preview_observer_bridge() -> String {
  "<script>" + desk_preview_source + "</script>"
}

///|
async fn send_status(
  conn : @http.ServerConnection,
  code : Int32,
  reason : String,
  body : String,
) -> Unit {
  conn.send_response(code, reason, extra_headers={
    "content-type": "text/plain; charset=utf-8",
  })
  conn.write(body)
  conn.end_response()
}

///|
async fn send_json(
  conn : @http.ServerConnection,
  method_ : @http.RequestMethod,
  body : Json,
) -> Unit {
  send_json_text(conn, method_, body.stringify(indent=2) + "\n")
}

///|
async fn send_json_text(
  conn : @http.ServerConnection,
  method_ : @http.RequestMethod,
  body : String,
) -> Unit {
  conn.send_response(200, "OK", extra_headers={
    "content-type": "application/json; charset=utf-8",
  })
  if method_ is Head {
    conn.end_response()
    return
  }
  conn.write(body)
  conn.end_response()
}

///|
async fn send_text(
  conn : @http.ServerConnection,
  method_ : @http.RequestMethod,
  content_type : String,
  body : String,
) -> Unit {
  conn.send_response(200, "OK", extra_headers={ "content-type": content_type })
  if method_ is Head {
    conn.end_response()
    return
  }
  conn.write(body)
  conn.end_response()
}

///|
async fn send_api_error(
  conn : @http.ServerConnection,
  method_ : @http.RequestMethod,
  code : Int32,
  reason : String,
  message : String,
) -> Unit {
  conn.send_response(code, reason, extra_headers={
    "content-type": "application/json; charset=utf-8",
  })
  if method_ is Head {
    conn.end_response()
    return
  }
  let body = api_contract_response(
    { "error": message },
    ok=false,
    status="error",
    message~,
    next_action="inspect_request",
  )
  conn.write(body.stringify(indent=2) + "\n")
  conn.end_response()
}

///|
async fn send_api_json_error(
  conn : @http.ServerConnection,
  method_ : @http.RequestMethod,
  code : Int32,
  reason : String,
  payload : Json,
) -> Unit {
  send_api_json_error_with_headers(conn, method_, code, reason, payload, {})
}

///|
async fn send_api_json_error_with_headers(
  conn : @http.ServerConnection,
  method_ : @http.RequestMethod,
  code : Int32,
  reason : String,
  payload : Json,
  extra_headers : Map[String, String],
) -> Unit {
  let headers = { "content-type": "application/json; charset=utf-8" }
  for key, value in extra_headers {
    headers[key] = value
  }
  conn.send_response(
    code,
    reason,
    extra_headers=http_transport_headers(headers),
  )
  if method_ is Head {
    conn.end_response()
    return
  }
  conn.write(payload.stringify(indent=2) + "\n")
  conn.end_response()
}
