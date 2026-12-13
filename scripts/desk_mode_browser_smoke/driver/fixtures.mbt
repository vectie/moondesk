///|
let workspace_keyboard_viewports : V = list([
  object([
    ("width", value(1440.0)),
    ("height", value(900.0)),
    ("navigation", value("desktop")),
  ]),
  object([
    ("width", value(1024.0)),
    ("height", value(768.0)),
    ("navigation", value("desktop")),
  ]),
  object([
    ("width", value(390.0)),
    ("height", value(844.0)),
    ("navigation", value("compact")),
  ]),
  object([
    ("width", value(320.0)),
    ("height", value(700.0)),
    ("navigation", value("compact")),
  ]),
])

///|
let shared_shell_accessibility_viewports : V = list([
  object([
    ("width", value(1440.0)),
    ("height", value(900.0)),
    ("navigation", value("desktop")),
  ]),
  object([
    ("width", value(1024.0)),
    ("height", value(768.0)),
    ("navigation", value("desktop")),
  ]),
  object([
    ("width", value(390.0)),
    ("height", value(844.0)),
    ("navigation", value("compact")),
  ]),
  object([
    ("width", value(320.0)),
    ("height", value(700.0)),
    ("navigation", value("compact")),
  ]),
])

///|
let shared_shell_destinations : V = list([
  object([
    ("label", value("Desk")),
    ("testid", value("mode-desk")),
    ("compactTestid", value("compact-mode-desk")),
    ("activity", value("home")),
  ]),
  object([
    ("label", value("Wiki")),
    ("testid", value("mode-wiki")),
    ("compactTestid", value("compact-mode-wiki")),
    ("activity", value("pages")),
  ]),
  object([
    ("label", value("Code")),
    ("testid", value("mode-code")),
    ("compactTestid", value("compact-mode-code")),
    ("activity", value("code")),
  ]),
  object([
    ("label", value("Flow")),
    ("testid", value("mode-flow")),
    ("compactTestid", value("compact-mode-flow")),
    ("activity", value("flow")),
  ]),
  object([
    ("label", value("Packs")),
    ("testid", value("mode-packs")),
    ("compactTestid", value("compact-mode-packs")),
    ("activity", value("packs")),
  ]),
])

///|
let capability_rendered_cases : V = list([
  object([
    ("id", value("detected-running")),
    ("running", value(true)),
    ("installed", value(true)),
    ("configured", value(true)),
    ("supported", value(true)),
    ("codeTitle", value("Code assistance is ready")),
    ("codeDetail", value("You can start or continue Code conversations.")),
    ("codeAction", value("")),
    ("requestsTitle", value("Request automation is ready")),
    (
      "requestsDetail",
      value(
        "Requests can be saved now and automation can process scheduled work.",
      ),
    ),
    ("requestsAction", value("")),
    ("flowAvailable", value(true)),
    ("flowState", value("legitimate-zero")),
  ]),
  object([
    ("id", value("installed-stopped")),
    ("running", value(false)),
    ("installed", value(true)),
    ("configured", value(true)),
    ("supported", value(true)),
    ("codeTitle", value("Code assistance is stopped")),
    (
      "codeDetail",
      value("Start Code assistance before beginning a conversation."),
    ),
    ("codeAction", value("Start Code assistance")),
    ("requestsTitle", value("Request automation is stopped")),
    (
      "requestsDetail",
      value("Requests can still be saved. Start automation for scheduled work."),
    ),
    ("requestsAction", value("Start automation")),
    ("flowAvailable", value(false)),
    ("flowState", value("capability-limited")),
  ]),
  object([
    ("id", value("not-installed")),
    ("running", value(false)),
    ("installed", value(false)),
    ("configured", value(false)),
    ("supported", value(true)),
    ("codeTitle", value("Code assistance is not installed")),
    ("codeDetail", value("Install Code assistance to use Code conversations.")),
    ("codeAction", value("Install Code assistance")),
    ("requestsTitle", value("Request automation needs setup")),
    (
      "requestsDetail",
      value(
        "Requests can still be saved. Review setup before using scheduled work.",
      ),
    ),
    ("requestsAction", value("Review setup")),
    ("flowAvailable", value(false)),
    ("flowState", value("capability-limited")),
  ]),
  object([
    ("id", value("misconfigured")),
    ("running", value(false)),
    ("installed", value(true)),
    ("configured", value(false)),
    ("supported", value(true)),
    ("codeTitle", value("Code assistance needs configuration")),
    (
      "codeDetail",
      value("Review the configuration before using Code assistance."),
    ),
    ("codeAction", value("Review configuration")),
    ("requestsTitle", value("Request automation needs setup")),
    (
      "requestsDetail",
      value(
        "Requests can still be saved. Review setup before using scheduled work.",
      ),
    ),
    ("requestsAction", value("Review setup")),
    ("flowAvailable", value(false)),
    ("flowState", value("capability-limited")),
  ]),
  object([
    ("id", value("unsupported-platform")),
    ("running", value(false)),
    ("installed", value(true)),
    ("configured", value(true)),
    ("supported", value(false)),
    ("codeTitle", value("Code assistance is not supported here")),
    (
      "codeDetail",
      value(
        "You can continue with Pages and files without local Code assistance.",
      ),
    ),
    ("codeAction", value("")),
    ("requestsTitle", value("Request automation is not supported here")),
    (
      "requestsDetail",
      value("Requests can still be saved without local scheduled automation."),
    ),
    ("requestsAction", value("")),
    ("flowAvailable", value(false)),
    ("flowState", value("capability-limited")),
  ]),
  object([
    ("id", value("temporarily-unavailable")),
    ("unavailable", value(true)),
    ("running", value(false)),
    ("installed", value(false)),
    ("configured", value(false)),
    ("supported", value(true)),
    ("codeTitle", value("Code assistance status is unavailable")),
    (
      "codeDetail",
      value(
        "Check again when status information is available. Pages and files remain available.",
      ),
    ),
    ("codeAction", value("Check again")),
    ("requestsTitle", value("Request automation status is unavailable")),
    (
      "requestsDetail",
      value(
        "Requests can still be saved. Check automation status again when available.",
      ),
    ),
    ("requestsAction", value("Check again")),
    ("flowAvailable", value(false)),
    ("flowState", value("capability-limited")),
  ]),
])

