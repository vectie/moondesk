///|
struct OfficeOutput {
  path : String
  workspace : String
  digest : String
  info : Json
  names : Json
  values : Map[String, String]
  measures : Array[String]
  destination : String
  busy : Bool
  error : String
  result : String
}

///|
enum OfficeOutputMsg {
  InspectOutput(String)
  CloseOutput
  SetValue(String, String)
  SetValues(Map[String, String])
  SetDestination(String)
  ToggleMeasure(String)
  Generate(Json)
  OutputResponse(Int32, Json)
}

///|
fn OfficeOutput::format(self : OfficeOutput) -> String {
  if self.path.to_lower().has_suffix(".docx") {
    if self.field("mode") == "pdf" {
      "pdf"
    } else {
      "docx"
    }
  } else {
    self.field("format")
  }
}

///|
fn OfficeOutput::field(self : OfficeOutput, key : String) -> String {
  self.values.get(key).unwrap_or("")
}

///|
fn OfficeOutput::inspected(self : OfficeOutput, payload : Json) -> OfficeOutput {
  guard payload
    is { "info": info, "digest": String(digest), "names": names, .. } else {
    return { ..self, busy: false, error: office_output_failure(payload), }
  }
  let columns = json_field_string_array_items(info, "columns")
  let numeric = json_field_string_array_items(info, "numeric")
  let category = columns
    .filter(name => !numeric.contains(name))
    .get(0)
    .unwrap_or(columns.get(0).unwrap_or(""))
  let measures = numeric.filter(name => name != category)
  let values = if self.path.to_lower().has_suffix(".docx") {
    {}
  } else if self.path.to_lower().has_suffix(".pdf") {
    { "format": "pdf", "pages": "1-\{json_field_int(info,"pages",default=1)}" }
  } else if self.path.to_lower().has_suffix(".pptx") {
    { "format": "pdf" }
  } else {
    { "category": category, "chart": "column", "format": "xlsx" }
  }
  let state = {
    ..self,
    info,
    names,
    digest,
    values,
    measures,
    busy: false,
    error: "",
  }
  {
    ..state,
    destination: json_field_string(names, state.format(), default=""),
  }
}

///|
fn OfficeOutput::change(
  self : OfficeOutput,
  key : String,
  value : String,
) -> OfficeOutput {
  let values = self.values.copy()
  values[key] = value
  let measures = if key == "category" {
    self.measures.filter(name => name != value)
  } else {
    self.measures
  }
  let next = { ..self, values, measures, error: "", }
  let destination = if next.format() == self.format() {
    self.destination
  } else if self.destination ==
    json_field_string(self.names, self.format(), default="") {
    json_field_string(self.names, next.format(), default="")
  } else {
    self.destination
    .rev_split_once(".")
    .map(pair => pair.0.to_owned())
    .unwrap_or(self.destination) +
    "." +
    next.format()
  }
  { ..next, destination, }
}

///|
fn office_output_failure(payload : Json) -> String {
  json_field_string(
    payload,
    "error",
    default=interface_label(
      "office.output_failed", "Could not create the file. Try again.",
    ),
  )
}

///|
fn OfficeOutput::body(
  self : OfficeOutput,
  action : Json?,
  sheet : String,
) -> Json {
  let append : Array[Json] = []
  for line in self.field("append").split("\n") {
    let path = line.trim().to_owned()
    if !path.is_empty() {
      append.push({ "path": path, "pages": "all" })
    }
  }
  {
    "operation": if action is None {
      "output-inspect"
    } else {
      "output-create"
    },
    "path": self.path,
    "destination": self.destination,
    "digest": self.digest,
    "sheet": sheet,
    "chinese": @bridge.text(
      @bridge.get(
        @bridge.get(@bridge.global("document"), "documentElement"),
        "lang",
      ),
    ).has_prefix("zh"),
    "title": self.field("title"),
    "chart": self.field("chart"),
    "category": self.field("category"),
    "measures": self.measures,
    "format": self.format(),
    "append": append,
    "pages": self.field("pages"),
    "pivot": self.field("pivot") == "yes",
    "action": action.unwrap_or(Json::null()),
  }
}

///|
fn office_output_action(
  dispatch : Dispatch[Msg],
  msg : OfficeOutputMsg,
  model : Model,
) -> (@rabbita.Cmd, Model) {
  fn set(state : OfficeOutput) -> (@rabbita.Cmd, Model) {
    (@rabbita.none, { ..model, office_output: Some(state), })
  }
  fn request(state : OfficeOutput, body : Json) -> (@rabbita.Cmd, Model) {
    let id = model.output_request + 1
    let cmd = post_workspace_edit(
      @desk.workspace_endpoint_url(state.workspace, "office/save"),
      body,
      result => {
        let payload = match result {
          Ok(value) => value
          Err(_) => Json::object({})
        }
        dispatch(OutputAction(OutputResponse(id, payload)))
      },
    )
    (
      cmd,
      {
        ..model,
        output_request: id,
        office_output: Some({ ..state, busy: true, error: "", }),
      },
    )
  }
  match msg {
    CloseOutput => return (@rabbita.none, { ..model, office_output: None, })
    InspectOutput(sheet) => {
      let path = model.selected_path
      let names = Json::object({})
      let state : OfficeOutput = {
        path,
        workspace: model.selected_workspace_id,
        digest: "",
        info: Json::object({}),
        values: {},
        measures: [],
        names,
        destination: "",
        busy: false,
        error: "",
        result: "",
      }
      return request(state, state.body(None, sheet))
    }
    _ => ()
  }
  guard model.office_output is Some(state) else {
    return (@rabbita.none, model)
  }
  match msg {
    OutputResponse(id, payload) if id == model.output_request && state.busy =>
      if payload is { "output": String(path), .. } {
        (
          fetch_entries_cmd(dispatch, state.workspace, parent_path(state.path)),
          {
            ..model,
            office_output: Some({ ..state, result: path, busy: false, }),
          },
        )
      } else {
        set(state.inspected(payload))
      }
    _ if state.busy => (@rabbita.none, model)
    SetValue(key, value) => set(state.change(key, value))
    SetValues(values) => set({ ..state, values, error: "", })
    SetDestination(destination) => set({ ..state, destination, error: "", })
    ToggleMeasure(name) => {
      let measures = if state.measures.contains(name) {
        state.measures.filter(column => column != name)
      } else {
        state.measures + [name]
      }
      set({ ..state, measures, error: "", })
    }
    Generate(action) => {
      let sheet = json_field_string(state.info, "sheet", default="")
      request(state, state.body(Some(action), sheet))
    }
    _ => (@rabbita.none, model)
  }
}
