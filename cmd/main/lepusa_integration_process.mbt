///|
async fn build_lepusa_runtime(lepusa_root : String) -> Bool {
  let build_code = @trusted_host.build_lepusa_runtime(lepusa_root)
  if build_code != 0 {
    println("lepusa failed: Lepusa runtime build exited with \{build_code}")
    false
  } else {
    true
  }
}

///|
async fn build_moondesk_sidecar(repo_root : String) -> Bool {
  let build_code = @trusted_host.build_moondesk_sidecar(repo_root)
  if build_code != 0 {
    println("lepusa failed: MoonDesk sidecar build exited with \{build_code}")
    false
  } else {
    true
  }
}

///|
async fn copy_moondesk_sidecar(
  repo_root : String,
  target : String,
  out_dir : String,
) -> Bool {
  let workspace_build = @fsx.exists(@pathx.join(repo_root, "moon.work")) catch {
    _ => false
  }
  let source = moondesk_sidecar_build_output(repo_root, workspace_build~)
  let destination = lepusa_integration_sidecar_path(target, out_dir)
  @fsx.make_directory(
    @pathx.dirname(destination).to_owned(),
    recursive=true,
    exists_ok=true,
  ) catch {
    error => {
      println("lepusa failed: could not create sidecar directory: \{error}")
      return false
    }
  }
  let data = @fs.read_file(source) catch {
    error => {
      println("lepusa failed: could not read MoonDesk sidecar: \{error}")
      return false
    }
  }
  @fs.write_file(
    destination,
    data,
    create_mode=CreateOrTruncate,
    permission=0o755,
  ) catch {
    error => {
      println("lepusa failed: could not write MoonDesk sidecar: \{error}")
      return false
    }
  }
  @fs.chmod(destination, 0o755) catch {
    error => {
      println(
        "lepusa failed: could not make MoonDesk sidecar executable: \{error}",
      )
      return false
    }
  }
  copy_moondesk_flow_runtime(repo_root, target, out_dir) &&
  copy_moondesk_moonclaw_runtime(repo_root, target, out_dir)
}

///|
fn lepusa_runtime_build_output(lepusa_root : String) -> String {
  @pathx.join(
    lepusa_root, "_build/native/release/build/cmd/runtime/runtime.exe",
  )
}

///|
async fn copy_lepusa_runtime(
  lepusa_root : String,
  target : String,
  out_dir : String,
) -> Bool {
  let source = lepusa_runtime_build_output(lepusa_root)
  let destination = lepusa_integration_bundle_paths(target, out_dir).runtime_executable
  @fsx.make_directory(
    @pathx.dirname(destination).to_owned(),
    recursive=true,
    exists_ok=true,
  ) catch {
    error => {
      println("lepusa failed: could not create runtime directory: \{error}")
      return false
    }
  }
  let data = @fs.read_file(source) catch {
    error => {
      println("lepusa failed: could not read built Lepusa runtime: \{error}")
      return false
    }
  }
  @fs.write_file(
    destination,
    data,
    create_mode=CreateOrTruncate,
    permission=0o755,
  ) catch {
    error => {
      println("lepusa failed: could not bundle Lepusa runtime: \{error}")
      return false
    }
  }
  @fs.chmod(destination, 0o755) catch {
    error => {
      println(
        "lepusa failed: could not make Lepusa runtime executable: \{error}",
      )
      return false
    }
  }
  true
}

