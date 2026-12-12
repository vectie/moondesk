///|
#derive(Eq)
enum PackCatalogState {
  Loading
  Ready
  Failed(String)
}

///|
fn pack_recovery(pack : PackAppRecord) -> String {
  match pack.status {
    "workflow_only" => "Workflow only"
    "configuration_required" => "Start the app service, then check again."
    "configuration_invalid" =>
      if pack.configuration_message ==
        "The pack service identity does not match this workspace and active version." {
        "Restart the matching app service and retry."
      } else {
        "Check the app service configuration, then check again."
      }
    _ => "App unavailable"
  }
}

///|
fn pack_status_label(status : String) -> String {
  match status {
    "configured" => "Ready"
    "workflow_only" => "Workflow only"
    "configuration_required" => "Setup required"
    "configuration_invalid" => "Configuration issue"
    _ => "Unavailable"
  }
}

///|
fn pack_status_class(status : String) -> String {
  match status {
    "configured" => "ready"
    "workflow_only" => "workflow"
    "configuration_required" => "setup"
    "configuration_invalid" => "blocked"
    _ => "blocked"
  }
}

///|
#derive(Eq)
enum PackInspection {
  Application(String)
  Studio
  Collaboration
  Runtime
}

///|
fn pack_inspect_button(
  dispatch : Dispatch[Msg],
  model : Model,
  inspection : PackInspection,
  label : String,
  icon : String,
  state_class~ : String = "",
) -> @rabbita.Html {
  let active = model.pack_inspection == Some(inspection)
  button(
    class="moon-icon-button pack-inspect-button " + state_class,
    title=label,
    attrs=@html.Attrs::build()
      .data_set("pack-inspector-trigger", active.to_string())
      .aria_label(label)
      .aria_controls("pack-inspector")
      .aria_expanded(active.to_string()),
    on_click=dispatch(
      SetPackInspection(if active { None } else { Some(inspection) }),
    ),
    [ui_icon(icon)],
  )
}

///|
fn pack_presentation_value(value : String?) -> String {
  match value {
    Some(value) => value.trim().to_owned()
    None => ""
  }
}

///|
fn pack_templates(pack : PackAppRecord) -> Array[PackTemplateRecord] {
  match pack.templates {
    Some(templates) => templates
    None => []
  }
}

///|
fn template_maturity_label(maturity : String) -> String {
  match maturity {
    "production" => "Production"
    "live-qualified" => "Live qualified"
    "local-qualified" => "Local qualified"
    "fixture" => "Fixture"
    _ => "Unqualified"
  }
}

///|
fn template_maturity_class(maturity : String) -> String {
  match maturity {
    "production" => "ready"
    "live-qualified" => "ready"
    "local-qualified" => "local"
    _ => "fixture"
  }
}

///|
fn template_launch_url(
  pack : PackAppRecord,
  template : PackTemplateRecord,
) -> String {
  if pack.status != "configured" || pack.launch_url == "" {
    return ""
  }
  let separator = if pack.launch_url.contains("?") { "&" } else { "?" }
  pack.launch_url +
  separator +
  "template=" +
  template.template_id +
  "&template_version=" +
  template.version +
  "&template_catalog=" +
  template.catalog_id +
  "&template_catalog_version=" +
  template.catalog_version +
  "&template_catalog_digest=" +
  template.catalog_digest +
  "&template_source_digest=" +
  template.source_digest
}

///|
fn template_cost_label(template : PackTemplateRecord) -> String {
  match template.ceilings.cost.status {
    "known" => "Known cost ceiling"
    "estimate" => "Estimated cost ceiling"
    "not_applicable" => "No provider cost"
    _ => "Provider-dependent cost"
  }
}

///|
fn template_effect_label(template : PackTemplateRecord) -> String {
  if template.ceilings.external_effect {
    "External effects require authority"
  } else {
    "No external effect"
  }
}

