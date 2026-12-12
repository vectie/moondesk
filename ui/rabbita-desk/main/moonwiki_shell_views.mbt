///|
fn render_app(dispatch : Dispatch[Msg], model : Model) -> @rabbita.Html {
  let mode = model.workspace_mode
  let class_name = match mode {
    PackHome => "pack-home-shell"
    Desk => "file-desk-shell"
    MoonCode => "code-shell"
    MoonFlow => "flow-shell"
    _ => "wiki-shell"
  }
  // Desk and Code both render main > aside > div, but their lists have
  // different owners. Never reconcile a JS-mounted list as a session tree.
  // Keep the title bar, focus targets and overlays mounted across switches.
  let children : Map[String, @rabbita.Html] = Map([
    ("skip", render_skip_to_main()),
    ("title", render_title_bar(dispatch, model)),
    (workspace_mode_label(mode), render_destination(dispatch, model)),
    ("palette", render_command_palette(dispatch, model)),
  ])
  if mode == MoonWiki {
    children["unsaved"] = render_unsaved_markdown_navigation(dispatch, model)
  }
  div(class="desk-shell " + class_name, children)
}

///|
fn render_destination(dispatch : Dispatch[Msg], model : Model) -> @rabbita.Html {
  match model.workspace_mode {
    PackHome => render_pack_home(dispatch, model)
    Desk => render_desk_mode(dispatch, model)
    MoonCode =>
      main_(class="desk-main code-main", attrs=main_content_attrs(MoonCode), [
        h1(class="visually-hidden", "Code"),
        render_mooncode_pane(dispatch, model),
        render_mooncode_center(dispatch, model),
      ])
    RequestsWorkspace =>
      main_(
        class="desk-main primary-destination-main",
        attrs=main_content_attrs(RequestsWorkspace),
        [
          h1(class="visually-hidden", "Requests"),
          render_town_pane(dispatch, model),
        ],
      )
    RunsWorkspace => render_runs_workspace(dispatch, model)
    ReviewWorkspace =>
      main_(
        class="desk-main primary-destination-main",
        attrs=main_content_attrs(ReviewWorkspace),
        [
          h1(class="visually-hidden", "Review"),
          render_review_pane(dispatch, model),
        ],
      )
    PublishWorkspace => render_publish_workspace(dispatch, model)
    MoonFlow => render_moonflow_workspace(dispatch, model)
    MoonWiki =>
      if model.workspaces.length() == 0 && model.activity == Files {
        main_(
          class="desk-main onboarding-main",
          attrs=main_content_attrs(MoonWiki),
          [render_wiki_bootstrap(dispatch, model)],
        )
      } else {
        main_(
          class="desk-main wiki-focus-main",
          attrs=main_content_attrs(MoonWiki),
          [
            h1(class="visually-hidden", "Document workspace"),
            render_wiki_focus_workspace(dispatch, model),
          ],
        )
      }
  }
}