///|
fn moondesk_launcher_with_bundled_service_path(
  target : String,
  launcher : String,
) -> String? {
  // Earlier desktop bundles supplied a legacy file even on a fresh install.
  // Leave the variable unset for normal workspace-bound pairing. An operator
  // override always takes priority, including one which fails validation.
  let launcher = if target == "macos" {
    let legacy =
      #|export MOONDESK_EXECUTION_SANDBOX_CONFIG="${MOONDESK_EXECUTION_SANDBOX_CONFIG:-$LEPUSA_APP_DATA_DIR/control/execution-sandbox/moonclaw.json}"
    let conditional =
      #|if [ -z "${MOONDESK_EXECUTION_SANDBOX_CONFIG:-}" ] && [ -f "$LEPUSA_APP_DATA_DIR/control/execution-sandbox/moonclaw.json" ]; then
      #|  export MOONDESK_EXECUTION_SANDBOX_CONFIG="$LEPUSA_APP_DATA_DIR/control/execution-sandbox/moonclaw.json"
      #|fi
    launcher.replace(old=legacy, new=conditional)
  } else {
    launcher
  }
  let (marker, path_export) = if target == "macos" {
    (
      "APP_DIR=$(CDPATH= cd -- \"$(dirname -- \"$0\")/..\" && pwd)\n", "PATH=\"$APP_DIR/MacOS:$PATH\"\nexport PATH\nexport MOONDESK_MOONFLOW_BIN=\"$APP_DIR/MacOS/moonflow\"\ncd \"$APP_DIR/Resources\" || exit 1\n",
    )
  } else if target == "linux" {
    (
      "APP_DIR=$(CDPATH= cd -- \"$(dirname -- \"$0\")\" && pwd)\n", "PATH=\"$APP_DIR:$PATH\"\nexport PATH\nexport MOONDESK_MOONFLOW_BIN=\"$APP_DIR/moonflow\"\ncd \"$APP_DIR\" || exit 1\n",
    )
  } else {
    return Some(launcher)
  }
  let prior = "PATH=\"$APP_DIR/MacOS:$PATH\"\nexport PATH\ncd \"$APP_DIR/Resources\" || exit 1\n"
  if launcher.contains(path_export) {
    Some(launcher)
  } else if target == "macos" && launcher.contains(marker + prior) {
    Some(launcher.replace(old=marker + prior, new=marker + path_export))
  } else if launcher.contains(marker) {
    Some(launcher.replace(old=marker, new=marker + path_export))
  } else {
    None
  }
}

///|
async fn configure_moondesk_launcher_service_path(
  target : String,
  out_dir : String,
) -> Bool {
  let launcher_path = lepusa_integration_bundle_paths(target, out_dir).launcher
  let launcher = @fs.read_file(launcher_path).text() catch {
    error => {
      println("lepusa failed: could not read generated launcher: \{error}")
      return false
    }
  }
  guard moondesk_launcher_with_bundled_service_path(target, launcher)
    is Some(configured) else {
    println("lepusa failed: generated launcher has an unsupported layout")
    return false
  }
  @fsx.write_to_file(launcher_path, configured, create=0o755) catch {
    error => {
      println("lepusa failed: could not configure generated launcher: \{error}")
      return false
    }
  }
  @fs.chmod(launcher_path, 0o755) catch {
    error => {
      println(
        "lepusa failed: could not make generated launcher executable: \{error}",
      )
      return false
    }
  }
  true
}

///|
async fn copy_moondesk_ui_bundle(
  ui_dir : String,
  target : String,
  out_dir : String,
) -> Bool {
  let destination = lepusa_integration_bundled_ui_dir(target, out_dir)
  if !path_is_directory(ui_dir) {
    println("lepusa failed: UI dist is not a directory: \{ui_dir}")
    return false
  }
  if @fs.exists(destination) {
    @fs.rmdir(destination, recursive=true) catch {
      error => {
        println("lepusa failed: could not replace bundled UI dir: \{error}")
        return false
      }
    }
  }
  if copy_directory_tree(ui_dir, destination) {
    true
  } else {
    println("lepusa failed: could not copy UI dist to bundled resources")
    false
  }
}

///|
async fn copy_directory_tree(source : String, destination : String) -> Bool {
  @fsx.make_directory(destination, recursive=true, exists_ok=true) catch {
    _ => return false
  }
  for name in directory_names(source, include_hidden=true) {
    let child_source = @pathx.join(source, name)
    let child_destination = @pathx.join(destination, name)
    if path_is_directory(child_source) {
      if !copy_directory_tree(child_source, child_destination) {
        return false
      }
    } else if !copy_file_bytes(child_source, child_destination) {
      return false
    }
  }
  true
}

///|
async fn copy_file_bytes(source : String, destination : String) -> Bool {
  let data = @fs.read_file(source) catch { _ => return false }
  @fsx.make_directory(
    @pathx.dirname(destination).to_owned(),
    recursive=true,
    exists_ok=true,
  ) catch {
    _ => return false
  }
  @fs.write_file(
    destination,
    data,
    create_mode=CreateOrTruncate,
    permission=0o644,
  ) catch {
    _ => return false
  }
  true
}

///|
async fn directory_names(
  path : String,
  include_hidden~ : Bool,
) -> Array[String] {
  let dir = @fs.opendir(path) catch { _ => return [] }
  defer dir.close()
  let names = dir.read_all(include_hidden~) catch { _ => return [] }
  names.sort()
  names
}

///|
async fn path_is_directory(path : String) -> Bool {
  let kind = @fs.kind(path) catch { _ => return false }
  kind is Directory
}

