///|
priv struct WordRow {
  index : Int32
  path : String
  fields : Array[String]
  count : Int32
}

///|
/// Global placeholders are shared even inside table cells. MoonLeaf requires
/// the record keys to be disjoint from the global keys.
fn word_template_rows(
  state : OfficeOutput,
  fields : Array[String],
) -> Array[WordRow] {
  let rows : Array[WordRow] = []
  for index, row in json_field_json_array_items(state.info, "rows") {
    let record_keys = json_field_string_array_items(row, "fields").filter(key => {
      !fields.contains(key)
    })
    if !record_keys.is_empty() {
      rows.push({
        index,
        fields: record_keys,
        path: json_field_string(row, "path", default=""),
        count: int_text(state.field("count-\{index}"), 1),
      })
    }
  }
  rows
}

///|
fn word_template_payload(
  state : OfficeOutput,
  fields : Array[String],
  rows : Array[WordRow],
) -> Json? {
  let values : Map[String, Json] = Map([])
  let regions : Map[String, Json] = Map([])
  for field in fields {
    let value = state.field("field-" + field)
    guard !value.trim().is_empty() else { return None }
    values[field] = Json::string(value)
  }
  for row in rows {
    let records : Array[Json] = []
    for i in 0..<row.count {
      let record : Map[String, Json] = Map([])
      for field in row.fields {
        let value = state.field("row-\{row.index}-\{i}-\{field}")
        guard !value.trim().is_empty() else { return None }
        record[field] = Json::string(value)
      }
      records.push(Json::object(record))
    }
    regions["row\{row.index + 1}"] = { "path": row.path, "records": records }
  }
  Some({ "op": "template", "values": values, "regions": regions })
}

///|
fn word_remove_row(
  state : OfficeOutput,
  row : WordRow,
  at : Int32,
) -> Map[String, String] {
  let values = state.values.copy()
  values["count-\{row.index}"] = (row.count - 1).to_string()
  for field in row.fields {
    for i in at..<(row.count - 1) {
      values["row-\{row.index}-\{i}-\{field}"] = state.field(
        "row-\{row.index}-\{i+1}-\{field}",
      )
    }
    values.remove("row-\{row.index}-\{row.count-1}-\{field}")
  }
  values
}

///|
fn word_input(
  dispatch : Dispatch[Msg],
  state : OfficeOutput,
  key : String,
  label : String,
) -> @rabbita.Html {
  @html.label([
    span(attrs=@html.Attrs::build().data_set("i18n-scope", "content"), label),
    input(
      attrs=@html.Attrs::build()
        .data_set("testid", "word-" + key)
        .disabled(state.busy),
      required=true,
      value=state.field(key),
      on_input=value => dispatch(OutputAction(SetValue(key, value))),
    ),
  ])
}

///|
fn word_icon_button(
  id : String,
  icon : String,
  label : String,
  busy : Bool,
  action : @rabbita.Cmd,
) -> @rabbita.Html {
  button(
    class="moon-icon-button word-icon",
    title=label,
    attrs=@html.Attrs::build()
      .data_set("testid", "word-" + id)
      .aria_label(label),
    disabled=busy,
    on_click=action,
    [ui_icon(icon)],
  )
}

///|
fn word_template_fields(
  dispatch : Dispatch[Msg],
  state : OfficeOutput,
  fields : Array[String],
  rows : Array[WordRow],
) -> @rabbita.Html {
  let items : Array[@rabbita.Html] = []
  if !fields.is_empty() {
    items.push(
      div(
        class="word-fields",
        fields.map(key => word_input(dispatch, state, "field-" + key, key)),
      ),
    )
  }
  for row in rows {
    let records : Array[@rabbita.Html] = []
    for i in 0..<row.count {
      records.push(
        div(class="word-record", [
          div(
            class="word-fields",
            row.fields.map(key => {
              word_input(dispatch, state, "row-\{row.index}-\{i}-\{key}", key)
            }),
          ),
          if row.count > 1 {
            word_icon_button(
              "remove-\{row.index}-\{i}",
              "trash",
              interface_label("office.word_remove", "Remove row"),
              state.busy,
              @cmd.custom_cmd(scheduler => {
                scheduler.add(
                  dispatch(
                    OutputAction(SetValues(word_remove_row(state, row, i))),
                  ),
                )
              }),
            )
          } else {
            @html.nothing
          },
        ]),
      )
    }
    records.push(
      button(
        class="secondary-button",
        disabled=state.busy,
        attrs=@html.Attrs::build().data_set("testid", "word-add-\{row.index}"),
        on_click=dispatch(
          OutputAction(
            SetValue("count-\{row.index}", (row.count + 1).to_string()),
          ),
        ),
        [ui_icon("plus"), span(interface_label("office.word_add", "Add row"))],
      ),
    )
    items.push(div(class="word-region", records))
  }
  let payload = word_template_payload(state, fields, rows)
  items.push(
    button(
      class="primary-button",
      disabled=state.busy ||
        state.destination.trim().is_empty() ||
        payload is None,
      attrs=@html.Attrs::build().data_set("testid", "word-generate"),
      on_click=match payload {
        Some(action) => dispatch(OutputAction(Generate(action)))
        None => @rabbita.none
      },
      interface_label("office.word_generate", "Fill template"),
    ),
  )
  div(class="word-template", items)
}

