///|
let active_latex_builds : Ref[Int32] = Ref(0)

///|
async fn moonstem_executable() -> String? {
  let configured = @env.get_env_var("MOONSTEM_BIN").unwrap_or("")
  let home = @env.get_env_var("HOME").unwrap_or("")
  let candidates = if configured != "" {
    [configured]
  } else {
    [
      home + "/.local/bin/moonstem",
      "/opt/homebrew/bin/moonstem",
      "/usr/local/bin/moonstem",
    ]
  }
  for path in candidates {
    if canonical_regular_file("MoonStem", path) is Ok(executable) &&
      @fs.can_execute(executable) {
      return Some(executable)
    }
  }
  None
}

///|
/// Run the fixed MoonStem build command and accept only a bounded PDF result.
pub async fn build_latex_pdf(
  project : String,
  source : String,
) -> Result[Bytes, Json] {
  guard safe_absolute_path(project) && safe_absolute_path(source) else {
    return Err({ "kind": "invalid_source" })
  }
  let project = @fs.realpath(project) catch {
    _ => return Err({ "kind": "invalid_source" })
  }
  guard project != "/" &&
    source.has_prefix(project + "/") &&
    source.to_lower().has_suffix(".tex") &&
    canonical_regular_file("LaTeX source", source) is Ok(_) else {
    return Err({ "kind": "invalid_source" })
  }
  guard active_latex_builds.val < 2 else { return Err({ "kind": "busy" }) }
  active_latex_builds.val += 1
  defer {
    active_latex_builds.val -= 1
  }
  guard moonstem_executable() is Some(executable) else {
    return Err({ "kind": "moonstem_unavailable" })
  }
  let scratch = @fs.tmpdir(prefix="moondesk-latex-")
  defer (@fs.rmdir(scratch, recursive=true) catch { _ => () })
  let output = scratch + "/preview.pdf"
  let (status, log) = @async.with_timeout(245_000, () => {
    @process.collect_stderr(executable, ["build", project, source, output])
  }) catch {
    @async.TimeoutError => return Err({ "kind": "timeout" })
    _ => return Err({ "kind": "build_unavailable" })
  }
  if status != 0 {
    return Err(
      @json.parse(log.text()) catch {
        _ => { "kind": "build_unavailable" }
      },
    )
  }
  let kind = @fs.kind(output, follow_symlink=false) catch {
    _ => return Err({ "kind": "no_pdf" })
  }
  guard kind is Regular else { return Err({ "kind": "no_pdf" }) }
  let file = @fs.open(output, mode=ReadOnly)
  defer file.close()
  let size = file.size()
  guard size > 5 && size <= 32L * 1024L * 1024L else {
    return Err({ "kind": "pdf_size" })
  }
  let pdf = file.read_exactly(size.to_int())
  if pdf[:5] == b"%PDF-"[:] {
    Ok(pdf)
  } else {
    Err({ "kind": "no_pdf" })
  }
}
