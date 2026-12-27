///|
#derive(Eq)
struct MoonCodeEvidenceRow {
  item_id : String
  kind : String
  state : String
  title : String
  path : String
  detail : String
  diff : String
  command : String
  output : String
  exit_code : Int32
  truncated : Bool
  approval : @mooncode_core.MoonCodeApproval?
  sandbox_receipt : @mooncode_core.MoonCodeSandboxReceipt?
  sandbox_receipt_invalid : Bool
}

///|
#derive(Eq)
struct MoonCodeActivityRow {
  gateway : Json?
  item_id : String
  tone : String
  label : String
  title : String
  detail : String
  reasoning : String
  status : String
  folded : Bool
  command_id : String
  client_turn_id : String
  session_id : String
  retry_prompt : String
  evidence : Array[MoonCodeEvidenceRow]
  graph : Json
}

///|
fn mooncode_work_status_i18n_key(status : String) -> String {
  match status {
    "queued" => "code.work_status_queued"
    "running" => "code.work_status_running"
    "done" => "code.work_status_done"
    "failed" => "code.work_status_failed"
    "cancelled" => "code.work_status_cancelled"
    _ => ""
  }
}

///|
fn mooncode_work_summary_i18n_key(title : String) -> String {
  match title {
    "Request queued" => "code.work_summary_queued"
    "Work interrupted" => "code.work_summary_interrupted"
    "Completed work" => "code.work_summary_completed"
    "Working on request" => "code.work_summary_working"
    "Planning next steps" => "code.work_planning"
    "Checked context" => "code.work_checked"
    "Command failed" => "code.work_command_failed"
    "Running command" => "code.work_command_running"
    "Finished command" => "code.work_command_finished"
    "Checking context" => "code.work_checking"
    "Could not check context" => "code.work_context_failed"
    "Editing files" => "code.work_editing"
    "Checking result" => "code.work_result_checking"
    "Checked result" => "code.work_result_checked"
    "Preparing output" => "code.work_output_preparing"
    "Prepared output" => "code.work_output_prepared"
    "Waiting for your answer" => "code.work_awaiting_answer"
    "Asked a clarifying question" => "code.work_asked"
    "Choosing next action" => "code.work_choosing"
    "Finished action" => "code.work_action_done"
    "Web search failed" => "code.work_web_search_failed"
    "Searching web" => "code.work_web_searching"
    "Searched web" => "code.work_web_searched"
    "Could not fetch web page" => "code.work_fetch_failed"
    "Reading web page" => "code.work_fetching"
    "Read web page" => "code.work_fetched"
    "Could not find files" => "code.work_files_failed"
    "Searching files" => "code.work_files_searching"
    "Found files" => "code.work_files_found"
    "Code search failed" => "code.work_search_failed"
    "Searching code" => "code.work_searching"
    "Searched code" => "code.work_searched"
    "Updated files" => "code.work_updated"
    "Starting request" => "code.work_starting"
    "Plan ready" => "code.work_plan_ready"
    "Model usage" => "code.work_usage"
    _ => ""
  }
}

