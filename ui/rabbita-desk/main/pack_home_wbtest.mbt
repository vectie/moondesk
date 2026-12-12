///|
fn pack_home_test_record(status : String) -> PackAppRecord {
  {
    pack_id: "sample",
    version: "1.2.0",
    display_name: "Sample Pack",
    description: "",
    kind: "DomainPack",
    area_id: None,
    area_category: None,
    area_label: None,
    presentation_icon: None,
    presentation_surface: None,
    primary_action_label: None,
    launch_url: if status == "configured" {
      "/pack-apps/sample/"
    } else {
      ""
    },
    status,
    entrypoint_count: 1,
    workflow_count: 2,
    tool_count: 4,
    configuration_message: "status detail",
    bridge_ready: Some(true),
    intake_operation_ids: Some(["sample.candidate.intake"]),
    template_count: None,
    templates: None,
  }
}

///|
#warnings("-reserved_keyword")
fn pack_home_test_template(blocked : Bool) -> PackTemplateRecord {
  {
    contract_id: "moonsuite.template-envelope.v1",
    template_id: "sample-template",
    owner_product: "sample",
    version: "1.0.0",
    catalog_id: "sample.templates",
    catalog_version: "1.0.0",
    catalog_digest: "sha256:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    source_ref: "templates/sample.json",
    source_digest: "sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    template_class: "domain_project",
    maturity: "local-qualified",
    title: "Sample outcome",
    summary: "Create one reviewable outcome.",
    primary_user: "operator",
    primary_action: "Confirm inputs",
    completion_statement: "A named reviewer accepts or rejects the outcome.",
    icon: "S",
    migration_policy: {
      strategy: "owner-reviewed",
      compatible_from: [],
      note: "The owner reviews every version change.",
    },
    preview_ref: "/sample",
    qualification_evidence_refs: [
      {
        "kind": "qualification_report",
        "ref": "docs/sample.md",
        "digest": "sha256:cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
      },
    ],
    requirements: {
      operations: [
        {
          operation_ref: "sample/prepare@1.0.0",
          input_schema_ref: "sample/input@1.0.0",
          output_schema_ref: "sample/output@1.0.0",
          required: true,
        },
      ],
      schemas: ["sample/input@1.0.0", "sample/output@1.0.0"],
    },
    ceilings: {
      authorities: ["workspace-mutation"],
      external_effect: false,
      cost: {
        status: "not_applicable",
        currency: "N/A",
        max_minor: Json::null(),
        note: "No provider cost",
      },
      licensing: {
        status: "cleared",
        classes: ["local"],
        note: "Local inputs only",
      },
      review: { required: true, authority: "owner", gates: ["acceptance"], },
    },
    recovery: {
      blocked,
      reason: if blocked {
        "Missing capability"
      } else {
        ""
      },
      next_action: "Open the owner",
    },
    owner_payload: Json::object({}),
  }
}

///|
test "Pack Home keeps legacy catalog records without an app area" {
  let record : PackAppRecord = @json.from_json({
    "pack_id": "legacy",
    "version": "1.0.0",
    "display_name": "Legacy Pack",
    "description": "",
    "kind": "DomainPack",
    "launch_url": "",
    "status": "workflow_only",
    "entrypoint_count": 0,
    "workflow_count": 1,
    "tool_count": 0,
    "configuration_message": "Workflow only",
  })
  assert_false(pack_has_declared_area(record))
  assert_eq(pack_area_value(record.area_label), "")
}

///|
test "Pack Home exposes a complete generic app area" {
  let record = {
    ..pack_home_test_record("configured"),
    area_id: Some("finance.research"),
    area_category: Some("finance"),
    area_label: Some("Finance"),
  }
  assert_true(pack_has_declared_area(record))
  assert_eq(pack_area_value(record.area_id), "finance.research")
  assert_eq(pack_area_value(record.area_category), "finance")
  assert_eq(pack_area_value(record.area_label), "Finance")
  let markup = render_test_dom(component_of_html(render_pack_area(record)))
  assert_true(markup.contains(">Finance</span>"))
  assert_true(markup.contains("data-area-id=\"finance.research\""))
  assert_true(markup.contains("data-area-category=\"finance\""))
}

