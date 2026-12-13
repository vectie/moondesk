///|
/// Local sample state only. Reopening a URL restores the selected view.
priv struct Step {
  id : String
  name : String
  mut status : String
  mut timing : String
  mut detail : String
}

///|
priv struct Run {
  app : @bridge.V
  markup : @bridge.V
  variant : String
  steps : Array[Step]
  logs : Array[(String, String)]
  mut scenario : String
  mut selected : String
  mut view : String
  mut output : String
  mut paused : Bool
  mut controls_open : Bool
  mut notice : String
  mut reveal : Bool
}

///|
const BRIEF = "daily-research-brief.md"

///|
const NOTES = "source-notes.md"

///|
const CITATIONS = "citations.json"

///|
fn sample() -> Array[Step] {
  [
    {
      id: "collect",
      name: "Collect source notes",
      status: "Complete",
      timing: "12 s",
      detail: "Collected 12 source notes.",
    },
    {
      id: "verify",
      name: "Check citations",
      status: "Complete",
      timing: "8 s",
      detail: "Checked citations against the collected notes.",
    },
    {
      id: "draft",
      name: "Draft the brief",
      status: "Failed",
      timing: "4 s",
      detail: "The renderer timed out. The source notes and citations are saved.",
    },
    {
      id: "review",
      name: "Review the brief",
      status: "Waiting",
      timing: "—",
      detail: "Starts after the draft is available.",
    },
    {
      id: "export",
      name: "Export Markdown",
      status: "Waiting",
      timing: "—",
      detail: "Starts after the brief is approved.",
    },
  ]
}

///|
fn Run::icon(self : Run, glyph : String) -> String {
  @bridge.text(@bridge.invoke(self.markup, [@bridge.value(glyph)]))
}

///|
fn Run::button(
  self : Run,
  action : String,
  label : String,
  glyph~ : String = "",
  primary~ : Bool = false,
  disabled~ : Bool = false,
  icon_only~ : Bool = false,
  active? : Bool,
) -> String {
  let style = (if primary { " primary" } else { "" }) +
    (if icon_only { " icon-button" } else { "" })
  let blocked = if disabled { "disabled" } else { "" }
  let pressed = match active {
    None => ""
    Some(state) => "aria-pressed=\"\{state}\""
  }
  let title = if icon_only {
    "aria-label=\"\{label}\" title=\"\{label}\""
  } else {
    ""
  }
  let image = if glyph == "" { "" } else { self.icon(glyph) }
  let caption = if icon_only { "" } else { "<span>\{label}</span>" }
  (
    $|<button type="button" data-action="\{action}" class="button\{style}" \{blocked} \{pressed} \{title}>\{image}\{caption}</button>
  )
}

///|
fn Run::status(self : Run, text : String) -> String {
  let kind = match text {
    "Complete" => "complete"
    "Failed" | "Needs attention" => "failed"
    "Running" => "running"
    "Needs review" => "review"
    "Paused" => "paused"
    _ => "waiting"
  }
  (
    $|<span class="state state-\{kind}">\{self.icon(kind)}\{text}</span>
  )
}

///|
fn Run::update_url(self : Run) -> Unit {
  let url = @bridge.construct(@bridge.global("URL"), [
    @bridge.get(@bridge.global("location"), "href"),
  ])
  let params = @bridge.get(url, "searchParams")
  for
    (key, value) in [
      ("design", self.variant),
      ("state", self.scenario),
      ("step", self.selected),
      ("view", self.view),
      ("output", self.output),
    ] {
    if value != "" {
      @bridge.call(params, "set", [@bridge.value(key), @bridge.value(value)])
      |> ignore
    } else {
      @bridge.call(params, "delete", [@bridge.value(key)]) |> ignore
    }
  }
  @bridge.call(@bridge.global("history"), "replaceState", [
    @bridge.null_value,
    @bridge.value(""),
    url,
  ])
  |> ignore
}

///|
fn Run::shell(self : Run) -> String {
  (
    $|<header class="shell">
    $|    <div class="brand">\{self.icon("workflow")}<strong>MoonFlow</strong></div>
    $|    <span class="shell-book">\{self.icon("book")}Research desk</span>
    $|    <span class="demo">Demo data</span>
    $|  </header>
  )
}

