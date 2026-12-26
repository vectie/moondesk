///|
fn mooncode_batch_is_readonly_exploration(
  ops : Array[Json],
  evidence : Map[String, MoonCodeEvidenceRow],
) -> Bool {
  if ops.is_empty() {
    return false
  }
  for operation in ops {
    let status = json_field_string(operation, "status", default="")
    if status == "failed" || status == "running" || status == "queued" {
      return false
    }
    let id = json_field_string(operation, "id", default="")
    match evidence.get(id) {
      Some(item) => {
        if item.state == "failed" || item.approval is Some(_) || item.diff != "" {
          return false
        }
        if item.kind != "read" && item.kind != "search" && item.kind != "web" {
          return false
        }
      }
      None => {
        let tool = json_field_string(operation, "tool", default="")
        if tool != "read" &&
          tool != "search" &&
          tool != "list" &&
          tool != "glob" &&
          tool != "grep" &&
          tool != "web" {
          return false
        }
      }
    }
  }
  true
}

///|
fn flush_exploration_batches(
  groups : Array[@rabbita.Html],
  pending : Array[@rabbita.Html],
  op_count : Int32,
) -> Unit {
  if pending.is_empty() {
    return
  }
  if pending.length() == 1 {
    groups.push(pending[0])
    return
  }
  let step_count = pending.length()
  let label = "Explored \{step_count} steps (\{op_count} reads/searches)"
  let inner = pending.copy()
  groups.push(
    @html.node(
      "details",
      @html.Attrs::build()
      .class("mooncode-exploration-group")
      .data_set("testid", "mooncode-exploration-group"),
      [
        @html.node(
          "summary",
          @html.Attrs::build().class("mooncode-exploration-summary"),
          [
            ui_icon("search"),
            span(
              attrs=@html.Attrs::build()
                .data_set("i18n", "code.explored_steps")
                .data_set(
                  "i18n-params",
                  ({ "steps": step_count, "operations": op_count } : Json).stringify(),
                ),
              label,
            ),
          ],
        ),
        div(class="mooncode-exploration-body", inner),
      ],
    ),
  )
}