///|
fn render_template_action(
  pack : PackAppRecord,
  template : PackTemplateRecord,
) -> @rabbita.Html {
  let launch_url = template_launch_url(pack, template)
  if launch_url != "" {
    a(
      class="primary-button link-button template-start-action",
      href=launch_url,
      attrs=@html.Attrs::build()
        .data_set("testid", "template-start")
        .data_set("template-id", template.template_id)
        .data_set("owner-product", template.owner_product)
        .aria_label(
          if template.recovery.blocked {
            "Inspect " + template.title + " in " + pack.display_name
          } else if template.maturity == "fixture" {
            "Preview " + template.title + " in " + pack.display_name
          } else {
            "Review " + template.title + " in " + pack.display_name
          },
        ),
      if template.recovery.blocked {
        "Inspect template"
      } else if template.maturity == "fixture" {
        "Preview in " + pack.display_name
      } else {
        "Review in " + pack.display_name
      },
    )
  } else {
    div(
      class="template-recovery",
      attrs=@html.Attrs::build().role("status").aria_live("polite"),
      [small(pack_recovery(pack))],
    )
  }
}

///|
fn render_template_card(
  pack : PackAppRecord,
  template : PackTemplateRecord,
) -> @rabbita.Html {
  article(
    class="pack-template-card " + template_maturity_class(template.maturity),
    attrs=@html.Attrs::build()
      .data_set("testid", "pack-template-card")
      .data_set("template-id", template.template_id)
      .data_set("template-class", template.template_class)
      .data_set("template-maturity", template.maturity)
      .data_set("owner-product", template.owner_product),
    [
      header(class="template-card-header", [
        span(
          class="template-icon",
          attrs=@html.Attrs::build().aria_hidden("true"),
          template.icon,
        ),
        div([
          h3(
            attrs=@html.Attrs::build().data_set("i18n-scope", "content"),
            template.title,
          ),
          small(
            attrs=@html.Attrs::build().data_set("i18n-scope", "content"),
            pack.display_name + " · " + template.primary_user,
          ),
        ]),
        span(
          class="template-maturity " +
            template_maturity_class(template.maturity),
          template_maturity_label(template.maturity),
        ),
      ]),
      p(
        class="template-summary",
        attrs=@html.Attrs::build().data_set("i18n-scope", "content"),
        template.summary,
      ),
      p(class="template-completion", [
        strong("Done when "),
        span(
          attrs=@html.Attrs::build().data_set("i18n-scope", "content"),
          template.completion_statement,
        ),
      ]),
      div(class="template-guardrails", [
        span(template_cost_label(template)),
        span(template_effect_label(template)),
        span(
          if template.ceilings.review.required {
            "Review: " + template.ceilings.review.authority
          } else {
            "No review gate"
          },
        ),
      ]),
      if template.recovery.blocked {
        p(
          class="template-blocker",
          attrs=@html.Attrs::build().role("status").aria_live("polite"),
          template.recovery.reason,
        )
      } else {
        @html.nothing
      },
      div(class="template-card-actions", [
        render_template_action(pack, template),
        details(class="template-details", [
          summary("Requirements and recovery"),
          div([
            p(
              "Opening the owner does not create an instance or start execution.",
            ),
            p([strong("First action: "), span(template.primary_action)]),
            p(
              "\{template.requirements.operations.length()} typed operation(s) · \{template.requirements.schemas.length()} schema(s)",
            ),
            p([strong("Licensing: "), span(template.ceilings.licensing.note)]),
            p([
              strong("Migration: "),
              span(
                template.migration_policy.strategy +
                " · " +
                template.migration_policy.note,
              ),
            ]),
            p([
              strong("Qualification: "),
              span(
                "\{template.qualification_evidence_refs.length()} digest-bound evidence reference(s)",
              ),
            ]),
            p([strong("Preview: "), span(template.preview_ref)]),
            p([strong("If blocked: "), span(template.recovery.next_action)]),
            code(
              template.template_id +
              "@" +
              template.version +
              " · catalog " +
              template.catalog_digest +
              " · source " +
              template.source_digest,
            ),
          ]),
        ]),
      ]),
    ],
  )
}

///|
fn render_template_catalog(model : Model) -> @rabbita.Html {
  let cards : Array[@rabbita.Html] = []
  for pack in model.pack_apps {
    for template in pack_templates(pack) {
      cards.push(render_template_card(pack, template))
    }
  }
  if cards.is_empty() {
    @html.nothing
  } else {
    section(
      class="pack-template-section",
      attrs=@html.Attrs::build()
        .data_set("testid", "pack-template-catalog")
        .aria_label("New from template"),
      [
        header(class="pack-section-heading", [h2("New from template")]),
        div(class="pack-template-grid", cards),
      ],
    )
  }
}

