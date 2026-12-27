///|
using @html {
  a,
  aside,
  article,
  button,
  code,
  details,
  div,
  h1,
  h2,
  h3,
  header,
  iframe,
  img,
  input,
  li,
  main_,
  p,
  pre,
  section,
  small,
  span,
  strong,
  summary,
  textarea,
  ul,
}

///|
using @rabbita {type Emit}

///|
type Dispatch[A] = Emit[A]

///|
#cfg(target="js")
fn browser_initial_activity() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      let v_params : @bridge.V = @bridge.construct(
        @bridge.global("URLSearchParams"),
        [
          @bridge.alternative(
            @bridge.get(
              @bridge.get(@bridge.global("globalThis"), "location"),
              "search",
            ),
            () => @bridge.value(""),
          ),
        ],
      )
      let v_explicit : @bridge.V = @bridge.call(v_params, "get", [
        @bridge.value("activity"),
      ])
      if @bridge.truth(v_explicit) {
        match
          @bridge.attempt(() => {
            let v_prev : @bridge.V = @bridge.call(
              @bridge.global("JSON"),
              "parse",
              [
                @bridge.alternative(
                  @bridge.method_if(
                    @bridge.get(@bridge.global("globalThis"), "localStorage"),
                    "getItem",
                    [@bridge.value("moondesk.last_context.v1")],
                  ),
                  () => @bridge.value("{}"),
                ),
              ],
            )
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "localStorage"),
              "setItem",
              [
                @bridge.value("moondesk.last_context.v1"),
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  {
                    let object_335 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_335, v_prev,
                    ])
                    |> ignore
                    @bridge.put(object_335, "activity", v_explicit) |> ignore
                    object_335
                  },
                ]),
              ],
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        return v_explicit
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_params, "has", [@bridge.value("workspace")]),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(v_params, "has", [@bridge.value("path")]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_params, "has", [@bridge.value("session")]),
                ),
              )
            },
          ),
        ) {
        match
          @bridge.attempt(() => {
            let v_saved : @bridge.V = @bridge.call(
              @bridge.global("JSON"),
              "parse",
              [
                @bridge.alternative(
                  @bridge.method_if(
                    @bridge.get(@bridge.global("globalThis"), "localStorage"),
                    "getItem",
                    [@bridge.value("moondesk.last_context.v1")],
                  ),
                  () => @bridge.value("{}"),
                ),
              ],
            )
            if @bridge.truth(@bridge.get(v_saved, "activity")) {
              return Some(
                @bridge.invoke(@bridge.global("String"), [
                  @bridge.get(v_saved, "activity"),
                ]),
              )
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
      }
      return @bridge.value("")
    }),
    [],
  ).cast()
}

///|
#cfg(target="js")
fn browser_initial_workspace() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      let v_params : @bridge.V = @bridge.construct(
        @bridge.global("URLSearchParams"),
        [
          @bridge.alternative(
            @bridge.get(
              @bridge.get(@bridge.global("globalThis"), "location"),
              "search",
            ),
            () => @bridge.value(""),
          ),
        ],
      )
      let v_explicit : @bridge.V = @bridge.call(v_params, "get", [
        @bridge.value("workspace"),
      ])
      if @bridge.truth(v_explicit) {
        match
          @bridge.attempt(() => {
            let v_prev : @bridge.V = @bridge.call(
              @bridge.global("JSON"),
              "parse",
              [
                @bridge.alternative(
                  @bridge.method_if(
                    @bridge.get(@bridge.global("globalThis"), "localStorage"),
                    "getItem",
                    [@bridge.value("moondesk.last_context.v1")],
                  ),
                  () => @bridge.value("{}"),
                ),
              ],
            )
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "localStorage"),
              "setItem",
              [
                @bridge.value("moondesk.last_context.v1"),
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  {
                    let object_336 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_336, v_prev,
                    ])
                    |> ignore
                    @bridge.put(object_336, "workspace", v_explicit) |> ignore
                    object_336
                  },
                ]),
              ],
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        return v_explicit
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(v_params, "has", [@bridge.value("workspace")]),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(v_params, "has", [@bridge.value("path")]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(v_params, "has", [@bridge.value("session")]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_params, "has", [@bridge.value("activity")]),
                ),
              )
            },
          ),
        ) {
        match
          @bridge.attempt(() => {
            let v_saved : @bridge.V = @bridge.call(
              @bridge.global("JSON"),
              "parse",
              [
                @bridge.alternative(
                  @bridge.method_if(
                    @bridge.get(@bridge.global("globalThis"), "localStorage"),
                    "getItem",
                    [@bridge.value("moondesk.last_context.v1")],
                  ),
                  () => @bridge.value("{}"),
                ),
              ],
            )
            if @bridge.truth(@bridge.get(v_saved, "workspace")) {
              return Some(
                @bridge.invoke(@bridge.global("String"), [
                  @bridge.get(v_saved, "workspace"),
                ]),
              )
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
      }
      return @bridge.value("")
    }),
    [],
  ).cast()
}