///|
fn render_mooncode_activity_row(
  dispatch : Dispatch[Msg],
  model : Model,
  row : MoonCodeActivityRow,
) -> @rabbita.Html {
  let folded_class = if row.folded { " folded" } else { "" }
  let row_class = "mooncode-activity-row " +
    row.tone +
    " " +
    row.status +
    folded_class
  div(
    class=row_class,
    attrs=@html.Attrs::build()
      .data_set("testid", "mooncode-activity")
      .data_set("item-id", row.item_id)
      .data_set("label", row.label)
      .data_set("status", row.status)
      .data_set("folded", if row.folded { "true" } else { "false" })
      .data_set("command-id", row.command_id)
      .data_set("client-turn-id", row.client_turn_id),
    [
      div(class="mooncode-activity-dot", ""),
      div(class="mooncode-activity-copy", [
        div(class="mooncode-activity-line", [
          strong(
            attrs=@html.Attrs::build().data_set("i18n", "code.work_label"),
            row.label,
          ),
          div(class="mooncode-activity-controls", [
            span(
              attrs=if mooncode_work_status_i18n_key(row.status) == "" {
                @html.Attrs::build()
              } else {
                @html.Attrs::build().data_set(
                  "i18n",
                  mooncode_work_status_i18n_key(row.status),
                )
              },
              row.status,
            ),
            if row.status == "running" {
              button(
                class="mooncode-inline-action stop moon-icon-button",
                attrs=@html.Attrs::build()
                  .aria_label("Stop this MoonCode request")
                  .data_set("i18n-aria-label", "code.stop_request")
                  .data_set("i18n-title", "code.stop_request")
                  .data_set("i18n-data-tooltip", "code.stop_request")
                  .title("Stop this request")
                  .data_set("tooltip", "Stop this request")
                  .data_set("testid", "mooncode-stop"),
                on_click=dispatch(
                  CancelMoonCodeWork(row.session_id, row.command_id),
                ),
                [ui_icon("stop")],
              )
            } else if (row.status == "failed" || row.status == "cancelled") &&
              row.retry_prompt != "" {
              button(
                class="mooncode-inline-action retry",
                attrs=@html.Attrs::build()
                  .aria_label("Retry this MoonCode request")
                  .data_set("i18n-aria-label", "code.retry_request")
                  .data_set("i18n", "code.retry")
                  .data_set("testid", "mooncode-retry"),
                on_click=dispatch(
                  RetryMoonCodeTurn(row.session_id, row.retry_prompt),
                ),
                "Retry",
              )
            } else {
              @html.nothing
            },
          ]),
        ]),
        render_gateway_progress(row.status, row.gateway),
        render_mooncode_activity_body(dispatch, model, row),
      ]),
    ],
  )
}

///|
fn render_mooncode_thinking_card(row : MoonCodeActivityRow) -> @rabbita.Html {
  let text = row.reasoning.trim().to_owned()
  if text == "" {
    return @html.nothing
  }
  let running = row.status == "running" || row.status == "queued"
  let i18n_key = if running {
    "code.thinking_live"
  } else {
    "code.thinking_done"
  }
  let label = if running { "Thinking…" } else { "Thinking process" }
  @html.node(
    "details",
    @html.Attrs::build()
    .class("mooncode-thinking-card")
    .data_set("testid", "mooncode-thinking")
    .data_set("running", if running { "true" } else { "false" })
    .open(running),
    [
      @html.node(
        "summary",
        @html.Attrs::build().class("mooncode-thinking-summary"),
        [
          ui_icon(if running { "running" } else { "info" }),
          span(
            class="mooncode-thinking-label",
            attrs=@html.Attrs::build().data_set("i18n", i18n_key),
            label,
          ),
          span(class="mooncode-thinking-chevron", ""),
        ],
      ),
      div(class="mooncode-thinking-body", text),
    ],
  )
}

///|
fn render_mooncode_activity_body(
  dispatch : Dispatch[Msg],
  model : Model,
  row : MoonCodeActivityRow,
) -> @rabbita.Html {
  // A live row already owns the final disclosure. Keep the same parent
  // and child positions when it folds so WebKit retains the tool nodes,
  // including manual expansion, selected text and terminal evidence.
  let has_work = row.detail != "" ||
    !row.evidence.is_empty() ||
    !json_field_json_array_items(row.graph, "nodes").is_empty()
  div(class="mooncode-activity-body", [
    if row.folded && has_work {
      @html.nothing
    } else {
      mooncode_activity_title(row)
    },
    render_mooncode_thinking_card(row),
    if has_work {
      render_mooncode_activity_disclosure(dispatch, model, row)
    } else {
      @html.nothing
    },
  ])
}

///|
fn mooncode_activity_title(row : MoonCodeActivityRow) -> @rabbita.Html {
  let key = mooncode_work_summary_i18n_key(row.title)
  p(
    class="mooncode-activity-title",
    attrs=if key == "" {
      @html.Attrs::build()
    } else {
      @html.Attrs::build().data_set("i18n", key)
    },
    row.title,
  )
}

