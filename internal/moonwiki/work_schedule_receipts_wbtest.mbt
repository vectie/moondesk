///|
async test "schedule bindings survive clients, failed command replay, recovery and deletion" {
  @moonlib/fsx.with_temporary_directory("work-schedule-", root => {
    let book = @pathx.join(root, "books/weekly")
    @fs.mkdir(book, recursive=true)
    assert_true(@fsx.write_confined_text(book, "wiki/report.md", "original\n"))
    let actual = @fs.realpath(book)
    let binding : Json = {
      "workspaceId": "book-weekly",
      "conversationId": "weekly-chat",
      "title": "Report",
      "outputPaths": ["wiki/report.md"],
      "sourcePaths": ["input.csv"],
    }
    let request : Json = {
      "id": "weekly",
      "action": "create",
      "task_binding": binding,
    }
    let owner = (run : Int32, status : String) => {
      let schedule : Json = {
        "id": "weekly",
        "book_id": "book-weekly",
        "book_root": actual,
        "session_id": "code-schedule-weekly",
        "last_status": status,
        "last_command_id": "code-schedule-weekly-" + run.to_string(),
        "last_finished_at": (2100000000 + run).to_string(),
      }
      ({ "schedules": [schedule] } : Json)
    }
    ignore(bind_work_schedules(root, owner(0, "done"), request))
    for i in 1..<9 {
      ignore(bind_work_schedules(root, owner(i, "failed"), Json::null()))
    }
    let replay = bind_work_schedules(root, owner(8, "failed"), Json::null())
    let linked = json_array_items(replay, "schedules")[0]
    assert_eq(
      mooncode_output_text(
        mooncode_output_field(linked, "task_binding"),
        "conversationId",
      ),
      "weekly-chat",
    )
    let receipts = saved_schedule_receipts(root, "book-weekly", "weekly-chat")
    assert_eq(receipts.length(), 9)
    assert_eq(json_array_items(receipts[0], "versions").length(), 1)
    assert_eq(json_array_items(receipts[8], "output_paths").length(), 0)
    assert_true(
      saved_schedule_receipts(root, "book-weekly", "other").is_empty(),
    )
    assert_true(saved_schedule_receipts(root, "book-unrelated", "").is_empty())
    ignore(bind_work_schedules(root, owner(9, "accepted"), Json::null()))
    assert_eq(saved_schedule_receipts(root, "book-weekly", "").length(), 9)
    assert_true(@fsx.write_confined_text(book, "wiki/report.md", "recovered\n"))
    ignore(bind_work_schedules(root, owner(9, "done"), Json::null()))
    ignore(
      bind_work_schedules(root, { "schedules": [] }, {
        "id": "weekly",
        "action": "delete",
      }),
    )
    assert_eq(saved_schedule_receipts(root, "book-weekly", "").length(), 10)
    let next = bind_work_schedules(root, owner(10, "done"), Json::null())
    assert_true(
      mooncode_output_field(
        json_array_items(next, "schedules")[0],
        "task_binding",
      )
      is Null,
    )
    let version = mooncode_output_text(
      json_array_items(receipts[0], "versions")[0],
      "id",
    )
    guard work_version_read(book, "wiki/report.md", version) is Some(old) else {
      fail("missing previous output")
    }
    assert_eq(mooncode_output_text(old, "content"), "original\n")
  })
}

///|
test "backfill only exact terminal commands in the schedule's session and book" {
  let schedule : Json = {
    "id": "daily",
    "session_id": "S",
    "book_root": "/book",
    "last_command_id": "code-schedule-daily-3",
  }
  let claims : Json = {
    "session_id": "S",
    "book_root": "/book",
    "owner": "moonclaw",
    "delivered_commands": [
      {
        "command_id": "code-schedule-daily-1",
        "receipt": { "status": "runtime-completed" },
      },
      {
        "command_id": "code-schedule-daily-2",
        "receipt": { "status": "runtime-failed" },
      },
      {
        "command_id": "code-schedule-daily-3",
        "receipt": { "status": "runtime-failed" },
      },
      {
        "command_id": "code-schedule-other-4",
        "receipt": { "status": "runtime-failed" },
      },
      {
        "command_id": "code-schedule-daily-5",
        "receipt": { "status": "runtime-claimed" },
      },
    ],
  }
  let rows = prior_schedule_receipts(schedule, Json::null(), claims)
  assert_eq(rows.map(item => mooncode_output_text(item, "decision")), [
    "done", "failed",
  ])
  assert_eq(
    prior_schedule_receipts(
      schedule,
      Json::null(),
      mooncode_session_with_field(claims, "session_id", Json::string("wrong")),
    ).length(),
    0,
  )
}
