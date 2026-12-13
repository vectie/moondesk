///|
fn builtin(name : String) -> V {
  call(global("process"), "getBuiltinModule", [value(name)])
}

///|
let fs : V = builtin("fs")

///|
let path : V = builtin("path")

///|
let spawn_sync : V = get(builtin("child_process"), "spawnSync")

///|
let argv : V = get(global("process"), "argv")

///|
let base_url : V = get(argv, "2")

///|
let cdp_port : V = get(argv, "3")

///|
let fixture_root : V = get(argv, "4")

///|
let scenario : V = defaulted(get(argv, "5"), () => value("full"))

///|
async fn main {
  validate_arguments()
  ignore(
    match text(scenario) {
      "screen-reader" => run_screen_reader_scenario()
      "keyboard-transients" => verify_keyboard_transients()
      "phase7-editing" | "editor-ui" => run_phase7_editing()
      "empty" => run_empty_library()
      "accessibility" => run_accessibility()
      "phase8-layout" => run_phase8_layout()
      "capability" => run_capability_rendered_evidence()
      "capability-responsive" => run_capability_responsive_evidence()
      "capability-scale" => run_capability_scale_evidence()
      "quickstart-before-restart" => run_quickstart_before_restart()
      "quickstart-after-restart" => run_quickstart_after_restart()
      _ => run()
    },
  ) catch {
    error => {
      let cause = error_value(error)
      ignore(
        call(global("console"), "error", [
          alternative(get(cause, "stack"), () => get(cause, "message")),
        ]),
      )
      ignore(call(global("process"), "exit", [value(1)]))
    }
  }
}