///|
fn render_mooncode_activity_disclosure(
  dispatch : Dispatch[Msg],
  model : Model,
  row : MoonCodeActivityRow,
) -> @rabbita.Html {
  let auto_open = !row.folded ||
    row.status == "failed" ||
    row.evidence.any(item => item.state == "failed")
  @html.node(
    "details",
    @html.Attrs::build().class("mooncode-activity-disclosure").open(auto_open),
    [
      if !row.folded {
        @html.node("summary", @html.Attrs::build().hidden(true), [@html.nothing])
      } else {
        @html.node(
          "summary",
          @html.Attrs::build().class("mooncode-activity-summary"),
          [
            span(
              class="mooncode-activity-summary-text",
              attrs=if mooncode_work_summary_i18n_key(row.title) == "" {
                @html.Attrs::build()
              } else {
                @html.Attrs::build().data_set(
                  "i18n",
                  mooncode_work_summary_i18n_key(row.title),
                )
              },
              row.title,
            ),
            span(
              class="mooncode-activity-summary-action when-closed",
              attrs=@html.Attrs::build().data_set("i18n", "code.show_details"),
              "Show details",
            ),
            span(
              class="mooncode-activity-summary-action when-open",
              attrs=@html.Attrs::build().data_set("i18n", "code.hide_details"),
              "Hide details",
            ),
          ],
        )
      },
      render_mooncode_work_content(dispatch, model, row),
    ],
  )
}

///|
fn render_mooncode_evidence_list(
  dispatch : Dispatch[Msg],
  model : Model,
  session_id : String,
  evidence : Array[MoonCodeEvidenceRow],
) -> @rabbita.Html {
  if evidence.length() == 0 {
    return @html.nothing
  }
  let children : Array[@rabbita.Html] = []
  for row in evidence {
    children.push(
      render_mooncode_live_evidence(dispatch, model, session_id, row),
    )
  }
  div(class="mooncode-evidence-list", children)
}

///|
fn render_mooncode_live_evidence(
  dispatch : Dispatch[Msg],
  model : Model,
  session_id : String,
  row : MoonCodeEvidenceRow,
  hide_path~ : Bool = false,
) -> @rabbita.Html {
  let render = fn(entry : MoonCodeEvidenceRow) {
    render_mooncode_evidence(dispatch, model, session_id, entry, hide_path~)
  }
  match model.mooncode_transcript_cache.live_evidence.get(row.item_id) {
    Some((entry, version)) if physical_equal(entry, row) =>
      @html.memo_by(row, render, by=fn(_) {
        if hide_path {
          -version
        } else {
          version
        }
      })
    // Keep the same VDOM type as the live card. A plain node here would
    // replace the entire subtree when the live cache is released. Use a
    // fresh key for interactive handlers and changed historical rows.
    _ => {
      let cache = model.mooncode_transcript_cache
      cache.evidence_serial += 1
      let version = cache.evidence_serial
      @html.memo_by(row, render, by=fn(_) { version })
    }
  }
}

///|
fn mooncode_execution_recovery(row : MoonCodeEvidenceRow) -> String {
  if row.state != "failed" {
    ""
  } else if row.output ==
    "native execution refused: no configured ExecutionSandbox route is available" {
    "code.shell_unavailable"
  } else if row.output.contains(
      "Commands are enabled only for the operator-configured MoonBook",
    ) &&
    row.output.contains("ExecutionSandbox configuration failed closed") {
    "code.shell_other_book"
  } else {
    ""
  }
}

///|
fn mooncode_has_card_detail(row : MoonCodeEvidenceRow) -> Bool {
  row.detail != "" &&
  row.detail != row.title &&
  row.approval is None &&
  !(row.sandbox_receipt is Some(_) &&
  (
    row.detail == "Finished checking the result." ||
    row.detail == "Finished a work step."
  ))
}