///|
fn pack_area_value(value : String?) -> String {
  match value {
    Some(value) => value.trim().to_owned()
    None => ""
  }
}

///|
fn pack_has_declared_area(pack : PackAppRecord) -> Bool {
  pack_area_value(pack.area_id) != "" &&
  pack_area_value(pack.area_category) != "" &&
  pack_area_value(pack.area_label) != ""
}

///|
fn render_pack_area(pack : PackAppRecord) -> @rabbita.Html {
  if pack_has_declared_area(pack) {
    let attrs = @html.Attrs::build()
      .data_set("testid", "pack-area")
      .data_set("area-id", pack_area_value(pack.area_id))
      .data_set("area-category", pack_area_value(pack.area_category))
    span(
      class="pack-area-label",
      attrs=match pack_area_value(pack.area_label) {
        "Legal" => attrs.data_set("i18n", "pack.legal")
        "Finance" => attrs.data_set("i18n", "pack.finance")
        _ => attrs.data_set("i18n-scope", "content")
      },
      pack_area_value(pack.area_label),
    )
  } else {
    @html.nothing
  }
}

///|
fn pack_bridge_ready(pack : PackAppRecord) -> Bool {
  pack.bridge_ready.unwrap_or(false)
}

///|
fn pack_intake_operation_ids(pack : PackAppRecord) -> Array[String] {
  pack.intake_operation_ids.unwrap_or([])
}

///|
fn render_pack_bridge_status(pack : PackAppRecord) -> @rabbita.Html {
  span(
    class=if pack_bridge_ready(pack) {
      "pack-bridge-badge ready"
    } else {
      "pack-bridge-badge pending"
    },
    attrs=@html.Attrs::build()
      .data_set("testid", "pack-bridge-status")
      .data_set("bridge-ready", pack_bridge_ready(pack).to_string()),
    if pack_bridge_ready(pack) {
      "Town bridge ready"
    } else {
      "Bridge adoption needed"
    },
  )
}

///|
fn render_pack_studio() -> @rabbita.Html {
  section(
    class="pack-studio-section",
    attrs=@html.Attrs::build()
      .data_set("testid", "pack-studio")
      .aria_label("Pack Studio lifecycle"),
    [
      @html.node("ol", @html.Attrs::build().class("pack-studio-lifecycle"), [
        li([
          details([
            summary([ui_icon("plus"), span("Create a pack")]),
            p("Start a new app or adapt an existing one."),
            code("moondesk pack create …"),
          ]),
        ]),
        li([
          details([
            summary([ui_icon("review"), span("Check compatibility")]),
            p("Inspect the pack and its required services."),
            code("moondesk pack inspect …"),
          ]),
        ]),
        li([
          details([
            summary([ui_icon("download"), span("Install a version")]),
            p("Install the checked version, then activate it."),
            code("moondesk pack install …"),
          ]),
        ]),
        li([
          details([
            summary([ui_icon("plug"), span("Connect to MoonTown")]),
            p("View shared activity and review proposed work."),
            code("draft → active → projecting"),
          ]),
        ]),
      ]),
      details(class="pack-studio-details", [
        summary("Command reference"),
        p("Run these commands in Terminal to manage installed packs."),
        code(
          "inspect · create · adopt-bridge · install · activate · deactivate · catalog",
        ),
      ]),
    ],
  )
}

///|
fn render_pack_primary_action(pack : PackAppRecord) -> @rabbita.Html {
  if pack.status == "configured" && pack.launch_url != "" {
    a(
      class="moon-icon-button pack-open-action",
      href=pack.launch_url,
      attrs=@html.Attrs::build()
        .data_set("testid", "pack-open")
        .data_set("pack-id", pack.pack_id)
        .data_set("i18n-aria-label", "pack.open_app")
        .data_set(
          "i18n-params",
          ({ "name": pack.display_name } : Json).stringify(),
        )
        .aria_label("Open " + pack.display_name),
      [ui_icon("chevron-right")],
    )
  } else {
    @html.nothing
  }
}