///|
fn lepusa_integration_bundled_ui_dir(
  target : String,
  out_dir : String,
) -> String {
  @pathx.dirname(lepusa_integration_bundle_paths(target, out_dir).entrypoint).to_owned()
}

///|
async fn copy_moondesk_live_bundle_files(
  repo_root : String,
  lepusa_root : String,
  options : LepusaIntegrationOptions,
  out_dir : String,
) -> Bool {
  if !copy_lepusa_runtime(lepusa_root, options.target, out_dir) {
    return false
  }
  if !copy_moondesk_sidecar(repo_root, options.target, out_dir) {
    return false
  }
  if !copy_moondesk_ui_bundle(options.ui_dir, options.target, out_dir) {
    return false
  }
  configure_moondesk_launcher_service_path(options.target, out_dir)
}

///|
fn moondesk_sidecar_build_output(
  repo_root : String,
  workspace_build~ : Bool = false,
) -> String {
  @pathx.join(
    repo_root,
    if workspace_build {
      "_build/native/release/build/vectie/moondesk/cmd/main/main.exe"
    } else {
      "_build/native/release/build/cmd/main/main.exe"
    },
  )
}

///|
fn lepusa_integration_sidecar_path(target : String, out_dir : String) -> String {
  let paths = lepusa_integration_bundle_paths(target, out_dir)
  if target == "macos" {
    @pathx.join(paths.app_root, "Contents/MacOS/moondesk-sidecar")
  } else if target == "windows" {
    @pathx.join(paths.app_root, "moondesk-sidecar.exe")
  } else {
    @pathx.join(paths.app_root, "moondesk-sidecar")
  }
}

///|
async fn run_lepusa_integration_smoke(
  options : LepusaIntegrationOptions,
  repo_root : String,
  lepusa_root : String,
  project : String,
  out_dir : String,
  manifest_path : String,
) -> Bool {
  for
    step in lepusa_integration_smoke_steps(
      options, project, out_dir, manifest_path,
    ) {
    if !run_lepusa_integration_step(step, lepusa_root) {
      println("lepusa smoke \{options.target}: failed at \{step.name}")
      return false
    }
    if step.name == "bundle-write" {
      if !copy_lepusa_runtime(lepusa_root, options.target, out_dir) {
        return false
      }
      if !copy_moondesk_sidecar(repo_root, options.target, out_dir) {
        return false
      }
      if !configure_moondesk_launcher_service_path(options.target, out_dir) {
        return false
      }
    }
  }
  if !run_lepusa_integration_bundle_check(options, out_dir, manifest_path) {
    println("lepusa smoke \{options.target}: failed at bundle-check")
    return false
  }
  println("lepusa smoke \{options.target}: ok")
  true
}

///|
async fn run_lepusa_integration_live_smoke(
  options : LepusaIntegrationOptions,
  repo_root : String,
  lepusa_root : String,
  project : String,
  out_dir : String,
  manifest_path : String,
) -> Bool {
  for
    step in lepusa_integration_live_smoke_steps(
      options, project, out_dir, manifest_path,
    ) {
    if !run_lepusa_integration_step(step, lepusa_root) {
      println("lepusa live-smoke \{options.target}: failed at \{step.name}")
      return false
    }
    if step.name == "bundle-write" {
      if !copy_moondesk_live_bundle_files(
          repo_root, lepusa_root, options, out_dir,
        ) {
        return false
      }
    }
  }
  if !run_lepusa_integration_live_bundle_check(options, out_dir, manifest_path) {
    println("lepusa live-smoke \{options.target}: failed at bundle-check")
    return false
  }
  println("lepusa live-smoke \{options.target}: ok")
  true
}

///|
async fn run_lepusa_integration_live_build(
  options : LepusaIntegrationOptions,
  repo_root : String,
  lepusa_root : String,
  project : String,
  out_dir : String,
  manifest_path : String,
) -> Bool {
  for
    step in lepusa_integration_live_build_steps(
      options, project, out_dir, manifest_path,
    ) {
    if !run_lepusa_integration_step(step, lepusa_root) {
      println("lepusa live-build \{options.target}: failed at \{step.name}")
      return false
    }
    if step.name == "bundle-write" {
      if !copy_moondesk_live_bundle_files(
          repo_root, lepusa_root, options, out_dir,
        ) {
        return false
      }
    }
  }
  if !run_lepusa_integration_live_bundle_check(options, out_dir, manifest_path) {
    println("lepusa live-build \{options.target}: failed at bundle-check")
    return false
  }
  println("lepusa live-build \{options.target}: ok")
  true
}