///|
test "Pack Home distinguishes installed state from runtime readiness" {
  assert_eq(pack_status_label("configured"), "Ready")
  assert_eq(pack_status_label("configuration_required"), "Setup required")
  assert_eq(pack_status_label("workflow_only"), "Workflow only")
  assert_true(
    pack_default_description(pack_home_test_record("configured")).contains(
      "2 workflow(s)",
    ),
  )
}

///|
test "Pack Home exposes common lifecycle without absorbing domain rules" {
  let pack_markup = render_test_dom(
    component_of_html(
      render_pack_bridge_status(pack_home_test_record("configured")),
    ),
  )
  assert_true(pack_markup.contains("Town bridge ready"))
  assert_true(pack_markup.contains("data-bridge-ready=\"true\""))
  let studio_markup = render_test_dom(component_of_html(render_pack_studio()))
  assert_true(studio_markup.contains("Pack Studio"))
  assert_true(studio_markup.contains("moondesk pack create"))
  assert_true(studio_markup.contains("draft → active → projecting"))
  assert_true(studio_markup.contains("Command reference"))
}

///|
test "Pack Home catalog result becomes the visible product list" {
  let catalog : PackAppCatalog = {
    app_count: 2,
    configured_count: 1,
    template_count: None,
    apps: [
      pack_home_test_record("configured"),
      { ..pack_home_test_record("workflow_only"), pack_id: "workflow", },
    ],
  }
  let (_, model) = update_workspace_results(
    code_mode_test_dispatch,
    LoadedPackApps(0, Ok(catalog)),
    init_model(),
  )
  assert_eq(model.pack_apps.length(), 2)
  assert_true(model.pack_catalog is Ready)
}

///|
test "Packs never confuses loading, failure or a stale reply with an empty catalog" {
  let dispatch = code_mode_test_dispatch
  let render = fn(model) {
    render_test_dom(component_of_html(render_pack_home(dispatch, model)))
  }
  let (_, pending) = update_workspace_results(
    dispatch,
    RequestPackApps,
    init_model(),
  )
  assert_true(render(pending).contains("Loading…"))
  assert_false(render(pending).contains("No domain packs"))
  let (_, failed) = update_workspace_results(
    dispatch,
    LoadedPackApps(1, Err("offline")),
    pending,
  )
  assert_true(render(failed).contains("Retry"))
  assert_false(render(failed).contains("No domain packs"))
  let (_, retry) = update_workspace_results(dispatch, RequestPackApps, failed)
  let empty : PackAppCatalog = {
    app_count: 0,
    configured_count: 0,
    template_count: None,
    apps: [],
  }
  let (_, ready) = update_workspace_results(
    dispatch,
    LoadedPackApps(2, Ok(empty)),
    retry,
  )
  let (_, current) = update_workspace_results(
    dispatch,
    LoadedPackApps(1, Err("late")),
    ready,
  )
  assert_true(render(current).contains("No domain packs"))
  assert_false(render(current).contains("Retry"))
  assert_true(current.desk_entries_state == pending.desk_entries_state)
}

///|
test "Packs contains applications and templates without duplicating MoonBooks" {
  let model = {
    ..init_model(),
    pack_apps: [
      {
        ..pack_home_test_record("configured"),
        templates: Some([pack_home_test_template(false)]),
      },
    ],
    workspaces: [
      @desk.workspace(
        id="book-research",
        name="Research",
        root_path="/tmp/research",
        kind=MoonBook,
      ),
    ],
  }
  let markup = render_test_dom(
    component_of_html(render_pack_home(code_mode_test_dispatch, model)),
  )
  assert_true(markup.contains("Applications"))
  assert_true(markup.contains("Sample Pack"))
  assert_true(markup.contains("Sample outcome"))
  assert_false(markup.contains("agent-library"))
  assert_false(markup.contains("Find an agent"))
  assert_false(markup.contains("book-research"))
}