///|
fn pack_check_button(dispatch : Dispatch[Msg], model : Model) -> @rabbita.Html {
  button(
    class="moon-icon-button",
    title="Check again",
    attrs=@html.Attrs::build()
      .data_set("testid", "pack-recheck")
      .aria_label("Check again"),
    disabled=model.pack_catalog is Loading,
    on_click=dispatch(RequestPackApps),
    [ui_icon("refresh")],
  )
}

///|
fn render_pack_card(
  dispatch : Dispatch[Msg],
  model : Model,
  pack : PackAppRecord,
) -> @rabbita.Html {
  article(
    class="pack-product-card " + pack_status_class(pack.status),
    attrs=@html.Attrs::build()
      .data_set("testid", "pack-product-card")
      .data_set("pack-id", pack.pack_id)
      .data_set("pack-status", pack.status)
      .data_set("area-id", pack_area_value(pack.area_id))
      .data_set("area-category", pack_area_value(pack.area_category)),
    [
      header(class="pack-card-header", [
        div(class="pack-card-identity", [
          span(class="pack-mark", [
            if pack_presentation_value(pack.presentation_icon) == "" ||
              pack_presentation_value(pack.presentation_icon).length() > 4 {
              ui_icon("package")
            } else {
              span(pack_presentation_value(pack.presentation_icon))
            },
          ]),
          div([h2(pack.display_name), render_pack_area(pack)]),
        ]),
      ]),
      if pack.status != "configured" || pack.launch_url == "" {
        p(class="pack-configuration-message", pack_recovery(pack))
      } else {
        @html.nothing
      },
      div(class="pack-card-actions", [
        pack_inspect_button(
          dispatch,
          model,
          Application(pack.pack_id),
          "Details for " +
          pack.display_name +
          ": " +
          pack_status_label(pack.status),
          if pack.status == "configured" {
            "info"
          } else {
            "waiting"
          },
          state_class=if pack.status == "configured" {
            ""
          } else {
            "needs-attention"
          },
        ),
        if pack.status == "configuration_invalid" ||
          pack.status == "configuration_required" {
          pack_check_button(dispatch, model)
        } else {
          render_pack_primary_action(pack)
        },
      ]),
    ],
  )
}