///|
async fn run_lepusa_integration_live_runtime(
  options : LepusaIntegrationOptions,
  repo_root : String,
  lepusa_root : String,
  project : String,
  out_dir : String,
  manifest_path : String,
) -> Bool {
  for
    step in lepusa_integration_live_runtime_steps(
      options, project, out_dir, manifest_path,
    ) {
    if !run_lepusa_integration_step(step, lepusa_root) {
      println(
        "lepusa \{options.command} \{options.target}: failed at \{step.name}",
      )
      return false
    }
    if step.name == "bundle-write" {
      if !copy_moondesk_live_bundle_files(
          repo_root, lepusa_root, options, out_dir,
        ) {
        return false
      }
    }
  }
  if options.command == "live-launch" &&
    !run_lepusa_integration_live_bundle_check(options, out_dir, manifest_path) {
    println("lepusa live-launch \{options.target}: failed at bundle-check")
    return false
  }
  println("lepusa \{options.command} \{options.target}: ok")
  true
}

///|
async fn run_lepusa_integration_step(
  step : LepusaIntegrationProcessStep,
  lepusa_root : String,
) -> Bool {
  if step.args.is_empty() {
    println("lepusa failed: \{step.name} has no reviewed command plan")
    return false
  }
  let operation = match step.operation {
    Ok(operation) => operation
    Err(message) => {
      println("lepusa failed: \{step.name} is invalid: \{message}")
      return false
    }
  }
  let code = @trusted_host.run_lepusa_operation(lepusa_root, operation)
  if code != 0 {
    println("lepusa failed: \{step.name} exited with \{code}")
    false
  } else {
    true
  }
}

///|
fn lepusa_integration_live_smoke_steps(
  options : LepusaIntegrationOptions,
  project : String,
  out_dir : String,
  manifest_path : String,
) -> Array[LepusaIntegrationProcessStep] {
  let verify = { ..options, command: "verify", }
  let bundle = { ..options, command: "bundle-write", }
  let session = { ..options, command: "runtime-session", }
  [
    {
      name: "verify",
      args: lepusa_integration_process_args(
        verify, project, out_dir, manifest_path,
      ),
      operation: trusted_lepusa_operation(
        verify, project, out_dir, manifest_path,
      ),
    },
    {
      name: "bundle-write",
      args: lepusa_integration_process_args(
        bundle, project, out_dir, manifest_path,
      ),
      operation: trusted_lepusa_operation(
        bundle, project, out_dir, manifest_path,
      ),
    },
    {
      name: "runtime-session",
      args: lepusa_integration_process_args(
        session, project, out_dir, manifest_path,
      ),
      operation: trusted_lepusa_operation(
        session, project, out_dir, manifest_path,
      ),
    },
  ]
}

///|
fn lepusa_integration_live_build_steps(
  options : LepusaIntegrationOptions,
  project : String,
  out_dir : String,
  manifest_path : String,
) -> Array[LepusaIntegrationProcessStep] {
  let verify = { ..options, command: "verify", }
  let bundle = { ..options, command: "bundle-write", }
  [
    {
      name: "verify",
      args: lepusa_integration_process_args(
        verify, project, out_dir, manifest_path,
      ),
      operation: trusted_lepusa_operation(
        verify, project, out_dir, manifest_path,
      ),
    },
    {
      name: "bundle-write",
      args: lepusa_integration_process_args(
        bundle, project, out_dir, manifest_path,
      ),
      operation: trusted_lepusa_operation(
        bundle, project, out_dir, manifest_path,
      ),
    },
  ]
}

///|
fn lepusa_integration_live_runtime_steps(
  options : LepusaIntegrationOptions,
  project : String,
  out_dir : String,
  manifest_path : String,
) -> Array[LepusaIntegrationProcessStep] {
  let steps = lepusa_integration_live_build_steps(
    options, project, out_dir, manifest_path,
  )
  let runtime_command = if options.command == "live-launch" {
    { ..options, command: "runtime-launch", }
  } else {
    { ..options, command: "runtime-session", }
  }
  steps.push({
    name: runtime_command.command,
    args: lepusa_integration_process_args(
      runtime_command, project, out_dir, manifest_path,
    ),
    operation: trusted_lepusa_operation(
      runtime_command, project, out_dir, manifest_path,
    ),
  })
  steps
}