///|
let keyboard_transient_viewports : V = list([
  object([
    ("width", value(1440.0)),
    ("height", value(900.0)),
    ("navigation", value("desktop")),
  ]),
  object([
    ("width", value(1024.0)),
    ("height", value(768.0)),
    ("navigation", value("desktop")),
  ]),
  object([
    ("width", value(390.0)),
    ("height", value(844.0)),
    ("navigation", value("compact")),
  ]),
  object([
    ("width", value(320.0)),
    ("height", value(700.0)),
    ("navigation", value("compact")),
  ]),
])

///|
let screen_reader_viewports : V = list([
  object([
    ("id", value("desktop")),
    ("width", value(1440.0)),
    ("height", value(900.0)),
    ("navigation", value("desktop")),
  ]),
  object([
    ("id", value("compact")),
    ("width", value(390.0)),
    ("height", value(844.0)),
    ("navigation", value("compact")),
  ]),
])

///|
let screen_reader_destinations : V = list(
  spread([
    as_array(
      call(shared_shell_destinations, "map", [
        value((destination : V) => {
          merge([destination, object([("source", value("primary-navigation"))])])
        }),
      ]),
    ),
    list([
      object([
        ("label", value("Requests")),
        ("activity", value("requests")),
        ("source", value("command-palette")),
        ("command", value("Open Requests")),
      ]),
    ]),
    list([
      object([
        ("label", value("Runs")),
        ("activity", value("runs")),
        ("source", value("command-palette")),
        ("command", value("Open Runs")),
      ]),
    ]),
    list([
      object([
        ("label", value("Review")),
        ("activity", value("review")),
        ("source", value("command-palette")),
        ("command", value("Open Review")),
      ]),
    ]),
    list([
      object([
        ("label", value("Publish")),
        ("activity", value("publish")),
        ("source", value("command-palette")),
        ("command", value("Open Publish")),
      ]),
    ]),
  ]),
)

///|
let screen_reader_actionable_roles : V = construct(global("Set"), [
  list([
    value("button"),
    value("checkbox"),
    value("combobox"),
    value("link"),
    value("menuitem"),
    value("option"),
    value("radio"),
    value("slider"),
    value("spinbutton"),
    value("switch"),
    value("tab"),
    value("textbox"),
    value("treeitem"),
  ]),
])

///|
let screen_reader_landmark_roles : V = construct(global("Set"), [
  list([
    value("banner"),
    value("complementary"),
    value("contentinfo"),
    value("form"),
    value("main"),
    value("navigation"),
    value("region"),
    value("search"),
  ]),
])