///|
fn render_mooncode_evidence(
  dispatch : Dispatch[Msg],
  model : Model,
  _session_id : String,
  row : MoonCodeEvidenceRow,
  hide_path~ : Bool = false,
) -> @rabbita.Html {
  if row.approval is Some(_) {
    return render_mooncode_approval(dispatch, row)
  }
  let has_detail = row.diff != "" ||
    row.command != "" ||
    row.output != "" ||
    (row.detail != "" && row.detail != row.title)
  let summary = @html.node(
    "summary",
    @html.Attrs::build().class("mooncode-evidence-summary"),
    [
      span(class="mooncode-evidence-icon", [
        ui_icon(mooncode_evidence_icon(row)),
      ]),
      span(
        class="mooncode-evidence-kind " + row.kind,
        attrs=@html.Attrs::build().data_set(
          "i18n",
          mooncode_evidence_label_key(row),
        ),
        mooncode_evidence_label(row),
      ),
      span(
        class="mooncode-evidence-title",
        attrs=if !hide_path && row.path != "" {
          @html.Attrs::build().data_set("i18n-scope", "technical")
        } else if mooncode_work_summary_i18n_key(row.title) != "" {
          @html.Attrs::build().data_set(
            "i18n",
            mooncode_work_summary_i18n_key(row.title),
          )
        } else {
          @html.Attrs::build()
        },
        if hide_path || row.path == "" {
          row.title
        } else {
          row.path
        },
      ),
      span(
        class="mooncode-evidence-state " + row.state,
        attrs=@html.Attrs::build().data_set(
          "i18n",
          mooncode_evidence_state_key(row.state),
        ),
        row.state,
      ),
    ],
  )
  let children : Array[@rabbita.Html] = [summary]
  let recovery = mooncode_execution_recovery(row)
  if recovery == "code.shell_unavailable" {
    children.push(
      p(
        class="mooncode-evidence-detail",
        attrs=@html.Attrs::build().data_set("i18n", "code.shell_unavailable"),
        "Shell commands need a configured MoonFort executor. File tools are still available.",
      ),
    )
  } else if recovery == "code.shell_other_book" {
    children.push(
      p(
        class="mooncode-evidence-detail",
        attrs=@html.Attrs::build().data_set("i18n", "code.shell_other_book"),
        "MoonFort is configured for another MoonBook. File tools are still available here.",
      ),
    )
  } else if mooncode_has_card_detail(row) {
    children.push(
      p(class="mooncode-evidence-detail mooncode-tool-context", row.detail),
    )
  }
  if row.diff != "" {
    children.push(
      render_mooncode_diff(dispatch, model, row.item_id + ":diff", row),
    )
  }
  if row.command != "" {
    children.push(
      render_mooncode_evidence_text(
        dispatch,
        model,
        row.item_id + ":command",
        "Command",
        row.command,
      ),
    )
  }
  if row.output != "" {
    children.push(
      render_mooncode_evidence_text(
        dispatch,
        model,
        row.item_id + ":output",
        if row.exit_code >= 0 {
          "Output · exit \{row.exit_code}"
        } else {
          "Output"
        },
        row.output + (if row.truncated { "\n[output truncated]" } else { "" }),
        exit_code=row.exit_code,
      ),
    )
  }
  if row.sandbox_receipt_invalid {
    children.push(
      div(
        class="mooncode-sandbox-receipt invalid",
        attrs=@html.Attrs::build()
          .role("alert")
          .data_set("testid", "sandbox-receipt-invalid"),
        [
          strong("Sandbox receipt could not be verified"),
          p(
            "Promotion is unavailable because the receipt contained missing, unsafe, or unsupported evidence.",
          ),
        ],
      ),
    )
  } else {
    match row.sandbox_receipt {
      Some(receipt) =>
        children.push(render_mooncode_sandbox_receipt(dispatch, model, receipt))
      None => ()
    }
  }
  @html.node(
    "details",
    @html.Attrs::build()
    .class(
      "mooncode-evidence mooncode-tool-card " +
      row.kind +
      (if has_detail { "" } else { " summary-only" }),
    )
    .data_set("testid", "mooncode-evidence")
    .data_set("kind", row.kind)
    .data_set("state", row.state)
    .open(
      has_detail &&
      (match row.state {
        "running"
        | "queued"
        | "pending"
        | "failed"
        | "cancelled"
        | "rejected"
        | "reverted"
        | "stale" => true
        _ => false
      }),
    ),
    children,
  )
}

///|
fn mooncode_evidence_state_key(state : String) -> String {
  match state {
    "measured"
    | "recorded"
    | "passed"
    | "applied"
    | "reverted"
    | "accepted"
    | "approved"
    | "rejected"
    | "pending"
    | "stale" => "code.evidence_state_" + state
    _ => mooncode_work_status_i18n_key(state)
  }
}

///|
fn mooncode_evidence_icon(row : MoonCodeEvidenceRow) -> String {
  match row.kind {
    "search" => "search"
    "web" => "browser"
    "read" => "files"
    "edit" => "edit"
    "command" => "terminal"
    "test" => "check"
    "skill" => "book"
    "usage" => "info"
    _ => "code"
  }
}