///|
#cfg(target="js")
fn browser_initial_path() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      let v_params : @bridge.V = @bridge.construct(
        @bridge.global("URLSearchParams"),
        [
          @bridge.alternative(
            @bridge.get(
              @bridge.get(@bridge.global("globalThis"), "location"),
              "search",
            ),
            () => @bridge.value(""),
          ),
        ],
      )
      let v_explicit : @bridge.V = @bridge.call(v_params, "get", [
        @bridge.value("path"),
      ])
      if @bridge.truth(v_explicit) {
        match
          @bridge.attempt(() => {
            let v_prev : @bridge.V = @bridge.call(
              @bridge.global("JSON"),
              "parse",
              [
                @bridge.alternative(
                  @bridge.method_if(
                    @bridge.get(@bridge.global("globalThis"), "localStorage"),
                    "getItem",
                    [@bridge.value("moondesk.last_context.v1")],
                  ),
                  () => @bridge.value("{}"),
                ),
              ],
            )
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "localStorage"),
              "setItem",
              [
                @bridge.value("moondesk.last_context.v1"),
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  {
                    let object_331 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_331, v_prev,
                    ])
                    |> ignore
                    @bridge.put(object_331, "path", v_explicit) |> ignore
                    object_331
                  },
                ]),
              ],
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        return v_explicit
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(v_params, "has", [@bridge.value("workspace")]),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(v_params, "has", [@bridge.value("path")]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(v_params, "has", [@bridge.value("session")]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_params, "has", [@bridge.value("activity")]),
                ),
              )
            },
          ),
        ) {
        match
          @bridge.attempt(() => {
            let v_saved : @bridge.V = @bridge.call(
              @bridge.global("JSON"),
              "parse",
              [
                @bridge.alternative(
                  @bridge.method_if(
                    @bridge.get(@bridge.global("globalThis"), "localStorage"),
                    "getItem",
                    [@bridge.value("moondesk.last_context.v1")],
                  ),
                  () => @bridge.value("{}"),
                ),
              ],
            )
            if @bridge.truth(@bridge.get(v_saved, "path")) {
              return Some(
                @bridge.invoke(@bridge.global("String"), [
                  @bridge.get(v_saved, "path"),
                ]),
              )
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
      }
      return @bridge.value("")
    }),
    [],
  ).cast()
}

///|
#cfg(target="js")
fn browser_initial_mooncode_session() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      let v_params : @bridge.V = @bridge.construct(
        @bridge.global("URLSearchParams"),
        [
          @bridge.alternative(
            @bridge.get(
              @bridge.get(@bridge.global("globalThis"), "location"),
              "search",
            ),
            () => @bridge.value(""),
          ),
        ],
      )
      let v_explicit : @bridge.V = @bridge.call(v_params, "get", [
        @bridge.value("session"),
      ])
      if @bridge.truth(v_explicit) {
        return v_explicit
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(v_params, "has", [@bridge.value("workspace")]),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(v_params, "has", [@bridge.value("path")]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(v_params, "has", [@bridge.value("session")]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_params, "has", [@bridge.value("activity")]),
                ),
              )
            },
          ),
        ) {
        match
          @bridge.attempt(() => {
            let v_saved : @bridge.V = @bridge.call(
              @bridge.global("JSON"),
              "parse",
              [
                @bridge.alternative(
                  @bridge.method_if(
                    @bridge.get(@bridge.global("globalThis"), "localStorage"),
                    "getItem",
                    [@bridge.value("moondesk.last_context.v1")],
                  ),
                  () => @bridge.value("{}"),
                ),
              ],
            )
            if @bridge.truth(@bridge.get(v_saved, "session")) {
              return Some(
                @bridge.invoke(@bridge.global("String"), [
                  @bridge.get(v_saved, "session"),
                ]),
              )
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
      }
      return @bridge.value("")
    }),
    [],
  ).cast()
}

