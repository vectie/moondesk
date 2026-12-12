///|
/// The owner changes cadence and dispatches. This journal contains just the
/// task it came from, the observed outcomes and references to retained bytes.
let work_schedule_mutex : @async.Mutex = Mutex()

///|
fn work_schedule_path(root : String) -> String {
  moonsuite_product_artifact_for_workspace_root(
    root, "moondesk", "automations/task-results.json",
  )
}

///|
fn work_schedule_matches(binding : Json, schedule : Json) -> Bool {
  let book = mooncode_output_text(schedule, "book_id")
  let session = mooncode_output_text(binding, "sessionId")
  book != "" &&
  mooncode_output_text(binding, "workspaceId") == book &&
  mooncode_output_text(binding, "conversationId") != "" &&
  (session == "" || session == mooncode_output_text(schedule, "session_id"))
}

///|
fn work_schedule_receipt(
  schedule : Json,
  binding : Json,
  command : String,
  status : String,
  finished : String,
) -> Json {
  let outputs = json_string_array_items(binding, "outputPaths")
  let id = mooncode_output_text(schedule, "id")
  let title = mooncode_output_text(binding, "title")
  {
    "contract": "moondesk.document_automation_result.v1",
    "kind": "background_result",
    "id": "scheduled-" + id + "-" + command + "-" + finished,
    "goal_id": id,
    "run_id": command,
    "workspace_id": mooncode_output_text(schedule, "book_id"),
    "conversation_id": mooncode_output_text(binding, "conversationId"),
    "conversation_kind": mooncode_output_text(binding, "kind"),
    "code_session_id": mooncode_output_text(schedule, "session_id"),
    "title": title,
    "decision": status,
    "summary": title,
    "document_path": outputs.get(0).unwrap_or(""),
    "path": if status == "done" {
      outputs.get(0).unwrap_or("")
    } else {
      ""
    },
    "output_paths": if status == "done" {
      outputs
    } else {
      []
    },
    "source_paths": json_string_array_items(binding, "sourcePaths"),
    "warning": status == "failed",
    "created_at": finished,
  }
}

///|
/// When MoonDesk was closed for several runs, the executor can still report
/// earlier terminal commands. The reservation time is in the command ID.
/// Never infer historical bytes from the present file.
fn prior_schedule_receipts(
  schedule : Json,
  binding : Json,
  claims : Json,
) -> Array[Json] {
  let session = mooncode_output_text(schedule, "session_id")
  let root = mooncode_output_text(schedule, "book_root")
  let prefix = "code-schedule-" + mooncode_output_text(schedule, "id") + "-"
  guard mooncode_output_text(claims, "session_id") == session &&
    mooncode_output_text(claims, "book_root") == root &&
    mooncode_output_text(claims, "owner") == "moonclaw" else {
    return []
  }
  let records : Array[Json] = []
  for item in json_array_items(claims, "delivered_commands") {
    let command = mooncode_output_text(item, "command_id")
    if !command.has_prefix(prefix) ||
      command == mooncode_output_text(schedule, "last_command_id") {
      continue
    }
    let status = match
      mooncode_output_text(mooncode_output_field(item, "receipt"), "status") {
      "runtime-failed" | "runtime-rejected" => "failed"
      "runtime-cancelled" => "cancelled"
      "runtime-completed"
      | "runtime-succeeded"
      | "runtime-finished"
      | "runtime-delivered" => "done"
      _ => continue
    }
    let due = command[prefix.length():].to_owned()
    if (@string.parse_int64(due) catch { _ => 0L }) <= 0L {
      continue
    }
    let record = work_schedule_receipt(schedule, binding, command, status, due)
    records.push(
      mooncode_session_with_field(
        record,
        "time_kind",
        Json::string("scheduled"),
      ),
    )
  }
  records
}

///|
async fn retain_schedule_files(
  root : String,
  schedule : Json,
  receipt : Json,
) -> Json {
  let paths = json_string_array_items(receipt, "output_paths")
  if paths.is_empty() {
    return receipt
  }
  guard find_workspace(root, mooncode_output_text(schedule, "book_id"))
    is Some(book) &&
    (@fs.realpath(book.root_path) catch { _ => "" }) ==
    mooncode_output_text(schedule, "book_root") else {
    return receipt
  }
  let finished = supervisor_bridge_json_int64(schedule, "last_finished_at", 0L)
  let versions : Array[Json] = []
  work_version_mutex.acquire()
  defer work_version_mutex.release()
  for path in paths {
    guard work_text(book.root_path, path) is Some(text) else { continue }
    let stat = @moonlib/fsx.stat(@pathx.join(book.root_path, path)) catch {
      _ => continue
    }
    if stat.mtime() > finished {
      continue
    }
    let record = work_record(book.root_path, path, text, {
      "task_id": mooncode_output_text(receipt, "conversation_id"),
      "run_id": mooncode_output_text(receipt, "run_id"),
    }) catch {
      _ => continue
    }
    versions.push({ "path": path, "id": mooncode_output_text(record, "id") })
  }
  mooncode_session_with_field(receipt, "versions", Json::array(versions))
}