///|
fn mooncode_evidence_label(row : MoonCodeEvidenceRow) -> String {
  match row.kind {
    "search" => "Search"
    "web" => "Web"
    "read" => "Read"
    "command" => "Command"
    "edit" => "Edit"
    "test" => "Test"
    "artifact" => "Output"
    "approval" => "Approval"
    "usage" => "Usage"
    "skill" => "Skill"
    _ => "Tool"
  }
}

///|
fn mooncode_evidence_label_key(row : MoonCodeEvidenceRow) -> String {
  match row.kind {
    "search" => "code.evidence_search"
    "web" => "code.evidence_web"
    "read" => "code.evidence_read"
    "command" => "code.evidence_command"
    "edit" => "code.evidence_edit"
    "test" => "code.evidence_test"
    "artifact" => "code.evidence_output"
    "approval" => "code.evidence_approval"
    "usage" => "code.evidence_usage"
    "skill" => "code.evidence_skill"
    _ => "code.evidence_tool"
  }
}

///|
fn render_mooncode_approval(
  dispatch : Dispatch[Msg],
  row : MoonCodeEvidenceRow,
) -> @rabbita.Html {
  guard row.approval is Some(approval) else { return @html.nothing }
  let pending = approval is Pending(..)
  let (state_name, approval_id, command_id, tool_call_id, arguments) = match
    approval {
    Pending(approval_id~, target_command_id~, tool_call_id~, arguments~, ..) =>
      ("pending", approval_id, target_command_id, tool_call_id, arguments)
    Approved(approval_id~, target_command_id~, tool_call_id~, arguments~, ..) =>
      ("approved", approval_id, target_command_id, tool_call_id, arguments)
    Rejected(approval_id~, target_command_id~, tool_call_id~, arguments~, ..) =>
      ("rejected", approval_id, target_command_id, tool_call_id, arguments)
  }
  div(
    class="mooncode-approval mooncode-tool-card " + state_name,
    attrs=@html.Attrs::build()
      .data_set("testid", "mooncode-approval")
      .data_set("approval-id", approval_id)
      .data_set("state", state_name),
    [
      div(class="mooncode-approval-copy", [
        strong(
          attrs=@html.Attrs::build().data_set(
            "i18n",
            if pending {
              "code.approval_needed"
            } else if state_name == "approved" {
              "code.approval_recorded"
            } else {
              "code.denial_recorded"
            },
          ),
          if pending {
            "Approval needed before this operation can run"
          } else if state_name == "approved" {
            "Approval recorded"
          } else {
            "Denial recorded"
          },
        ),
        p(row.detail),
        if arguments == "" {
          @html.nothing
        } else {
          @html.node(
            "details",
            @html.Attrs::build().class("mooncode-approval-detail"),
            [
              @html.node("summary", @html.Attrs::build(), [
                span(
                  attrs=@html.Attrs::build().data_set(
                    "i18n", "common.technical_details",
                  ),
                  "Technical details",
                ),
              ]),
              p("Command \{command_id}"),
              p("Tool call \{tool_call_id}"),
              if pending {
                @html.nothing
              } else {
                p("Receipt \{approval_id}")
              },
              pre(arguments),
            ],
          )
        },
      ]),
      if pending {
        div(class="mooncode-approval-actions", [
          button(
            class="mooncode-inline-action reject",
            attrs=@html.Attrs::build()
              .aria_label("Reject this MoonCode tool call")
              .data_set("i18n-aria-label", "code.reject_tool_aria")
              .data_set("i18n", "code.reject_tool")
              .data_set("testid", "mooncode-reject-tool"),
            on_click=dispatch(DecideMoonCodeTool(approval, RejectMoonCodeTool)),
            "Reject",
          ),
          button(
            class="mooncode-inline-action approve",
            attrs=@html.Attrs::build()
              .aria_label("Approve this MoonCode tool call")
              .data_set("i18n-aria-label", "code.approve_tool_aria")
              .data_set("i18n", "code.approve_tool")
              .data_set("testid", "mooncode-approve-tool"),
            on_click=dispatch(DecideMoonCodeTool(approval, ApproveMoonCodeTool)),
            "Approve",
          ),
        ])
      } else {
        span(
          class="mooncode-approval-state " + state_name,
          attrs=@html.Attrs::build().data_set(
            "i18n",
            mooncode_evidence_state_key(state_name),
          ),
          state_name,
        )
      },
    ],
  )
}

