///|
fn app_tool_portable_server_script_relative_path() -> String {
  @pathx.join(app_tool_portable_bundle_relative_dir(), "serve.mbtx")
}

///|
fn app_tool_portable_run_script_relative_path() -> String {
  @pathx.join(app_tool_portable_bundle_relative_dir(), "run-local.command")
}

///|
async fn app_tool_write_static_host_launcher(bundle_root : String) -> Unit {
  let server_path = @pathx.join(bundle_root, "serve.mbtx")
  let run_path = @pathx.join(bundle_root, "run-local.command")
  @fsx.write_to_file(server_path, portable_host_source, create=0o644)
  @fsx.write_to_file(run_path, app_tool_static_host_run_script(), create=0o755)
  @fs.chmod(run_path, 0o755) catch {
    _ => ()
  }
}

///|
fn app_tool_static_host_run_script() -> String {
  [
    "#!/bin/sh", "cd \"$(dirname \"$0\")\" || exit 1", "exec moon run serve.mbtx -- \"$@\"",
    "",
  ].join("\n")
}