///|
fn Run::header(self : Run) -> String {
  let state = if self.paused {
    "Paused"
  } else if self.steps[2].status == "Failed" {
    "Needs attention"
  } else if self.steps[2].status == "Running" {
    "Running"
  } else if self.steps[3].status == "Complete" {
    "Complete"
  } else {
    "Needs review"
  }
  let refresh = self.button(
    "refresh",
    "Refresh run",
    glyph="refresh",
    icon_only=true,
  )
  (
    $|<header class="run-head">
    $|    <div class="run-title"><h1>Daily research brief</h1><p>Revision r7 <span class="sep">/</span> <time datetime="2026-12-08T14:32:00+08:00">Dec 8, 14:32</time></p></div>
    $|    <div class="run-actions">\{self.status(state)}\{refresh}</div>
    $|  </header>
  )
}

///|
fn Run::index(self : Run) -> String {
  let tabs = self.button("steps", "Steps", active=self.view == "steps") +
    self.button("activity", "Activity", active=self.view == "activity")
  let rows = StringBuilder()
  if self.view == "activity" {
    for (time, text) in self.logs {
      rows.write_string("<li><time>\{time}</time><span>\{text}</span></li>")
    }
  } else {
    for i, step in self.steps {
      let current = if self.selected == step.id { "step" } else { "false" }
      rows.write_string(
        (
          $|<li><button type="button" data-step="\{step.id}" aria-current="\{current}">
          $|        <span class="sequence">0\{i+1}</span>
          $|        <strong>\{step.name}</strong>
          $|        \{self.status(step.status)}<span class="timing">\{step.timing}</span>
          $|      </button></li>
        ),
      )
    }
  }
  (
    $|<section class="index" aria-label="Run navigation">
    $|    <div class="switcher" aria-label="Run view">\{tabs}</div>
    $|    <ol class="\{self.view}">\{rows.to_string()}</ol>
    $|  </section>
  )
}

///|
fn Run::outputs(self : Run) -> String {
  let files = [NOTES, CITATIONS]
  if self.steps[2].status == "Complete" {
    files.push(BRIEF)
  }
  let buttons = files
    .map(file => {
      let opened = file == self.output
      let style = if opened { " file-open" } else { "" }
      let chevron = self.icon(
        if opened {
          "chevron-down"
        } else {
          "chevron-right"
        },
      )
      (
        $|<button type="button" class="file\{style}" data-file="\{file}" aria-expanded="\{opened}">\{self.icon("files")}<span translate="no">\{file}</span>\{chevron}</button>
      )
    })
    .join("")
  let preview = if self.output == "" {
    ""
  } else {
    let description = match self.output {
      BRIEF =>
        "The brief summarizes the notes and includes the checked citations."
      CITATIONS => "The citation checks are saved with their references."
      _ => "The 12 collected source notes are saved."
    }
    (
      $|<article class="output-preview"><h3 translate="no">\{self.output}</h3><p>\{description}</p></article>
    )
  }
  (
    $|<section class="outputs" aria-labelledby="outputs-heading">
    $|    <div class="section-head"><h2 id="outputs-heading">Results</h2></div>
    $|    <div class="files">
    $|      \{buttons}
    $|    </div>
    $|    \{preview}
    $|  </section>
  )
}

///|
fn Run::inspector(self : Run) -> String {
  let step = self.steps
    .iter()
    .find_first(s => s.id == self.selected)
    .unwrap_or(self.steps[2])
  let failed = step.status == "Failed"
  let style = if failed { "has-failure" } else { "" }
  let message = if failed {
    let retry = self.button(
      "retry",
      "Retry draft",
      glyph="refresh",
      primary=true,
      disabled=self.paused,
    )
    (
      $|<div class="incident">
      $|      <strong>Renderer timed out</strong>
      $|      <p>Source notes and citations are saved.</p>
      $|      <div class="actions">\{retry}</div>
      $|    </div>
    )
  } else {
    let detail = if step.status == "Running" {
      "Preparing the draft with the saved sources…"
    } else {
      step.detail
    }
    (
      $|<p class="step-message">\{detail}</p>
    )
  }
  let approval = if step.id == "review" && step.status == "Needs review" {
    let button = self.button(
      "approve",
      "Approve brief",
      glyph="check",
      primary=true,
    )
    (
      $|<div class="actions">\{button}</div>
    )
  } else {
    ""
  }
  let attempt = if step.id == "draft" && !failed {
    "2"
  } else if step.status == "Waiting" {
    "—"
  } else {
    "1"
  }
  let code = if failed {
    "<div><dt>Error code</dt><dd translate=\"no\">RENDER_TIMEOUT</dd></div>"
  } else {
    ""
  }
  (
    $|<section class="inspector \{style}" aria-labelledby="step-heading">
    $|    <div class="section-head"><h2 id="step-heading" tabindex="-1">\{step.name}</h2>\{self.status(step.status)}</div>
    $|    \{message}
    $|    \{approval}
    $|    <details class="technical">
    $|      <summary>Technical details</summary>
    $|      <dl><div><dt>Step ID</dt><dd translate="no">\{step.id}</dd></div><div><dt>Attempt</dt><dd>\{attempt}</dd></div>\{code}</dl>
    $|    </details>
    $|  </section>
  )
}

