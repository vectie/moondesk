///|
async test "one suite index keeps books, shares, unassigned history and reads distinct" {
  @moonlib/fsx.with_temporary_directory("moondesk-run-scope-", root => {
    let a = @pathx.join(root, "books/a")
    let b = @pathx.join(root, "books/b")
    @fs.mkdir(a, recursive=true)
    @fs.mkdir(b, recursive=true)
    let jobs = moonclaw_jobs_root(a)
    let metadata : Array[Json] = [
      { "source_workspace": a, "title": "Weekly report" },
      { "source_workspace": b },
      { "source_workspace": root },
      { "source_workspace": a, "shared_book_ids": ["book-b"] },
      { "source_workspace": a, "book_id": "book-b" },
      { "run_id": "wrong", "source_workspace": a },
      { "book_id": "book-a" },
      {},
    ]
    for i, record in metadata {
      let dir = @pathx.join(jobs, "run-" + i.to_string())
      @fs.mkdir(dir, recursive=true)
      if i < 7 {
        @fsx.write_to_file(@pathx.join(dir, "run.json"), record.stringify())
      }
      @fsx.write_to_file(
        @pathx.join(dir, "result.json"),
        "{\"status\":\"failed\"}",
      )
    }
    let all = suite_runs(root, None)
    assert_eq(all.length(), 8)
    assert_eq(all.filter(r => r.workspace_id == "").length(), 4)
    assert_eq(count_run_workspaces(root), 8)
    let aa = suite_runs(root, Some("book-a"))
    let bb = suite_runs(root, Some("book-b"))
    assert_eq(aa.map(r => r.run_id), ["run-6", "run-3", "run-0"])
    assert_eq(bb.map(r => r.run_id), ["run-3", "run-1"])
    assert_eq(bb[0].workspace_id, "book-a")
    assert_eq(project_run(aa[2]).summary, "Weekly report")
    assert_eq(suite_runs(root, Some("book-b"), limit=1)[0].run_id, "run-3")
    let path = moonclaw_run_relative_path("run-0", "result.json")
    assert_true(resolve_workspace_existing_path(a, path) is Some(_))
    assert_true(resolve_workspace_existing_path(b, path) is None)
    assert_true(
      resolve_workspace_existing_path(
        b,
        moonclaw_run_relative_path("run-3", "result.json"),
      )
      is Some(_),
    )
    assert_true(
      resolve_workspace_existing_path(
        a,
        moonclaw_run_relative_path("run-2", "result.json"),
      )
      is None,
    )
    assert_true(
      resolve_workspace_existing_path(
        root,
        moonclaw_run_relative_path("run-2", "result.json"),
      )
      is Some(_),
    )
    let progress = moonclaw_progress_summary(root, Some("book-b"))
    assert_eq(json_int(progress, "run_count", default=0), 2)
    assert_eq(json_int(progress, "ready_count", default=1), 0)
    assert_eq(
      collect_moonclaw_event_records(root, Some("book-a"), 20).length(),
      3,
    )
  })
}