///|
fn lepusa_integration_smoke_steps(
  options : LepusaIntegrationOptions,
  project : String,
  out_dir : String,
  manifest_path : String,
) -> Array[LepusaIntegrationProcessStep] {
  let verify = { ..options, command: "verify", }
  let bundle = { ..options, command: "bundle-write", }
  let session = { ..options, command: "runtime-session", }
  let asset = { ..options, command: "runtime-asset", }
  [
    {
      name: "verify",
      args: lepusa_integration_process_args(
        verify, project, out_dir, manifest_path,
      ),
      operation: trusted_lepusa_operation(
        verify, project, out_dir, manifest_path,
      ),
    },
    {
      name: "bundle-write",
      args: lepusa_integration_process_args(
        bundle, project, out_dir, manifest_path,
      ),
      operation: trusted_lepusa_operation(
        bundle, project, out_dir, manifest_path,
      ),
    },
    {
      name: "runtime-session",
      args: lepusa_integration_process_args(
        session, project, out_dir, manifest_path,
      ),
      operation: trusted_lepusa_operation(
        session, project, out_dir, manifest_path,
      ),
    },
    {
      name: "runtime-asset",
      args: lepusa_integration_process_args(
        asset, project, out_dir, manifest_path,
      ),
      operation: trusted_lepusa_operation(
        asset, project, out_dir, manifest_path,
      ),
    },
  ]
}

///|
fn trusted_lepusa_operation(
  options : LepusaIntegrationOptions,
  project : String,
  out_dir : String,
  manifest_path : String,
) -> Result[@trusted_host.LepusaOperation, String] {
  let target = match @trusted_host.lepusa_target(options.target) {
    Ok(target) => target
    Err(message) => return Err(message)
  }
  match options.command {
    "doctor" => Ok(@trusted_host.lepusa_doctor(target))
    "verify" =>
      @trusted_host.lepusa_verify(target, project, strict=options.strict)
    "run" => @trusted_host.lepusa_run(target, project)
    "launch-session" => @trusted_host.lepusa_launch_session(target, project)
    "bundle-plan" => @trusted_host.lepusa_bundle_plan(target, project)
    "bundle-write" =>
      @trusted_host.lepusa_bundle_write(target, project, out_dir)
    "build" => @trusted_host.lepusa_build(target, project, out_dir)
    "asset" => @trusted_host.lepusa_asset(project, options.asset_url)
    "runtime-session" => @trusted_host.lepusa_runtime_session(manifest_path)
    "runtime-launch" => @trusted_host.lepusa_runtime_launch(manifest_path)
    "runtime-asset" =>
      @trusted_host.lepusa_runtime_asset(manifest_path, options.asset_url)
    "launch" => @trusted_host.lepusa_launch(target, project)
    _ => Err("Lepusa operation is not supported")
  }
}

///|
fn lepusa_integration_process_args(
  options : LepusaIntegrationOptions,
  project : String,
  out_dir : String,
  manifest_path : String,
) -> Array[String] {
  let command_pkg = if lepusa_integration_command_uses_runtime(options.command) {
    "cmd/runtime"
  } else {
    "cmd/main"
  }
  let args = ["run", command_pkg, "--target", "native", "--"]
  match options.command {
    "doctor" => {
      args.push("doctor")
      args.push(options.target)
    }
    "verify" => {
      args.push("verify")
      args.push(options.target)
      if options.strict {
        args.push("--strict")
      }
      args.push("--project")
      args.push(project)
    }
    "run" | "launch-session" | "bundle-plan" => {
      args.push(options.command)
      args.push(options.target)
      args.push("--project")
      args.push(project)
    }
    "bundle-write" | "build" => {
      args.push(options.command)
      args.push(options.target)
      args.push(out_dir)
      args.push("--project")
      args.push(project)
    }
    "asset" => {
      args.push("asset")
      args.push(options.asset_url)
      args.push("--project")
      args.push(project)
    }
    "runtime-session" => {
      args.push("launch-session")
      args.push("--manifest")
      args.push(manifest_path)
    }
    "runtime-launch" => {
      args.push("launch")
      args.push("--manifest")
      args.push(manifest_path)
    }
    "runtime-asset" => {
      args.push("asset")
      args.push(options.asset_url)
      args.push("--manifest")
      args.push(manifest_path)
    }
    "launch" => {
      args.push("run")
      args.push(options.target)
      args.push("--launch")
      args.push("--project")
      args.push(project)
    }
    _ => ()
  }
  args
}

///|
fn lepusa_integration_runtime_manifest_path(
  target : String,
  out_dir : String,
) -> String {
  if target == "macos" {
    @pathx.join(out_dir, "moondesk.app/Contents/Resources/lepusa/runtime.json")
  } else {
    @pathx.join(out_dir, "moondesk/lepusa/runtime.json")
  }
}
