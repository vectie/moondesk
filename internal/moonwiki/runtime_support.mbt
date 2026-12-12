///|
fn upsert_record_by_id(records : Array[Json], record : Json) -> Array[Json] {
  let id = json_string(record, "id", default="")
  let next : Array[Json] = []
  let mut replaced = false
  for item in records {
    if json_string(item, "id", default="") == id {
      next.push(record)
      replaced = true
    } else {
      next.push(item)
    }
  }
  if !replaced {
    next.push(record)
  }
  next
}

///|
fn trim_for_record(text : String) -> String {
  let text = text.trim().to_owned()
  if text.length() > 4000 {
    text[:4000].to_owned()
  } else {
    text
  }
}

///|
fn trimmed_text(value : String, fallback~ : String) -> String {
  let trimmed = value.trim().to_owned()
  if trimmed == "" {
    fallback
  } else {
    trimmed
  }
}

///|
async fn read_watcher_records(root : String, limit : Int32) -> Array[Json] {
  let records : Array[Json] = []
  let watcher_root = @pathx.join(moontown_product_root(root), "watchers")
  for name in read_directory_names(watcher_root, include_hidden=false) {
    if !name.has_suffix(".jsonl") {
      continue
    }
    let text = @fs.read_file(@pathx.join(watcher_root, name)).text() catch {
      _ => continue
    }
    for line in text.split("\n") {
      let line = line.to_owned().trim().to_owned()
      if line == "" {
        continue
      }
      let record = Some(@json.parse(line)) catch { _ => None }
      match record {
        Some(record) => if records.length() < limit { records.push(record) }
        None => ()
      }
    }
  }
  records
}

///|
fn count_watcher_decision(records : Array[Json], decision : String) -> Int32 {
  let mut count = 0
  for record in records {
    if json_string(record, "decision", default="") == decision {
      count += 1
    }
  }
  count
}

///|
fn count_due_goals(goals : Array[Json], daemon_tick : Int32) -> Int32 {
  let mut count = 0
  for goal in goals {
    if json_bool(goal, "enabled", default=true) &&
      daemon_tick >= json_int(goal, "next_due_tick", default=0) {
      count += 1
    }
  }
  count
}

///|
fn next_due_tick(goals : Array[Json]) -> Int32 {
  let mut found = false
  let mut next = 0
  for goal in goals {
    if !json_bool(goal, "enabled", default=true) {
      continue
    }
    let due = json_int(goal, "next_due_tick", default=0)
    if !found || due < next {
      found = true
      next = due
    }
  }
  if found {
    next
  } else {
    0
  }
}

///|
async fn count_matching_files(root : String, suffix : String) -> Int32 {
  let mut count = 0
  for name in read_directory_names(root, include_hidden=false) {
    if name.has_suffix(suffix) {
      count += 1
    }
  }
  count
}

///|
async fn latest_matching_name(root : String, suffix : String) -> String {
  let names = read_directory_names(root, include_hidden=false)
  let mut index = names.length()
  while index > 0 {
    index -= 1
    let name = names[index]
    if name.has_suffix(suffix) {
      return name
    }
  }
  ""
}

///|
async fn count_run_workspaces(workspace_root : String) -> Int32 {
  suite_runs(workspace_root, None).length()
}

///|
async fn latest_run_info(runs : Array[RunRef]) -> Json {
  guard runs.get(0) is Some(latest) else { return Json::object({}) }
  let run = project_run(latest)
  {
    "workspace_id": run.book_id,
    "run_id": run.run_id,
    "status": run.status,
    "artifact_count": run.artifacts.length(),
  }
}

///|
async fn moonclaw_progress_summary(
  workspace_root : String,
  requested_workspace : String?,
) -> Json {
  let runs = suite_runs(workspace_root, requested_workspace)
  let mut ready_count = 0
  let mut artifact_count = 0
  let mut latest_status = ""
  for index, entry in runs {
    let run = project_run(entry)
    if [
        "ready", "complete", "completed", "accepted", "done", "succeeded", "success",
      ].contains(run.status.to_lower()) {
      ready_count += 1
    }
    artifact_count += run.artifacts.length()
    if index == 0 {
      latest_status = run.status
    }
  }
  {
    "run_count": runs.length(),
    "ready_count": ready_count,
    "artifact_count": artifact_count,
    "latest_run": if runs.is_empty() {
      ""
    } else {
      runs[0].run_id
    },
    "latest_status": latest_status,
  }
}
