///|
fn source_review_status(status : String) -> String {
  match status {
    "Patch no longer matches" =>
      interface_label(
        "code.patch_stale", "Already applied or the draft has changed",
      )
    "Cannot preview patch" =>
      interface_label("code.patch_invalid", "Cannot preview this patch")
    "Resolve external changes first" =>
      interface_label("code.patch_conflict", "Resolve external changes first")
    "File changed after this draft was opened" =>
      interface_label("code.source_changed", status)
    "Merged draft" => interface_label("code.source_merged", "Merged into draft")
    "Replacing external version" =>
      interface_label("code.source_replacing", status)
    "Reloaded external version" =>
      interface_label("code.source_reloaded", status)
    _ => status
  }
}

///|
fn render_source_review(
  dispatch : Dispatch[Msg],
  source : SourcePaneState,
) -> @rabbita.Html {
  if source.review is Some(review) {
    return render_source_hunk(dispatch, review)
  }
  let external = source.server_content is Some(_)
  guard external || source_pane_dirty(source) else { return @html.nothing }
  div(class="source-review-actions", [
    button(
      class=if external { "primary-button" } else { "secondary-button" },
      attrs=@html.Attrs::build().data_set("testid", "source-review-open"),
      disabled=source.saving,
      on_click=dispatch(SourcePane(ReviewSource(OpenReview))),
      if external {
        interface_label("code.source_merge_review", "Review and merge")
      } else {
        interface_label("code.source_review", "Review changes")
      },
    ),
    if external {
      button(
        class="secondary-button",
        attrs=@html.Attrs::build().data_set("testid", "source-reload"),
        disabled=source.saving,
        on_click=dispatch(SourcePane(ReloadServer)),
        interface_label("code.source_reload", "Reload external"),
      )
    } else {
      @html.nothing
    },
    if external {
      button(
        class="secondary-button",
        disabled=source.saving,
        on_click=dispatch(SourcePane(ReplaceServer)),
        interface_label("code.source_replace", "Replace external"),
      )
    } else {
      @html.nothing
    },
  ])
}

///|
fn render_source_hunk(
  dispatch : Dispatch[Msg],
  review : SourceReview,
) -> @rabbita.Html {
  let key : SourceHunkKey = {
    digest: review.plan.plan_digest().value(),
    index: review.selected,
  }
  let count = review.hunks.length()
  fn send(action : SourceReviewAction) -> @rabbita.Cmd {
    dispatch(SourcePane(ReviewSource(action)))
  }
  fn navigation(
    icon : String,
    label : String,
    action : SourceReviewAction,
    disabled : Bool,
  ) -> @rabbita.Html {
    button(
      class="secondary-button moon-icon-button",
      attrs=@html.Attrs::build().aria_label(label),
      title=label,
      disabled~,
      on_click=send(action),
      [ui_icon(icon)],
    )
  }
  let selected = review.hunks.get(key.index)
  div(
    class="source-review",
    attrs=@html.Attrs::build().data_set("testid", "source-review"),
    [
      div(class="source-review-actions", [
        if count > 1 {
          div(class="source-review-actions", [
            navigation(
              "chevron-left",
              interface_label("code.repo_previous_hunk", "Previous hunk"),
              SelectHunk({ ..key, index: key.index - 1, }),
              key.index == 0,
            ),
            span("\{key.index + 1}/\{count}"),
            navigation(
              "chevron-right",
              interface_label("code.repo_next_hunk", "Next hunk"),
              SelectHunk({ ..key, index: key.index + 1, }),
              key.index + 1 == count,
            ),
          ])
        } else {
          @html.nothing
        },
        if selected is Some(hunk) {
          let label = interface_label("code.source_show_line", "Show in editor")
          button(
            class="secondary-button",
            attrs=@html.Attrs::build()
              .aria_label(label + " " + (hunk.line + 1).to_string())
              .data_set("testid", "source-review-line"),
            title=label,
            on_click=send(ShowLine(key)),
            "L\{hunk.line + 1}",
          )
        } else {
          @html.nothing
        },
        if review.proposal is Some(_) {
          button(
            class="primary-button",
            attrs=@html.Attrs::build().data_set(
              "testid", "source-apply-proposal",
            ),
            on_click=send(ApplyProposal(key.digest)),
            interface_label("code.patch_apply", "Apply to draft"),
          )
        } else if review.external is None {
          button(
            class="secondary-button",
            attrs=@html.Attrs::build().data_set(
              "testid", "source-review-revert",
            ),
            on_click=send(RevertHunk(key)),
            interface_label("code.source_revert_hunk", "Revert change"),
          )
        } else {
          button(
            class="primary-button",
            attrs=@html.Attrs::build().data_set("testid", "source-review-merge"),
            disabled=!source_review_complete(review),
            on_click=send(MergeDraft(key.digest)),
            interface_label("code.source_merge_draft", "Merge into draft"),
          )
        },
        navigation(
          "close",
          interface_label("common.close", "Close"),
          CloseReview,
          false,
        ),
      ]),
      if selected is Some(hunk) {
        render_source_change(dispatch, review, hunk, key)
      } else {
        @html.nothing
      },
    ],
  )
}

///|
fn render_source_change(
  dispatch : Dispatch[Msg],
  review : SourceReview,
  hunk : SourceReviewHunk,
  key : SourceHunkKey,
) -> @rabbita.Html {
  fn snippet(value : String) -> @rabbita.Html {
    if value == "" {
      span(
        class="source-review-empty",
        interface_label("code.source_empty", "Empty"),
      )
    } else {
      pre(attrs=@html.Attrs::build().data_set("i18n-scope", "content"), value)
    }
  }
  if hunk.conflict is Some(id) {
    fn choose(
      incoming : Bool,
      label : String,
      value : String,
    ) -> @rabbita.Html {
      div(class="source-review-choice", [
        button(
          class="secondary-button",
          attrs=@html.Attrs::build()
            .data_set(
              "testid",
              if incoming {
                "source-use-incoming"
              } else {
                "source-use-draft"
              },
            )
            .aria_pressed(
              (review.incoming.get(id) == Some(incoming)).to_string(),
            ),
          on_click=dispatch(SourcePane(ReviewSource(ChooseSide(key, incoming)))),
          label,
        ),
        snippet(value),
      ])
    }
    div(class="source-review-choices", [
      choose(
        false,
        interface_label("code.source_use_draft", "Use draft"),
        hunk.before,
      ),
      choose(
        true,
        interface_label("code.source_use_external", "Use external"),
        hunk.after,
      ),
    ])
  } else {
    div(class="source-review-lines", [
      if review.external is Some(_) {
        span(
          class="source-review-origin",
          match hunk.source {
            Some(Local) => interface_label("code.source_local", "Draft")
            Some(Remote) => interface_label("code.source_external", "External")
            _ => interface_label("code.source_both", "Both versions")
          },
        )
      } else {
        @html.nothing
      },
      if hunk.before != "" {
        div(class="source-review-removed", [span("−"), snippet(hunk.before)])
      } else {
        @html.nothing
      },
      if hunk.after != "" {
        div(class="source-review-added", [span("+"), snippet(hunk.after)])
      } else {
        @html.nothing
      },
    ])
  }
}