///|
fn render_mooncode_evidence_text(
  dispatch : Dispatch[Msg],
  model : Model,
  item_id : String,
  label : String,
  content : String,
  exit_code~ : Int32 = -1,
) -> @rabbita.Html {
  let command = label == "Command"
  let kind = if command { "command" } else { "output" }
  let title = if command {
    "code.evidence_command"
  } else if exit_code >= 0 {
    "code.evidence_exit"
  } else {
    "code.evidence_output"
  }
  let title_attrs = @html.Attrs::build().data_set("i18n", title)
  let copied = model.mooncode_copied_item_id == item_id
  // The terminal reads the section's stable semantic class and exit code.
  // Keep the toolbar and content in one renderer-owned subtree.
  div(
    class="mooncode-evidence-text mooncode-tool-section " + kind,
    attrs=if exit_code < 0 {
      @html.Attrs::build()
    } else {
      @html.Attrs::build().data_set("exit-code", exit_code.to_string())
    },
    [
      div(class="mooncode-evidence-toolbar", [
        span(
          attrs=if exit_code < 0 {
            title_attrs
          } else {
            title_attrs.data_set(
              "i18n-params",
              ({ "code": exit_code } : Json).stringify(),
            )
          },
          label,
        ),
        button(
          class="mooncode-copy-button",
          attrs=@html.Attrs::build()
            .data_set(
              "i18n",
              if copied {
                "code.copied_answer"
              } else {
                "code.copy_answer"
              },
            )
            .data_set(
              "i18n-aria-label",
              if copied {
                "code.copied_answer"
              } else {
                "code.copy_answer"
              },
            )
            .aria_label(
              if copied {
                "Copied \{label.to_lower()}"
              } else {
                "Copy \{label.to_lower()}"
              },
            ),
          on_click=dispatch(CopyMoonCodeText(item_id, content)),
          if copied {
            "Copied"
          } else {
            "Copy"
          },
        ),
      ]),
      pre(content),
    ],
  )
}

///|
fn render_mooncode_diff(
  dispatch : Dispatch[Msg],
  model : Model,
  item_id : String,
  row : MoonCodeEvidenceRow,
) -> @rabbita.Html {
  let diff = row.diff
  let lines : Array[@rabbita.Html] = []
  for raw in diff.split("\n") {
    let line = raw.to_owned()
    let kind = if line.has_prefix("+++") ||
      line.has_prefix("---") ||
      line.has_prefix("@@") {
      "meta"
    } else if line.has_prefix("+") {
      "add"
    } else if line.has_prefix("-") {
      "delete"
    } else {
      "context"
    }
    lines.push(div(class="mooncode-diff-line " + kind, line))
  }
  div(class="mooncode-diff-shell", [
    div(class="mooncode-evidence-toolbar", [
      span(
        attrs=@html.Attrs::build().data_set("i18n", "code.pane_review"),
        "Changes",
      ),
      if source_patch_available(row) {
        button(
          class="mooncode-copy-button",
          attrs=@html.Attrs::build()
            .data_set("testid", "source-preview-proposal")
            .data_set("action", "preview-source-patch"),
          on_click=dispatch(SourcePane(PreviewSourcePatch(row.path, diff))),
          interface_label("code.patch_preview", "Preview patch"),
        )
      } else {
        @html.nothing
      },
      button(
        class="mooncode-copy-button",
        attrs=@html.Attrs::build()
          .data_set(
            "i18n",
            if model.mooncode_copied_item_id == item_id {
              "code.copied_answer"
            } else {
              "code.copy_answer"
            },
          )
          .data_set(
            "i18n-aria-label",
            if model.mooncode_copied_item_id == item_id {
              "code.copied_answer"
            } else {
              "code.copy_answer"
            },
          )
          .aria_label(
            if model.mooncode_copied_item_id == item_id {
              "Copied changes"
            } else {
              "Copy changes"
            },
          ),
        on_click=dispatch(CopyMoonCodeText(item_id, diff)),
        if model.mooncode_copied_item_id == item_id {
          "Copied"
        } else {
          "Copy"
        },
      ),
    ]),
    div(
      class="mooncode-diff",
      attrs=@html.Attrs::build()
        .data_set("testid", "mooncode-diff")
        .aria_label("File changes"),
      lines,
    ),
  ])
}