///|
fn render_pack_inspector(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Html {
  let (title, content) = match model.pack_inspection {
    None => return @html.nothing
    Some(Application(id)) =>
      match model.pack_apps.iter().find_first(pack => pack.pack_id == id) {
        None => return @html.nothing
        Some(pack) =>
          (
            pack.display_name,
            div(class="pack-advanced-body", [
              if pack.status == "configuration_invalid" ||
                pack.status == "configuration_required" {
                p(pack_recovery(pack))
              } else {
                span(
                  class="pack-state-label " + pack_status_class(pack.status),
                  pack_status_label(pack.status),
                )
              },
              if pack.description.trim() != "" {
                p(
                  class="pack-description",
                  attrs=@html.Attrs::build().data_set("i18n-scope", "content"),
                  pack.description,
                )
              } else {
                @html.nothing
              },
              div(class="pack-detail-actions", [
                if pack.status == "configuration_invalid" ||
                  pack.status == "configuration_required" {
                  pack_check_button(dispatch, model)
                } else {
                  render_pack_primary_action(pack)
                },
                button(
                  class="moon-icon-button",
                  title="Pack setup",
                  attrs=@html.Attrs::build().aria_label("Pack setup"),
                  on_click=dispatch(SetPackInspection(Some(Studio))),
                  [ui_icon("settings")],
                ),
              ]),
              details(class="pack-studio-details", [
                summary("Technical details"),
                code("v" + pack.version + " · " + pack.kind),
                if pack.status != "configured" &&
                  pack.configuration_message != "" {
                  p(pack.configuration_message)
                } else {
                  @html.nothing
                },
                ul(class="pack-capability-counts", [
                  li([
                    strong(pack.workflow_count.to_string()),
                    span("workflows"),
                  ]),
                  li([strong(pack.tool_count.to_string()), span("tools")]),
                  li([
                    strong(pack.entrypoint_count.to_string()),
                    span("app surfaces"),
                  ]),
                ]),
                div(class="pack-bridge-line", [
                  render_pack_bridge_status(pack),
                  if pack_bridge_ready(pack) {
                    code(pack_intake_operation_ids(pack).join(", "))
                  } else {
                    @html.nothing
                  },
                ]),
              ]),
            ]),
          )
      }
    Some(Studio) => ("Pack Studio", render_pack_studio())
    Some(Collaboration) =>
      ("Collaboration", render_collaboration_surface(dispatch, model))
    Some(Runtime) =>
      (
        "How packs run",
        div(class="pack-runtime-details", [
          p(
            "Packs provide domain applications and reusable workflows. MoonDesk connects them to your MoonBooks.",
          ),
          p(
            "MoonFlow coordinates execution. MoonClaw runs the agents. Each pack owns its screens, schemas, and workflows.",
          ),
        ]),
      )
  }
  aside(
    class="pack-inspector",
    attrs=@html.Attrs::build()
      .id("pack-inspector")
      .aria_label(title)
      .data_set("popup", "pack-inspector")
      .data_set("popup-focus-dismiss", "false")
      .data_set("popup-trigger", "[data-pack-inspector-trigger=\"true\"]"),
    [
      header(class="pack-inspector-heading", [
        h2(
          attrs=@html.Attrs::build().data_set(
            "i18n-scope",
            match model.pack_inspection {
              Some(Application(_)) => "content"
              _ => "interface"
            },
          ),
          title,
        ),
        button(
          class="moon-icon-button",
          attrs=@html.Attrs::build()
            .aria_label("Close details")
            .data_set("popup-dismiss", "true"),
          on_click=dispatch(SetPackInspection(None)),
          [ui_icon("close")],
        ),
      ]),
      div(class="pack-inspector-body", [content]),
    ],
  )
}

///|
fn render_pack_home(dispatch : Dispatch[Msg], model : Model) -> @rabbita.Html {
  main_(
    class="pack-home-main",
    attrs=main_content_attrs(PackHome).data_set("testid", "pack-home"),
    [
      section(class="pack-home-hero", [
        div([h1("Packs")]),
        div(class="pack-home-summary", [
          if model.pack_catalog is Loading {
            span(
              class="pack-load-status",
              attrs=@html.Attrs::build().role("status"),
              "Loading…",
            )
          } else {
            @html.nothing
          },
          render_specialist_builder_action(dispatch),
          pack_inspect_button(dispatch, model, Studio, "Pack Studio", "package"),
          pack_inspect_button(
            dispatch,
            model,
            Collaboration,
            "Collaboration",
            "chat",
          ),
          pack_inspect_button(dispatch, model, Runtime, "How packs run", "help"),
          if model.pack_catalog is Failed(_) {
            @html.nothing
          } else {
            button(
              class="secondary-button compact-button moon-icon-button",
              title="Refresh Packs",
              attrs=@html.Attrs::build()
                .data_set("testid", "pack-home-refresh")
                .aria_label("Refresh Packs"),
              disabled=model.pack_catalog is Loading,
              on_click=dispatch(RequestPackApps),
              [ui_icon("refresh")],
            )
          },
        ]),
      ]),
      render_template_catalog(model),
      if model.pack_catalog is Failed(error) {
        section(class="pack-home-empty", [
          strong(
            attrs=@html.Attrs::build().role("alert"),
            "Could not load packs.",
          ),
          button(
            class="secondary-button",
            on_click=dispatch(RequestPackApps),
            "Retry",
          ),
          details([summary("Technical details"), code(error)]),
        ])
      } else if model.pack_apps.is_empty() && model.pack_catalog is Loading {
        @html.nothing
      } else if model.pack_apps.is_empty() {
        section(class="pack-home-empty", [
          strong("No domain packs are installed"),
          p("Install a pack to add applications and reusable workflows."),
          button(
            class="secondary-button",
            on_click=dispatch(SetPackInspection(Some(Studio))),
            "Pack Studio",
          ),
        ])
      } else {
        section(class="pack-app-section", [
          header(class="pack-section-heading", [h2("Applications")]),
          section(
            class="pack-product-grid",
            attrs=@html.Attrs::build().aria_label("Installed MoonSuite packs"),
            model.pack_apps.map(pack => render_pack_card(dispatch, model, pack)),
          ),
        ])
      },
      render_pack_inspector(dispatch, model),
    ],
  )
}