///|
fn Run::controls(self : Run) -> String {
  let opened = if self.controls_open { "open" } else { "" }
  let button = self.button(
    "pause",
    if self.paused {
      "Resume run"
    } else {
      "Pause run"
    },
    glyph=if self.paused { "play" } else { "paused" },
    disabled=self.steps[2].status == "Running" ||
      self.steps[3].status == "Complete",
  )
  (
    $|<details class="controls" \{opened}><summary>Run controls</summary><div class="controls-body">\{button}</div></details>
  )
}

///|
fn Run::ready(self : Run) -> String {
  let first = ["frontend", "impeccable", "jakub"].contains(self.variant)
  let panes = if first {
    self.inspector() + self.index()
  } else {
    self.index() + self.inspector()
  }
  let style = if first { " detail-first" } else { "" }
  (
    $|\{self.header()}<div class="board\{style}">
    $|    \{panes}
    $|    \{self.outputs()}\{self.controls()}
    $|  </div>
  )
}

///|
fn Run::other(self : Run) -> String {
  match self.scenario {
    "loading" => {
      let action = self.button("show", "Show sample run", primary=true)
      (
        $|<section class="other" aria-busy="true"><h1>Loading run…</h1><div class="skeleton" aria-hidden="true"><i></i><i></i><i></i></div>\{action}</section>
      )
    }
    "empty" => {
      let action = self.button(
        "show",
        "Load sample run",
        glyph="play",
        primary=true,
      )
      (
        $|<section class="other"><h1>No runs yet</h1><p>Load a sample run to inspect its steps and results.</p>\{action}</section>
      )
    }
    _ => {
      let action = self.button(
        "restore",
        "Retry loading",
        glyph="refresh",
        primary=true,
      )
      (
        $|<section class="other"><h1>Couldn’t load the run</h1><p>The run service didn’t respond. Try again to load the sample.</p>\{action}</section>
      )
    }
  }
}

///|
fn Run::find(self : Run, selector : String) -> @bridge.V {
  @bridge.call(self.app, "querySelector", [@bridge.value(selector)])
}

///|
fn Run::render(self : Run, focus : String) -> Unit {
  let content = if self.scenario == "ready" {
    self.ready()
  } else {
    self.other()
  }
  let html =
    $|\{self.shell()}<main id="run" tabindex="-1">\{content}<p class="notice" role="status">\{self.notice}</p></main>
  @bridge.put(self.app, "innerHTML", @bridge.value(html)) |> ignore
  if focus != "" {
    @bridge.method_if(self.find(focus), "focus", [
      @bridge.object([("preventScroll", @bridge.value(true))]),
    ])
    |> ignore
  }
  if self.reveal {
    @bridge.method_if(self.find(".output-preview"), "setAttribute", [
      @bridge.value("data-entered"),
      @bridge.value(""),
    ])
    |> ignore
    self.reveal = false
  }
}

///|
fn Run::retry(self : Run) -> Unit {
  let draft = self.steps[2]
  draft.status = "Running"
  self.notice = "Retrying the draft."
  @bridge.invoke(@bridge.global("setTimeout"), [
    @bridge.value(() => {
      draft.status = "Complete"
      draft.timing = "6 s"
      draft.detail = "The draft is saved and ready for review."
      self.steps[3].status = "Needs review"
      self.steps[3].detail = "Check the saved brief before exporting."
      self.logs.insert(0, ("14:32:31", "Draft completed on attempt 2."))
      self.selected = "review"
      self.view = "steps"
      self.notice = "Draft recovered. The brief is ready for review."
      self.update_url()
      self.render("#step-heading")
    }),
    @bridge.value(650),
  ])
  |> ignore
}

