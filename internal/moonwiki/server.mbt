///|
pub struct Server {
  server : @http.Server
  port : Int32
}

///|
priv struct RunRef {
  workspace_id : String
  run_id : String
  run_root : String
  shared : Array[String]
  record : Json
}

///|
pub fn Server::port(self : Server) -> Int32 {
  self.port
}

///|
pub fn Server::close(self : Server) -> Unit {
  self.server.close()
}

///|
pub fn moondesk_health_path() -> String {
  "/__moondesk_health"
}

///|
fn moondesk_health_json(ui_root : String, workspace_root : String) -> Json {
  let context = workspace_context(workspace_root)
  {
    "ok": true,
    "service": "moondesk",
    "ui_root": @pathx.normalize(ui_root),
    "workspace_root": context.requested_root,
    "suite_root": context.suite_root,
    "books_root": context.books_root,
    "suite_path": context.state_dir,
    "tmp_path": context.tmp_root,
    "workspace_context": workspace_context_json(context),
  }
}

///|
pub async fn Server::new(
  host : String,
  port : Int32,
  dual_stack~ : Bool = true,
  reuse_addr~ : Bool = false,
) -> Server {
  let host = if host == "localhost" { "127.0.0.1" } else { host }
  let server = @http.Server::Server(
    @socket.Addr::parse("\{host}:\{port}"),
    dual_stack~,
    reuse_addr~,
  )
  { server, port: server.addr.port(), }
}

///|
pub async fn Server::serve_directory(self : Server, root : String) -> Unit {
  self.server.run_forever(
    (request, _, conn) => {
      handle_file_request(root, request.meth, strip_query(request.path), conn)
    },
    allow_failure=true,
  )
}

///|
pub async fn Server::serve_desk(
  self : Server,
  ui_root : String,
  workspace_root : String,
) -> Unit {
  let ui_root = @pathx.normalize(ui_root)
  // Keep the bootstrap root separate: it remains the stable owner of desktop
  // preferences even after the process activates another library.
  let bootstrap_root = workspace_context(workspace_root).requested_root
  let restored_root = restore_library_root(bootstrap_root)
  let initial_root = if prepare_moonsuite_workspace_root(restored_root) {
    restored_root
  } else {
    ignore(prepare_moonsuite_workspace_root(bootstrap_root))
    bootstrap_root
  }
  let active_root = Ref(initial_root)
  @async.with_task_group(group => {
    group.spawn_bg(
      () => supervisor_bridge_auto_pump(active_root),
      no_wait=true,
      allow_failure=true,
    )
    self.server.run_forever(
      (request, body, conn) => {
        handle_desk_request(
          ui_root, bootstrap_root, active_root, request, body, conn,
        )
      },
      allow_failure=true,
    )
  })
}

///|
async fn handle_desk_request(
  ui_root : String,
  bootstrap_root : String,
  active_root : Ref[String],
  request : @http.Request,
  body : &@io.Reader,
  conn : @http.ServerConnection,
) -> Unit {
  let host = request.headers.get("host").unwrap_or("")
  if !moondesk_browser_host_allowed(host) {
    send_status(conn, 421, "Misdirected Request", "Unapproved MoonDesk host\n")
    return
  }
  let origin = request.headers.get("origin").unwrap_or("")
  if !moondesk_browser_origin_allowed(origin, host, method_=request.meth) {
    send_status(conn, 403, "Forbidden", "Unapproved MoonDesk origin\n")
    return
  }
  if !moondesk_access_env("MOONDESK_ALLOWED_HOSTS").is_empty() &&
    strip_query(request.path) == moondesk_health_path() &&
    is_read_method(request.meth) {
    send_json(conn, request.meth, { "ok": true, "service": "moondesk" })
    return
  }
  if moondesk_public_access_gate(request, body, conn) {
    return
  }
  let path = strip_query(request.path)
  let workspace_root = active_root.val
  if path == moondesk_health_path() {
    handle_health_request(ui_root, workspace_root, request.meth, conn)
  } else if path == "/api/desktop/library" {
    handle_desktop_library_request(
      bootstrap_root,
      active_root,
      request.meth,
      body,
      conn,
    )
  } else if path.has_prefix("/pack-apps/") {
    handle_pack_app_proxy(
      workspace_root,
      request.meth,
      request.path,
      request.headers.get("content-type").unwrap_or(""),
      body,
      conn,
    )
  } else if path == "/api" || path.has_prefix("/api/") {
    handle_api_request(
      workspace_root,
      request.meth,
      request.path,
      body,
      conn,
      active_root~,
      cookie=request.headers.get("cookie").unwrap_or(""),
    )
  } else {
    handle_file_request(ui_root, request.meth, path, conn)
  }
}

///|
fn moondesk_browser_host_allowed(host : StringView) -> Bool {
  moondesk_host_matches(
    host.to_owned(),
    moondesk_access_env("MOONDESK_ALLOWED_HOSTS"),
  )
}

///|
fn moondesk_browser_origin_allowed(
  origin : StringView,
  host : StringView,
  method_~ : @http.RequestMethod = Get,
) -> Bool {
  let origin = origin.to_owned().trim().to_owned().to_lower()
  let host = host.to_owned().trim().to_owned().to_lower()
  let scheme = @env.get_env_var("MOONDESK_PUBLIC_SCHEME").unwrap_or("http")
  (origin == "" && is_read_method(method_)) ||
  (
    moondesk_browser_host_allowed(host) &&
    (scheme == "http" || scheme == "https") &&
    origin == scheme + "://" + host
  )
}

///|
async fn handle_health_request(
  ui_root : String,
  workspace_root : String,
  method_ : @http.RequestMethod,
  conn : @http.ServerConnection,
) -> Unit {
  guard method_ is Get || method_ is Head else {
    send_status(conn, 405, "Method Not Allowed", "Method Not Allowed\n")
    return
  }
  send_json(conn, method_, moondesk_health_json(ui_root, workspace_root))
}

///|
async fn handle_file_request(
  root : String,
  method_ : @http.RequestMethod,
  path : StringView,
  conn : @http.ServerConnection,
) -> Unit {
  let root = @pathx.normalize(root)
  guard method_ is Get || method_ is Head else {
    send_status(conn, 405, "Method Not Allowed", "Method Not Allowed\n")
    return
  }
  match resolve_request_path(root, path) {
    Some(file_path) =>
      if @fs.exists(file_path) {
        let cache_control = if path.has_prefix("/assets/") {
          "public, max-age=31536000, immutable"
        } else {
          "no-cache"
        }
        send_file(conn, method_, file_path, 200, "OK", cache_control~)
      } else {
        send_status(conn, 404, "Not Found", "Not Found\n")
      }
    None => send_status(conn, 400, "Bad Request", "Bad Request\n")
  }
}