///|
#cfg(target="js")
fn browser_set_activity(slug : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_slug : @bridge.V) => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.global("globalThis"), "location"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(@bridge.global("globalThis"), "history"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "location"),
            "href",
          ),
        ])
        @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
          @bridge.value("activity"),
          v_slug,
        ])
        |> ignore
        if slug == "flow" {
          @bridge.call(@bridge.get(v_url, "searchParams"), "delete", [
            @bridge.value("path"),
          ])
          |> ignore
        }
        @bridge.call(
          @bridge.get(@bridge.global("globalThis"), "history"),
          "replaceState",
          [
            @bridge.null_value,
            @bridge.value(""),
            @bridge.call(v_url, "toString", []),
          ],
        )
        |> ignore
        match
          @bridge.attempt(() => {
            let v_prev : @bridge.V = @bridge.call(
              @bridge.global("JSON"),
              "parse",
              [
                @bridge.alternative(
                  @bridge.method_if(
                    @bridge.get(@bridge.global("globalThis"), "localStorage"),
                    "getItem",
                    [@bridge.value("moondesk.last_context.v1")],
                  ),
                  () => @bridge.value("{}"),
                ),
              ],
            )
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "localStorage"),
              "setItem",
              [
                @bridge.value("moondesk.last_context.v1"),
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  {
                    let object_410 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_410, v_prev,
                    ])
                    |> ignore
                    @bridge.put(
                      object_410,
                      "activity",
                      @bridge.invoke(@bridge.global("String"), [
                        @bridge.alternative(v_slug, () => @bridge.value("")),
                      ]),
                    )
                    |> ignore
                    object_410
                  },
                ]),
              ],
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        @bridge.missing
      }),
      [@bridge.value(slug)],
    ),
  )
}

///|
#cfg(target="js")
fn browser_set_mooncode_context(
  workspace_id : String,
  session_id : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_workspace_id : @bridge.V, v_session_id : @bridge.V) => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.global("globalThis"), "location"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(@bridge.global("globalThis"), "history"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "location"),
            "href",
          ),
        ])
        if @bridge.truth(v_workspace_id) {
          @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
            @bridge.value("workspace"),
            v_workspace_id,
          ])
          |> ignore
        } else {
          @bridge.call(@bridge.get(v_url, "searchParams"), "delete", [
            @bridge.value("workspace"),
          ])
          |> ignore
        }
        if @bridge.truth(v_session_id) {
          @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
            @bridge.value("session"),
            v_session_id,
          ])
          |> ignore
        } else {
          @bridge.call(@bridge.get(v_url, "searchParams"), "delete", [
            @bridge.value("session"),
          ])
          |> ignore
        }
        @bridge.call(
          @bridge.get(@bridge.global("globalThis"), "history"),
          "replaceState",
          [
            @bridge.null_value,
            @bridge.value(""),
            @bridge.call(v_url, "toString", []),
          ],
        )
        |> ignore
        match
          @bridge.attempt(() => {
            let v_prev : @bridge.V = @bridge.call(
              @bridge.global("JSON"),
              "parse",
              [
                @bridge.alternative(
                  @bridge.method_if(
                    @bridge.get(@bridge.global("globalThis"), "localStorage"),
                    "getItem",
                    [@bridge.value("moondesk.last_context.v1")],
                  ),
                  () => @bridge.value("{}"),
                ),
              ],
            )
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "localStorage"),
              "setItem",
              [
                @bridge.value("moondesk.last_context.v1"),
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  {
                    let object_602 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_602, v_prev,
                    ])
                    |> ignore
                    @bridge.put(
                      object_602,
                      "workspace",
                      @bridge.invoke(@bridge.global("String"), [
                        @bridge.alternative(v_workspace_id, () => {
                          @bridge.value("")
                        }),
                      ]),
                    )
                    |> ignore
                    @bridge.put(
                      object_602,
                      "session",
                      @bridge.invoke(@bridge.global("String"), [
                        @bridge.alternative(v_session_id, () => {
                          @bridge.value("")
                        }),
                      ]),
                    )
                    |> ignore
                    object_602
                  },
                ]),
              ],
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        @bridge.missing
      }),
      [@bridge.value(workspace_id), @bridge.value(session_id)],
    ),
  )
}

///|
#cfg(target="js")
fn browser_set_workspace_context(workspace_id : String, path : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_workspace_id : @bridge.V, v_path : @bridge.V) => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.global("globalThis"), "location"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(@bridge.global("globalThis"), "history"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "location"),
            "href",
          ),
        ])
        if @bridge.truth(v_workspace_id) {
          @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
            @bridge.value("workspace"),
            v_workspace_id,
          ])
          |> ignore
        } else {
          @bridge.call(@bridge.get(v_url, "searchParams"), "delete", [
            @bridge.value("workspace"),
          ])
          |> ignore
        }
        if @bridge.truth(v_path) {
          @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
            @bridge.value("path"),
            v_path,
          ])
          |> ignore
        } else {
          @bridge.call(@bridge.get(v_url, "searchParams"), "delete", [
            @bridge.value("path"),
          ])
          |> ignore
        }
        @bridge.call(
          @bridge.get(@bridge.global("globalThis"), "history"),
          "replaceState",
          [
            @bridge.null_value,
            @bridge.value(""),
            @bridge.call(v_url, "toString", []),
          ],
        )
        |> ignore
        match
          @bridge.attempt(() => {
            let v_prev : @bridge.V = @bridge.call(
              @bridge.global("JSON"),
              "parse",
              [
                @bridge.alternative(
                  @bridge.method_if(
                    @bridge.get(@bridge.global("globalThis"), "localStorage"),
                    "getItem",
                    [@bridge.value("moondesk.last_context.v1")],
                  ),
                  () => @bridge.value("{}"),
                ),
              ],
            )
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "localStorage"),
              "setItem",
              [
                @bridge.value("moondesk.last_context.v1"),
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  {
                    let object_581 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_581, v_prev,
                    ])
                    |> ignore
                    @bridge.put(
                      object_581,
                      "workspace",
                      @bridge.invoke(@bridge.global("String"), [
                        @bridge.alternative(v_workspace_id, () => {
                          @bridge.value("")
                        }),
                      ]),
                    )
                    |> ignore
                    @bridge.put(
                      object_581,
                      "path",
                      @bridge.invoke(@bridge.global("String"), [
                        @bridge.alternative(v_path, () => @bridge.value("")),
                      ]),
                    )
                    |> ignore
                    object_581
                  },
                ]),
              ],
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        @bridge.missing
      }),
      [@bridge.value(workspace_id), @bridge.value(path)],
    ),
  )
}