///|
fn Run::approve(self : Run) -> Unit {
  self.steps[3].status = "Complete"
  self.steps[3].detail = "The brief was approved in this demo."
  self.steps[4].status = "Complete"
  self.steps[4].detail = "The Markdown file is ready in Results."
  self.logs.insert(0, ("14:32:37", "Brief approved. Markdown exported."))
  self.notice = "Brief approved. The Markdown file is ready in Results."
  self.selected = "export"
}

///|
fn Run::click(self : Run, event : @bridge.V) -> Unit {
  let target = @bridge.call(@bridge.get(event, "target"), "closest", [
    @bridge.value("button"),
  ])
  guard @bridge.present(target) else { return }
  let data = @bridge.get(target, "dataset")
  fn read(key : String) -> String {
    let item = @bridge.get(data, key)
    if @bridge.present(item) {
      @bridge.text(item)
    } else {
      ""
    }
  }
  let step = read("step")
  let file = read("file")
  let action = read("action")
  let mut focus = "[data-action=\"\{action}\"]"
  self.controls_open = @bridge.present(self.find(".controls[open]"))
  if step != "" {
    self.selected = step
    focus = "[data-step=\"\{step}\"]"
  } else if file != "" {
    self.output = if self.output == file { "" } else { file }
    self.reveal = @bridge.truth(@bridge.get(event, "detail"))
    focus = "[data-file=\"\{file}\"]"
  } else {
    match action {
      "steps" | "activity" => self.view = action
      "pause" => {
        self.paused = !self.paused
        self.notice = if self.paused {
          "Run paused. Resume it to retry the draft."
        } else {
          "Run resumed."
        }
        focus = ".controls summary"
      }
      "refresh" =>
        self.notice = "Run refreshed. Your current step and result are still open."
      "show" | "restore" => {
        self.scenario = "ready"
        self.notice = "Run loaded."
        focus = "#run"
      }
      "retry" => {
        self.retry()
        focus = "#step-heading"
      }
      "approve" => {
        self.approve()
        focus = "#step-heading"
      }
      _ => ()
    }
  }
  self.update_url()
  self.render(focus)
}

///|
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> Unit {
  let doc = @bridge.global("document")
  let params = @bridge.construct(@bridge.global("URLSearchParams"), [
    @bridge.get(@bridge.global("location"), "search"),
  ])
  fn choice(
    name : String,
    allowed : Array[String],
    fallback : String,
  ) -> String {
    let requested = @bridge.text(
      @bridge.call(params, "get", [@bridge.value(name)]),
    )
    if allowed.contains(requested) {
      requested
    } else {
      fallback
    }
  }
  let variant = choice(
    "design",
    [
      "baseline", "frontend", "pro-max", "taste", "impeccable", "hallmark", "emil",
      "vercel", "jakub", "ui-skills",
    ],
    "impeccable",
  )
  let steps = sample()
  let run : Run = {
    app: @bridge.call(doc, "querySelector", [@bridge.value("#app")]),
    markup: @bridge.get(bindings, "iconMarkup"),
    variant,
    steps,
    logs: [
      ("14:32:24", "Draft the brief timed out."),
      ("14:32:20", "Check citations completed."),
      ("14:32:12", "Collect source notes completed."),
    ],
    scenario: choice(
      "state",
      ["ready", "loading", "empty", "unavailable"],
      "ready",
    ),
    selected: choice("step", steps.map(s => s.id), "draft"),
    view: choice("view", ["activity"], "steps"),
    output: choice("output", [NOTES, CITATIONS], ""),
    paused: false,
    controls_open: false,
    notice: "",
    reveal: false,
  }
  @bridge.put(
    @bridge.get(@bridge.get(doc, "body"), "dataset"),
    "design",
    @bridge.value(variant),
  )
  |> ignore
  @bridge.call(run.app, "addEventListener", [
    @bridge.value("click"),
    @bridge.value((event : @bridge.V) => run.click(event)),
  ])
  |> ignore
  run.render("")
}