///|
fn word_changes(
  dispatch : Dispatch[Msg],
  state : OfficeOutput,
  revisions : Array[Json],
) -> @rabbita.Html {
  let disabled = state.busy || state.destination.trim().is_empty()
  let counts : Map[String, Int32] = Map([])
  for revision in revisions {
    let id = json_field_string(revision, "id", default="")
    counts[id] = counts.get_or_default(id, 0) + 1
  }
  let items : Array[@rabbita.Html] = []
  if revisions.length() > 1 &&
    revisions.all(item => item is { "supported": true, .. }) {
    items.push(
      div(class="word-actions", [
        button(
          class="secondary-button",
          disabled~,
          attrs=@html.Attrs::build().data_set("testid", "word-accept-all"),
          on_click=dispatch(
            OutputAction(Generate({ "op": "accept", "all": true })),
          ),
          interface_label("office.word_accept_all", "Accept all"),
        ),
        button(
          class="secondary-button",
          disabled~,
          attrs=@html.Attrs::build().data_set("testid", "word-reject-all"),
          on_click=dispatch(
            OutputAction(Generate({ "op": "reject", "all": true })),
          ),
          interface_label("office.word_reject_all", "Reject all"),
        ),
      ]),
    )
  }
  for revision in revisions {
    let id = json_field_string(revision, "id", default="")
    let author = json_field_string(revision, "author", default="")
    let text = json_field_string(revision, "text", default="")
    let can_apply = revision is { "supported": true, .. } &&
      id != "" &&
      counts.get(id) == Some(1)
    items.push(
      div(class="word-change", [
        div(attrs=@html.Attrs::build().data_set("i18n-scope", "content"), [
          if author != "" {
            strong(author)
          } else {
            @html.nothing
          },
          match json_field_string(revision, "kind", default="") {
            "ins" => @html.ins(text)
            "del" => @html.del(text)
            _ => span(text)
          },
        ]),
        if can_apply {
          div(class="word-actions", [
            word_icon_button(
              "accept-" + id,
              "check",
              interface_label("office.word_accept", "Accept change"),
              disabled,
              dispatch(OutputAction(Generate({ "op": "accept", "id": id }))),
            ),
            word_icon_button(
              "reject-" + id,
              "close",
              interface_label("office.word_reject", "Reject change"),
              disabled,
              dispatch(OutputAction(Generate({ "op": "reject", "id": id }))),
            ),
          ])
        } else {
          small(interface_label("office.word_read_only", "Read-only change"))
        },
      ]),
    )
  }
  div(class="word-changes", items)
}

///|
fn word_comment_composer(
  dispatch : Dispatch[Msg],
  state : OfficeOutput,
  paragraphs : Array[Json],
  reply : String,
) -> @rabbita.Html {
  let author = state.field("author")
  let key = "comment-" + reply
  let text = state.field(key)
  let is_reply = reply != ""
  let path = state.values
    .get("paragraph")
    .unwrap_or_else(() => {
      paragraphs
      .get(0)
      .map(p => json_field_string(p, "path", default=""))
      .unwrap_or("")
    })
  let action : Json = if is_reply {
    { "op": "reply", "id": reply, "author": author, "text": text }
  } else {
    { "op": "comment", "path": path, "author": author, "text": text }
  }
  div(class="word-composer", [
    if !is_reply {
      @html.label([
        span(interface_label("office.word_paragraph", "Paragraph")),
        @html.select(
          disabled=state.busy,
          attrs=@html.Attrs::build()
            .data_set("testid", "word-paragraph")
            .data_set("i18n-scope", "content"),
          on_change=value => {
            dispatch(OutputAction(SetValue("paragraph", value)))
          },
          paragraphs.mapi((i, para) => {
            let value = json_field_string(para, "path", default="")
            let body = json_field_string(para, "text", default="")
            let snippet = if body.length() > 120 {
              String::from_iter(body.iter().take(120)) + "…"
            } else {
              body
            }
            @html.option(value~, selected=path == value, "\{i+1}. \{snippet}")
          }),
        ),
      ])
    } else {
      @html.nothing
    },
    word_input(
      dispatch,
      state,
      "author",
      interface_label("office.word_author", "Author"),
    ),
    @html.label([
      span(
        if is_reply {
          interface_label("office.word_reply", "Reply")
        } else {
          interface_label("office.word_comment", "Comment")
        },
      ),
      textarea(
        rows=2,
        required=true,
        disabled=state.busy,
        attrs=@html.Attrs::build()
          .data_set("testid", "word-text")
          .data_set("i18n-scope", "content"),
        value=text,
        on_input=value => dispatch(OutputAction(SetValue(key, value))),
        "",
      ),
    ]),
    div(class="word-actions", [
      button(
        class="primary-button",
        disabled=state.busy ||
          state.destination.trim().is_empty() ||
          author.trim().is_empty() ||
          text.trim().is_empty(),
        attrs=@html.Attrs::build().data_set(
          "testid",
          if is_reply {
            "word-send-reply"
          } else {
            "word-comment"
          },
        ),
        on_click=dispatch(OutputAction(Generate(action))),
        if is_reply {
          interface_label("office.word_send_reply", "Add reply")
        } else {
          interface_label("office.word_post", "Add comment")
        },
      ),
      if is_reply {
        button(
          class="secondary-button",
          disabled=state.busy,
          on_click=dispatch(OutputAction(SetValue("reply", ""))),
          interface_label("office.word_cancel", "Cancel"),
        )
      } else {
        @html.nothing
      },
    ]),
  ])
}