///|
priv struct AppModel {
  state : Model
  paint : Int32
  parts : CodePaint
}

///|
// The rail and transcript follow the selected stream. The workspace overlay
// also owns recent task order. The composer always uses the current draft.
priv struct CodePaint {
  shell : Int32
  overlay : Int32
  session : Int32
}

///|
fn CodePaint::initial() -> CodePaint {
  { shell: 0, overlay: 0, session: 0, }
}

///|
fn CodePaint::advance(
  self : CodePaint,
  before : Model,
  msg : Msg,
  after : Model,
) -> CodePaint {
  if before.workspace_mode == MoonCode &&
    after.workspace_mode == MoonCode &&
    !work_handoff_active(before) &&
    !work_handoff_active(after) &&
    before.selected_workspace_id == after.selected_workspace_id &&
    before.selected_mooncode_session_id == after.selected_mooncode_session_id {
    match msg {
      SetMoonCodePrompt(_) => return self
      LoadedMoonCodeWatch(_, _, Snapshot(..)) =>
        return {
          ..self,
          session: self.session + 1,
          overlay: if same_watched_workspace_tasks(before, after) {
            self.overlay
          } else {
            self.overlay + 1
          },
        }
      _ => ()
    }
  }
  // Unknown actions, including navigation and editor changes, repaint all.
  {
    shell: self.shell + 1,
    overlay: self.overlay + 1,
    session: self.session + 1,
  }
}

///|
fn code_panel(
  model : Model,
  revision : Int32,
  render : (Model) -> @rabbita.Html,
) -> @rabbita.Html {
  @html.memo_by(model, render, by=fn(_) { revision })
}

///|
impl Eq for AppModel with fn equal(_, _) {
  false
}

///|
// The live textarea already contains the edit. Keep every revision in the
// model (including edits while a send is pending), but only repaint when the
// controls around the field change. All other actions invalidate by default.
fn mooncode_needs_paint(before : Model, msg : Msg, after : Model) -> Bool {
  guard before.workspace_mode == MoonCode && !work_handoff_active(before) else {
    return true
  }
  match msg {
    SetMoonCodePrompt(_) =>
      before.mooncode_composer_status != after.mooncode_composer_status ||
      before.mooncode_new_chat_active != after.mooncode_new_chat_active ||
      before.mooncode_prompt.is_empty() != after.mooncode_prompt.is_empty() ||
      before.mooncode_prompt.trim().is_empty() !=
      after.mooncode_prompt.trim().is_empty()
    RefreshMoonCodeMetadata(_)
    | ResumeMoonCodeWatch(_, _)
    | LoadedMoonCodeWatch(_, _, Heartbeat(..) | Duplicate(..)) => false
    _ => true
  }
}

///|
fn main {
  let app = @rabbita.new(() => {
    let (model, dispatch) = @rabbita.create_state_with_init(
      init=dispatch => {
        (
          AppModel::{
            state: init_model(),
            paint: 0,
            parts: CodePaint::initial(),
          },
          @rabbita.delay(dispatch(Bootstrap), 0),
        )
      },
      update=(model, msg, dispatch) => {
        let (cmd, next) = update(dispatch, msg, model.state)
        let (paint, parts) = if mooncode_needs_paint(model.state, msg, next) {
          (model.paint + 1, model.parts.advance(model.state, msg, next))
        } else {
          (model.paint, model.parts)
        }
        (AppModel::{ state: next, paint, parts, }, cmd)
      },
    )
    model.map(model => {
      @html.memo_by(
        model.state,
        fn(state) { render_app(dispatch, state, parts=model.parts) },
        by=fn(_) { model.paint },
      )
    })
  })
  app.mount("app")
}