///|
async fn bind_work_schedules(
  root : String,
  response : Json,
  request : Json,
) -> Json {
  let action = mooncode_output_text(request, "action")
  let target = mooncode_output_text(request, "id")
  let binding = mooncode_output_field(request, "task_binding")
  let path = work_schedule_path(root)
  work_schedule_mutex.acquire()
  defer work_schedule_mutex.release()
  let existing = read_json_array_file(path)
  let mut next = existing
  let schedules : Array[Json] = []
  for schedule in json_array_items(response, "schedules") {
    let id = mooncode_output_text(schedule, "id")
    let session = mooncode_output_text(schedule, "session_id")
    let old = json_record_by_id(next, id).unwrap_or(Json::null())
    let previous = mooncode_output_field(old, "binding")
    let active = work_schedule_matches(previous, schedule) &&
      !json_bool(old, "removed", default=false)
    let requested = id == target &&
      ["create", "update", "bind"].contains(action) &&
      work_schedule_matches(binding, schedule)
    let link = if requested &&
      (
        action == "create" ||
        !active ||
        mooncode_output_text(previous, "conversationId") ==
        mooncode_output_text(binding, "conversationId") ||
        (
          mooncode_output_text(previous, "conversationId").has_prefix("draft-") &&
          mooncode_output_text(previous, "conversationId") ==
          mooncode_output_text(binding, "previousDraft")
        )
      ) {
      mooncode_session_with_field(binding, "sessionId", Json::string(session))
    } else if active && !(id == target && action == "create") {
      previous
    } else {
      schedules.push(schedule)
      continue
    }
    let history = if active && !(id == target && action == "create") {
      json_array_items(old, "receipts").copy()
    } else {
      []
    }
    let command = mooncode_output_text(schedule, "last_command_id")
    let status = mooncode_output_text(schedule, "last_status")
    let finished = supervisor_bridge_json_int64(
      schedule, "last_finished_at", 0L,
    )
    if command != "" &&
      finished > 0L &&
      ["done", "failed", "cancelled"].contains(status) &&
      !history.any(item => mooncode_output_text(item, "run_id") == command) {
      let receipt = work_schedule_receipt(
        schedule,
        link,
        command,
        status,
        finished.to_string(),
      )
      history.push(retain_schedule_files(root, schedule, receipt))
      let book_root = mooncode_output_text(schedule, "book_root")
      if book_root != "" && session != "" {
        let claims = @async.with_timeout(1200, () => {
          moonclaw_get_json(
            moonclaw_model_route_daemon_candidate(root),
            @mooncode.moonclaw_native_runtime_claim_endpoint(session, book_root),
          )
        }) catch {
          _ => Err("unavailable")
        }
        if claims is Ok(payload) {
          for prior in prior_schedule_receipts(schedule, link, payload) {
            if !history.any(entry => {
                mooncode_output_text(entry, "run_id") ==
                mooncode_output_text(prior, "run_id")
              }) {
              history.push(prior)
            }
          }
        }
      }
    }
    let item : Json = { "id": id, "binding": link, "receipts": history }
    if item != old {
      next = upsert_record_by_id(next, item)
    }
    let linked = mooncode_session_with_field(schedule, "task_binding", link)
    schedules.push(
      mooncode_session_with_field(linked, "task_receipts", Json::array(history)),
    )
  }
  if action == "delete" && json_record_by_id(next, target) is Some(removed) {
    next = upsert_record_by_id(
      next,
      mooncode_session_with_field(removed, "removed", Json::boolean(true)),
    )
  }
  if next != existing {
    write_private_records(path, next) catch {
      _ =>
        return mooncode_session_with_field(
          response,
          "binding_error",
          Json::boolean(true),
        )
    }
  }
  mooncode_session_with_field(response, "schedules", Json::array(schedules))
}

///|
async fn saved_schedule_receipts(
  root : String,
  workspace : String,
  task : String,
) -> Array[Json] {
  let results : Array[Json] = []
  for row in read_json_array_file(work_schedule_path(root)) {
    for receipt in json_array_items(row, "receipts") {
      if mooncode_output_text(receipt, "workspace_id") == workspace &&
        (task == "" || mooncode_output_text(receipt, "conversation_id") == task) {
        results.push(receipt)
      }
    }
  }
  results
}
