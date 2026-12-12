///|
/// Jobs are stored once per suite. The requested book is a filter, never
/// evidence of ownership. Resolve against registered paths before projecting.
priv struct RunBooks {
  by_path : Map[String, String]
  by_id : Map[String, String]
}

///|
async fn run_books(root : String) -> RunBooks {
  let context = workspace_context(root)
  let books : RunBooks = { by_path: {}, by_id: {}, }
  if !is_directory(context.books_root) {
    let id = @desk.stable_id("root", context.suite_root)
    books.by_path[context.suite_root] = id
    books.by_id[id] = context.suite_root
    return books
  }
  for name in read_directory_names(context.books_root, include_hidden=false) {
    let path = @pathx.join(context.books_root, name)
    let id = @desk.stable_id("book", name)
    // A stable-id collision cannot establish a unique owner.
    books.by_id[id] = if books.by_id.contains(id) { "" } else { path }
    books.by_path[path] = id
  }
  books
}

///|
fn RunBooks::owner(self : RunBooks, record : Json) -> String {
  let source = json_string(record, "source_workspace", default="")
  let explicit = json_string(
    record,
    "book_id",
    default=json_string(record, "workspace_id", default=""),
  )
  let path_id = self.by_path.get(@pathx.normalize(source)).unwrap_or("")
  if path_id != "" && explicit != "" && path_id != explicit {
    return ""
  }
  let id = if path_id != "" { path_id } else { explicit }
  if self.by_id.get(id).unwrap_or("") == "" ||
    (
      source != "" &&
      path_id == "" &&
      @pathx.dirname(source).has_suffix("/books")
    ) {
    ""
  } else {
    id
  }
}

///|
fn RunRef::visible_in(self : RunRef, book : String?) -> Bool {
  match book {
    None => true
    Some(id) =>
      id != "" && (self.workspace_id == id || self.shared.contains(id))
  }
}

///|
async fn run_ref(books : RunBooks, jobs : String, id : String) -> RunRef? {
  guard id.has_prefix("run-") && !id.contains("/") && !id.contains("\\") else {
    return None
  }
  let dir = @pathx.join(jobs, id)
  guard (@fs.kind(dir, follow_symlink=false) catch { _ => return None })
    is Directory else {
    return None
  }
  let metadata = read_json_file_or_object(@pathx.join(dir, "run.json"))
  let record = if json_string(metadata, "run_id", default=id) == id {
    metadata
  } else {
    Json::object({})
  }
  let owner = books.owner(record)
  let shared = if owner == "" {
    []
  } else {
    json_string_array_items(record, "shared_book_ids").filter(book => {
      books.by_id.get(book).unwrap_or("") != ""
    })
  }
  Some({ workspace_id: owner, run_id: id, run_root: dir, shared, record, })
}

///|
async fn suite_runs(
  root : String,
  book : String?,
  limit~ : Int32 = 0,
) -> Array[RunRef] {
  let jobs = moonclaw_jobs_root(root)
  let books = run_books(root)
  let runs : Array[RunRef] = []
  let names = read_directory_names(jobs, include_hidden=false)
  let mut index = names.length()
  while index > 0 {
    index -= 1
    guard run_ref(books, jobs, names[index]) is Some(run) else { continue }
    if run.visible_in(book) {
      runs.push(run)
      if limit > 0 && runs.length() >= limit {
        break
      }
    }
  }
  runs
}

///|
async fn book_job_path_visible(book_root : String, relative : String) -> Bool {
  let context = workspace_context(book_root)
  if context.requested_root == context.suite_root {
    return true
  }
  if relative == moonclaw_jobs_relative_root() {
    return false
  }
  let path = workspace_authority_relative(relative)
  let id = path.split("/").next().unwrap_or("").to_owned()
  let books = run_books(book_root)
  guard books.by_path.get(context.requested_root) is Some(book) else {
    return false
  }
  guard run_ref(books, moonclaw_jobs_root(book_root), id) is Some(run) else {
    return false
  }
  run.visible_in(Some(book))
}

///|
fn run_field(record : Json, key : String) -> String? {
  let value = json_string(record, key, default="").trim().to_owned()
  if value == "" {
    None
  } else {
    Some(value)
  }
}

///|
async fn project_run(run : RunRef) -> @desk.DeskRunProjection {
  let result = read_json_file_or_object(
    @pathx.join(run.run_root, "result.json"),
  )
  let artifacts = run_artifacts(run.run_id, run.run_root)
  let status = if json_bool(result, "requires_review", default=false) {
    "review"
  } else {
    run_field(result, "status").unwrap_or(
      run_field(result, "result_decision").unwrap_or(
        run_field(run.record, "status").unwrap_or("unknown"),
      ),
    )
  }
  let title = run_field(run.record, "title").unwrap_or(
    run_field(result, "title").unwrap_or(
      run_field(result, "summary").unwrap_or(
        run_field(run.record, "job_id").unwrap_or(run.run_id),
      ),
    ),
  )
  @desk.run_projection(
    run_id=run.run_id,
    book_id=run.workspace_id,
    status~,
    phase=run_field(result, "phase").unwrap_or(""),
    summary=title,
    artifacts~,
    goal_id=run_field(run.record, "goal_id"),
    started_at=run_field(run.record, "started_at"),
    updated_at=match run_field(result, "finished_at") {
      None => run_field(run.record, "updated_at")
      time => time
    },
  )
}