///|
/// Render the canonical graph using the existing evidence cards and file action.
/// Batch branches mean selection, not ordering or inferred dependencies.
fn render_mooncode_work_content(
  dispatch : Dispatch[Msg],
  model : Model,
  row : MoonCodeActivityRow,
) -> @rabbita.Html {
  let nodes = json_field_json_array_items(row.graph, "nodes")
  if nodes.is_empty() {
    return div(class="mooncode-work-content", [
      if mooncode_detail_repeats_evidence(row.detail, row.evidence) {
        @html.nothing
      } else {
        mooncode_activity_detail(row.detail)
      },
      render_mooncode_evidence_list(
        dispatch,
        model,
        row.session_id,
        row.evidence,
      ),
    ])
  }
  let operations : Map[String, Array[Json]] = Map([])
  let resources : Map[String, Array[Json]] = Map([])
  let evidence : Map[String, MoonCodeEvidenceRow] = Map([])
  let shown : Map[String, Bool] = Map([])
  let sources : Map[String, String] = Map([])
  for edge in json_field_json_array_items(row.graph, "edges") {
    if json_field_string(edge, "kind", default="") == "recalls" {
      sources[json_field_string(edge, "to", default="")] = json_field_string(
        edge,
        "from",
        default="",
      )
    }
  }
  for item in row.evidence {
    evidence[item.item_id] = item
  }
  for node in nodes {
    let kind = json_field_string(node, "kind", default="")
    let (index, key) = if kind == "operation" {
      (operations, json_field_string(node, "batch_id", default=""))
    } else if kind == "resource" {
      (resources, json_field_string(node, "operation_id", default=""))
    } else {
      continue
    }
    match index.get(key) {
      Some(items) => items.push(node)
      None => index[key] = [node]
    }
  }
  let groups : Array[@rabbita.Html] = []
  let mut pending_exploration : Array[@rabbita.Html] = []
  let mut pending_exploration_ops = 0
  for batch in nodes {
    if json_field_string(batch, "kind", default="") != "batch" {
      continue
    }
    let batch_id = json_field_string(batch, "id", default="")
    let batch_ops = operations.get(batch_id).unwrap_or([])
    let calls : Array[@rabbita.Html] = []
    for operation in batch_ops {
      let id = json_field_string(operation, "id", default="")
      let children : Array[@rabbita.Html] = []
      // Sandbox writes live in the retained snapshot, not at the matching
      // path in the book. Their review controls belong to the receipt.
      let linked = resources.get(id).unwrap_or([])
      let book_files = if !linked.is_empty() &&
        evidence.get(id) is Some(item) &&
        item.sandbox_receipt is Some(receipt) {
        let scratch : Map[String, Bool] = Map([])
        for path in receipt.changed_paths {
          scratch[path] = true
        }
        for change in receipt.changes {
          scratch[change.relative_path] = true
        }
        linked.filter(resource => {
          !scratch.contains(json_field_string(resource, "path", default=""))
        })
      } else {
        linked
      }
      match evidence.get(id) {
        Some(item) => {
          shown[id] = true
          children.push(
            render_mooncode_live_evidence(
              dispatch,
              model,
              row.session_id,
              item,
              hide_path=item.path != "" &&
                book_files.any(resource => {
                  json_field_string(resource, "path", default="") == item.path
                }),
            ),
          )
        }
        None => {
          let status = json_field_string(operation, "status", default="")
          children.push(
            p(class="mooncode-graph-operation-title", [
              span(json_field_string(operation, "tool", default="")),
              span(
                attrs=@html.Attrs::build().data_set(
                  "i18n",
                  mooncode_work_status_i18n_key(status),
                ),
                status,
              ),
            ]),
          )
        }
      }
      for resource in book_files {
        let path = json_field_string(resource, "path", default="")
        let version = json_field_string(resource, "fingerprint", default="")
        if path != "" {
          children.push(
            button(
              class="mooncode-graph-resource",
              attrs=@html.Attrs::build()
                .title(
                  if version == "" {
                    path
                  } else {
                    path + " · " + version
                  },
                )
                .data_set("resource-version", version),
              on_click=dispatch(OpenQuickPath(path)),
              path,
            ),
          )
        }
      }
      if sources.get(id) is Some(source) {
        children.push(
          @html.node(
            "a",
            @html.Attrs::build()
            .class("mooncode-graph-source")
            .href("#" + source)
            .data_set("i18n", "code.result_source"),
            [@html.text("Source result")],
          ),
        )
      }
      calls.push(
        div(
          class="mooncode-graph-operation",
          attrs=@html.Attrs::build().id(id),
          children,
        ),
      )
    }
    let batch_el = div(class="mooncode-graph-batch", [
      p(class="mooncode-graph-step", [
        span(
          attrs=@html.Attrs::build().data_set("i18n", "code.execution_step"),
          "Step",
        ),
        span(json_field_int(batch, "step", default=0).to_string()),
      ]),
      div(class="mooncode-graph-branches", calls),
    ])
    if mooncode_batch_is_readonly_exploration(batch_ops, evidence) {
      pending_exploration.push(batch_el)
      pending_exploration_ops += batch_ops.length()
    } else {
      flush_exploration_batches(
        groups, pending_exploration, pending_exploration_ops,
      )
      pending_exploration = []
      pending_exploration_ops = 0
      groups.push(batch_el)
    }
  }
  flush_exploration_batches(
    groups, pending_exploration, pending_exploration_ops,
  )
  groups.push(
    render_mooncode_evidence_list(
      dispatch,
      model,
      row.session_id,
      row.evidence.filter(item => !shown.contains(item.item_id)),
    ),
  )
  div(
    class="mooncode-work-graph",
    attrs=@html.Attrs::build().data_set("testid", "mooncode-work-graph"),
    groups,
  )
}

///|
// Older streams concatenate every step summary above the same cards.
// Replacing that growing pre on each append forces WebKit to wrap it again.
// Keep independent progress text, including any live suffix.
fn mooncode_detail_repeats_evidence(
  detail : String,
  evidence : Array[MoonCodeEvidenceRow],
) -> Bool {
  if detail == "" || evidence.is_empty() {
    return false
  }
  let seen : Set[String] = Set([])
  let parts : Array[String] = []
  for item in evidence {
    if mooncode_has_card_detail(item) &&
      mooncode_execution_recovery(item) == "" &&
      !seen.contains(item.detail) {
      seen.insert(item.detail) |> ignore
      parts.push(item.detail)
    }
  }
  parts.join("\n") == detail
}

///|
/// Only replace the exact runtime status. Keep actual tool text verbatim.
fn mooncode_activity_detail(detail : String) -> @rabbita.Html {
  match detail {
    "" => @html.nothing
    "Started working on the request.\nThe model plan was unavailable, so MoonClaw continued with a bounded local plan."
    | "The model plan was unavailable, so MoonClaw continued with a bounded local plan." =>
      p(
        class="mooncode-activity-detail",
        attrs=@html.Attrs::build().data_set("i18n", "code.planner_fallback"),
        "The model could not plan this request. MoonClaw tried a local plan.",
      )
    _ => pre(class="mooncode-activity-detail", detail)
  }
}
