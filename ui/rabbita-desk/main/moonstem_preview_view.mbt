///|
fn render_moonstem_build_action(source : SourcePaneState) -> @rabbita.Html {
  let dirty = source_pane_dirty(source)
  button(
    class="secondary-button moonstem-build",
    attrs=@html.Attrs::build()
      .data_set("testid", "moonstem-build")
      .data_set("action", "source-latex-build"),
    disabled=dirty || source.saving,
    if dirty {
      interface_label("code.latex_save_to_build", "Save to build PDF")
    } else {
      interface_label("code.latex_build_pdf", "Build PDF")
    },
  )
}