///|
fn word_comment_body(comment : Json) -> @rabbita.Html {
  div(
    class="word-message",
    attrs=@html.Attrs::build().data_set("i18n-scope", "content"),
    [
      strong(json_field_string(comment, "author", default="")),
      span(json_field_string(comment, "text", default="")),
    ],
  )
}

///|
fn word_comments(
  dispatch : Dispatch[Msg],
  state : OfficeOutput,
  comments : Array[Json],
  paragraphs : Array[Json],
) -> @rabbita.Html {
  let reply = state.field("reply")
  let blocks : Array[@rabbita.Html] = []
  if reply == "" && !paragraphs.is_empty() {
    blocks.push(word_comment_composer(dispatch, state, paragraphs, ""))
  }
  let replies : Map[String, Array[Json]] = Map([])
  for item in comments {
    let parent = json_field_string(item, "parent_id", default="")
    replies.get_or_init(parent, () => []).push(item)
  }
  for item in replies.get_or_default("", []) {
    let id = json_field_string(item, "id", default="")
    let done = item is { "done": true, .. }
    let op = if done { "reopen" } else { "resolve" }
    blocks.push(
      div(class="word-thread", [
        word_comment_body(item),
        div(
          class="word-replies",
          replies.get_or_default(id, []).map(word_comment_body),
        ),
        div(class="word-actions", [
          if !done && reply != id {
            button(
              class="secondary-button",
              disabled=state.busy,
              attrs=@html.Attrs::build().data_set("testid", "word-reply-" + id),
              on_click=dispatch(OutputAction(SetValue("reply", id))),
              interface_label("office.word_reply", "Reply"),
            )
          } else {
            @html.nothing
          },
          button(
            class="secondary-button",
            disabled=state.busy || state.destination.trim().is_empty(),
            attrs=@html.Attrs::build().data_set(
              "testid",
              "word-" + op + "-" + id,
            ),
            on_click=dispatch(OutputAction(Generate({ "op": op, "id": id }))),
            if done {
              interface_label("office.word_reopen", "Reopen")
            } else {
              interface_label("office.word_resolve", "Resolve")
            },
          ),
        ]),
        if reply == id {
          word_comment_composer(dispatch, state, paragraphs, id)
        } else {
          @html.nothing
        },
      ]),
    )
  }
  div(class="word-comments", blocks)
}

///|
fn word_output_fields(
  dispatch : Dispatch[Msg],
  state : OfficeOutput,
) -> @rabbita.Html {
  let fields = json_field_string_array_items(state.info, "fields")
  let rows = word_template_rows(state, fields)
  let revisions = json_field_json_array_items(state.info, "revisions")
  let comments = json_field_json_array_items(state.info, "comments")
  let paragraphs = json_field_json_array_items(state.info, "paragraphs")
  let modes : Array[(String, String)] = []
  if !fields.is_empty() || !rows.is_empty() {
    modes.push(
      ("template", interface_label("office.word_template", "Template")),
    )
  }
  if !revisions.is_empty() {
    modes.push(("changes", interface_label("office.word_changes", "Changes")))
  }
  if !comments.is_empty() || !paragraphs.is_empty() {
    modes.push(
      ("comments", interface_label("office.word_comments", "Comments")),
    )
  }
  modes.push(("pdf", "PDF"))
  let mode = state.values.get_or_default("mode", modes[0].0)
  div(class="office-output-content word-output", [
    if modes.length() > 1 {
      div(
        class="office-output-options",
        modes.map(pair => {
          let (key, title) = pair
          button(
            class="office-output-choice",
            disabled=state.busy,
            attrs=@html.Attrs::build()
              .aria_pressed((mode == key).to_string())
              .data_set("testid", "word-" + key),
            on_click=dispatch(OutputAction(SetValue("mode", key))),
            title,
          )
        }),
      )
    } else {
      @html.nothing
    },
    match mode {
      "pdf" => output_pdf_fields(dispatch, state)
      "template" => word_template_fields(dispatch, state, fields, rows)
      "changes" => word_changes(dispatch, state, revisions)
      _ => word_comments(dispatch, state, comments, paragraphs)
    },
  ])
}