///|
test "Packs icon launches preserve destinations and unavailable app behavior" {
  let available = render_test_dom(
    component_of_html(
      render_pack_primary_action(pack_home_test_record("configured")),
    ),
  )
  assert_true(available.contains("href=\"/pack-apps/sample/\""))
  assert_true(available.contains("aria-label=\"Open Sample Pack\""))
  let unavailable = render_test_dom(
    component_of_html(
      render_pack_primary_action(pack_home_test_record("workflow_only")),
    ),
  )
  assert_false(unavailable.contains("button"))
  assert_false(unavailable.contains("href="))
  let model = init_model()
  let blocked = render_test_dom(
    component_of_html(
      render_pack_card(
        code_mode_test_dispatch,
        model,
        pack_home_test_record("configuration_invalid"),
      ),
    ),
  )
  assert_true(blocked.contains("pack-recheck"))
  assert_false(blocked.contains("pack-open-disabled"))
}

///|
test "template launch preserves safe default context and states the owner boundary" {
  let pack = {
    ..pack_home_test_record("configured"),
    launch_url: "/pack-apps/sample/?seed=20260727",
  }
  let template = pack_home_test_template(false)
  assert_eq(
    template_launch_url(pack, template),
    "/pack-apps/sample/?seed=20260727&template=sample-template&template_version=1.0.0&template_catalog=sample.templates&template_catalog_version=1.0.0&template_catalog_digest=sha256:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb&template_source_digest=sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  )
  let markup = render_test_dom(
    component_of_html(render_template_card(pack, template)),
  )
  assert_true(markup.contains("Review in Sample Pack"))
  assert_true(markup.contains("does not create an instance or start execution"))
  assert_true(markup.contains("data-template-id=\"sample-template\""))
}

///|
test "collaboration surface is honest and read only before a typed adapter publishes records" {
  let model = {
    ..init_model(),
    selected_workspace_id: "sample-workspace",
    collaboration_status: "not_initialized",
    collaboration_message: "Collaboration has not been initialized for this MoonBook",
    collaboration_next_action: "initialize_in_moonflow",
  }
  let markup = render_test_dom(
    component_of_html(
      render_collaboration_surface(code_mode_test_dispatch, model),
    ),
  )
  assert_true(markup.contains("Collaboration is not initialized"))
  assert_true(markup.contains("Refresh collaboration"))
  assert_true(markup.contains("Read only in MoonDesk"))
  assert_true(
    markup.contains("data-principal-contract=\"moonsuite.principal-ref.v1\""),
  )
  assert_true(
    markup.contains("data-handover-contract=\"moonsuite.handover-control.v1\""),
  )
  assert_true(markup.contains("data-testid=\"collaboration-refresh\""))
}

///|
test "Packs inspector opens and dismisses the documented collaboration surface" {
  let base = { ..init_model(), workspace_mode: PackHome, }
  let (_, opened) = update(
    code_mode_test_dispatch,
    SetPackInspection(Some(Collaboration)),
    base,
  )
  assert_true(opened.pack_inspection == Some(Collaboration))
  let markup = render_test_dom(
    component_of_html(render_app(code_mode_test_dispatch, opened)),
  )
  assert_true(markup.contains("aria-label=\"Collaboration\""))
  assert_true(markup.contains("aria-controls=\"pack-inspector\""))
  assert_true(markup.contains("aria-expanded=\"true\""))
  assert_true(markup.contains("data-testid=\"collaboration-surface\""))
  assert_true(markup.contains("Read only in MoonDesk"))
  let (_, dismissed) = update(
    code_mode_test_dispatch,
    SetPackInspection(None),
    opened,
  )
  assert_true(dismissed.pack_inspection == None)
  assert_false(
    render_test_dom(
      component_of_html(render_app(code_mode_test_dispatch, dismissed)),
    ).contains("data-testid=\"collaboration-surface\""),
  )
}
