///|
/// ui/rabbita-desk/mooncode-knowledge-runtime.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_escape : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_knowledge_embedding_settings : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_capture_knowledge_draft : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_knowledge : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_knowledge_actions : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_knowledge_action : Ref[@bridge.V] = Ref(@bridge.missing)
  v_render_knowledge_embedding_settings.val = @bridge.value((
    v_state : @bridge.V,
  ) => {
    let v_config : @bridge.V = @bridge.alternative(
      @bridge.get(@bridge.get(v_state, "data"), "embeddings"),
      () => @bridge.object([]),
    )
    return @bridge.value(
      "<details class=\"coding-setup-embedding-settings\"><summary>Semantic search " +
      @bridge.text(
        if @bridge.truth(@bridge.get(v_config, "configured")) {
          @bridge.value("· Provider configured")
        } else {
          @bridge.value("· Optional")
        },
      ) +
      "</summary><p>Connect an OpenAI-compatible embeddings endpoint to combine phrase matching with semantic similarity. Re-extract or save sources after configuring or changing the model. This embedding connection is shared by books using this MoonSuite.</p><div class=\"coding-setup-preset-form\"><label>Embeddings endpoint<input type=\"url\" name=\"knowledge-embedding-url\" value=\"" +
      @bridge.text(
        @bridge.invoke(v_escape.val, [
          @bridge.alternative(@bridge.get(v_config, "url"), () => {
            @bridge.value("")
          }),
        ]),
      ) +
      "\" placeholder=\"https://example.com/v1/embeddings\"></label><label>Embedding model<input name=\"knowledge-embedding-model\" value=\"" +
      @bridge.text(
        @bridge.invoke(v_escape.val, [
          @bridge.alternative(@bridge.get(v_config, "model"), () => {
            @bridge.value("")
          }),
        ]),
      ) +
      "\" placeholder=\"embedding-model\"></label><label>API token (optional)<input type=\"password\" name=\"knowledge-embedding-token\" autocomplete=\"new-password\" placeholder=\"" +
      @bridge.text(
        if @bridge.truth(@bridge.get(v_config, "has_token")) {
          @bridge.value("Saved token — leave blank to keep")
        } else {
          @bridge.value("Optional API token")
        },
      ) +
      "\"></label><button type=\"button\" data-action=\"knowledge-save-embeddings\">Save embedding connection</button></div><p class=\"coding-setup-hint\">Clear the endpoint to use text search only. Indexing and semantic queries send searchable text to this provider.</p></details>",
    )
  })
  v_capture_knowledge_draft.val = @bridge.value((v_state : @bridge.V) => {
    let v_title : @bridge.V = @bridge.call(
      @bridge.get(v_state, "root"),
      "querySelector",
      [@bridge.value("[name=\"knowledge-title\"]")],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_title))) {
      return @bridge.missing
    }
    @bridge.put(
      v_state,
      "knowledgeDraft",
      {
        let object_1631 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_1631,
          @bridge.get(v_state, "knowledgeDraft"),
        ])
        |> ignore
        @bridge.put(object_1631, "title", @bridge.get(v_title, "value"))
        |> ignore
        @bridge.put(
          object_1631,
          "path",
          @bridge.get(
            @bridge.call(@bridge.get(v_state, "root"), "querySelector", [
              @bridge.value("[name=\"knowledge-path\"]"),
            ]),
            "value",
          ),
        )
        |> ignore
        @bridge.put(
          object_1631,
          "extracted_text",
          @bridge.get(
            @bridge.call(@bridge.get(v_state, "root"), "querySelector", [
              @bridge.value("[name=\"knowledge-text\"]"),
            ]),
            "value",
          ),
        )
        |> ignore
        object_1631
      },
    )
    |> ignore
    @bridge.missing
  })
  v_render_knowledge.val = @bridge.value((v_state : @bridge.V) => {
    let v_records : @bridge.V = @bridge.alternative(
      @bridge.get(@bridge.get(v_state, "data"), "knowledge"),
      () => @bridge.list([]),
    )
    let v_draft : @bridge.V = @bridge.alternative(
      @bridge.get(v_state, "knowledgeDraft"),
      () => @bridge.object([]),
    )
    let v_raw : @bridge.V = if @bridge.truth(@bridge.get(v_draft, "path")) {
      @bridge.value(
        "/api/workspaces/" +
        @bridge.text(
          @bridge.invoke(@bridge.global("encodeURIComponent"), [
            @bridge.get(v_state, "workspaceId"),
          ]),
        ) +
        "/raw?path=" +
        @bridge.text(
          @bridge.invoke(@bridge.global("encodeURIComponent"), [
            @bridge.get(v_draft, "path"),
          ]),
        ) +
        "",
      )
    } else {
      @bridge.value("")
    }
    let v_retrieval : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_state, "knowledgeRetrieval"),
            @bridge.value("hybrid"),
          ),
        ),
      ) {
      @bridge.value(
        "Last search combined semantic similarity and text matches.",
      )
    } else if @bridge.truth(
        @bridge.get(
          @bridge.get(@bridge.get(v_state, "data"), "embeddings"),
          "configured",
        ),
      ) {
      @bridge.value(
        "Embedding provider configured. Sources need a saved semantic index before hybrid search is available.",
      )
    } else {
      @bridge.value("Ranked text retrieval · Embeddings are not configured.")
    }
    return @bridge.value(
      "<div class=\"coding-setup-skill-grid" +
      @bridge.text(
        if @bridge.truth(@bridge.get(v_records, "length")) {
          @bridge.value("")
        } else {
          @bridge.value(" knowledge-empty")
        },
      ) +
      "\"><aside aria-label=\"Knowledge sources\"><button type=\"button\" data-action=\"knowledge-new\">Add source</button>\n    " +
      @bridge.text(
        @bridge.call(
          @bridge.call(v_records, "map", [
            @bridge.value((v_record : @bridge.V, v_index : @bridge.V) => {
              @bridge.value(
                "<button type=\"button\" class=\"coding-setup-skill\" data-action=\"knowledge-select\" data-index=\"" +
                @bridge.text(v_index) +
                "\"><span data-i18n-scope=\"content\">" +
                @bridge.text(
                  @bridge.invoke(v_escape.val, [@bridge.get(v_record, "title")]),
                ) +
                "</span><small><span>" +
                @bridge.text(
                  @bridge.alternative(
                    @bridge.get(@bridge.get(v_record, "chunks"), "length"),
                    () => @bridge.value(0),
                  ),
                ) +
                " passages</span>" +
                @bridge.text(
                  if @bridge.truth(@bridge.get(v_record, "embedding_key")) {
                    @bridge.value(" · <span>Semantic index</span>")
                  } else {
                    @bridge.value("")
                  },
                ) +
                "" +
                @bridge.text(
                  if @bridge.truth(@bridge.get(v_record, "enabled")) {
                    @bridge.value("")
                  } else {
                    @bridge.value(" · <span>Paused</span>")
                  },
                ) +
                "</small></button>",
              )
            }),
          ]),
          "join",
          [@bridge.value("")],
        ),
      ) +
      "</aside>\n    <div><label>Source title<input name=\"knowledge-title\" value=\"" +
      @bridge.text(
        @bridge.invoke(v_escape.val, [
          @bridge.alternative(@bridge.get(v_draft, "title"), () => {
            @bridge.value("")
          }),
        ]),
      ) +
      "\" placeholder=\"Architecture notes\"></label>\n    <label>File in this book<input name=\"knowledge-path\" value=\"" +
      @bridge.text(
        @bridge.invoke(v_escape.val, [
          @bridge.alternative(@bridge.get(v_draft, "path"), () => {
            @bridge.value("")
          }),
        ]),
      ) +
      "\" placeholder=\"docs/architecture.md\"></label>\n    <div class=\"coding-setup-actions\"><button type=\"button\" data-action=\"knowledge-index\">Extract from file</button>" +
      @bridge.text(
        if @bridge.truth(v_raw) {
          @bridge.value(
            "<a href=\"" +
            @bridge.text(@bridge.invoke(v_escape.val, [v_raw])) +
            "\" target=\"_blank\" rel=\"noopener\">Open original</a>",
          )
        } else {
          @bridge.value("")
        },
      ) +
      "</div>\n    <label>Searchable text<textarea name=\"knowledge-text\" rows=\"7\">" +
      @bridge.text(
        @bridge.invoke(v_escape.val, [
          @bridge.alternative(@bridge.get(v_draft, "extracted_text"), () => {
            @bridge.value("")
          }),
        ]),
      ) +
      "</textarea></label>\n    <div class=\"coding-setup-actions\"><button type=\"button\" data-action=\"knowledge-save\">Save searchable text</button>" +
      @bridge.text(
        if @bridge.truth(@bridge.get(v_draft, "id")) {
          @bridge.value(
            "<button type=\"button\" data-action=\"knowledge-remove\">Remove from library</button>",
          )
        } else {
          @bridge.value("")
        },
      ) +
      "</div>\n    <details class=\"coding-setup-help\"><summary>About this source</summary><p>Editing searchable text does not change the original file. Re-extract after the original changes.</p></details></div></div>\n    <hr><label>Find a passage<input name=\"knowledge-query\" value=\"" +
      @bridge.text(
        @bridge.invoke(v_escape.val, [
          @bridge.alternative(@bridge.get(v_state, "knowledgeQuery"), () => {
            @bridge.value("")
          }),
        ]),
      ) +
      "\" placeholder=\"How does authentication work?\"></label>\n    <button type=\"button\" data-action=\"knowledge-search\">Search library</button><details class=\"coding-setup-help\"><summary>Search method</summary><p>" +
      @bridge.text(@bridge.invoke(v_escape.val, [v_retrieval])) +
      "</p></details>\n    <div>" +
      @bridge.text(
        @bridge.call(
          @bridge.call(
            @bridge.alternative(@bridge.get(v_state, "knowledgeHits"), () => {
              @bridge.list([])
            }),
            "map",
            [
              @bridge.value((v_hit : @bridge.V, v_index : @bridge.V) => {
                @bridge.value(
                  "<article class=\"coding-setup-knowledge-hit\"><strong>" +
                  @bridge.text(
                    @bridge.invoke(v_escape.val, [
                      @bridge.get(v_hit, "citation"),
                    ]),
                  ) +
                  "</strong><p>" +
                  @bridge.text(
                    @bridge.invoke(v_escape.val, [@bridge.get(v_hit, "path")]),
                  ) +
                  "</p><pre>" +
                  @bridge.text(
                    @bridge.invoke(v_escape.val, [@bridge.get(v_hit, "text")]),
                  ) +
                  "</pre><button type=\"button\" data-action=\"knowledge-context\" data-index=\"" +
                  @bridge.text(v_index) +
                  "\">Add passage to conversation</button></article>",
                )
              }),
            ],
          ),
          "join",
          [@bridge.value("")],
        ),
      ) +
      "</div>",
    )
  })
  // Keep empty operations unavailable while preserving the draft and focus.
  v_sync_knowledge_actions.val = @bridge.value((v_root : @bridge.V) => {
    for
      item_4876 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("knowledge-index"),
            @bridge.value("knowledge-path"),
          ]),
          @bridge.list([
            @bridge.value("knowledge-save"),
            @bridge.value("knowledge-text"),
          ]),
          @bridge.list([
            @bridge.value("knowledge-search"),
            @bridge.value("knowledge-query"),
          ]),
        ]),
      ) {
      let group_4887 : @bridge.V = item_4876
      let v_action : @bridge.V = @bridge.get(group_4887, "0")
      let v_field : @bridge.V = @bridge.get(group_4887, "1")
      let v_button : @bridge.V = @bridge.call(v_root, "querySelector", [
        @bridge.value("[data-action=\"" + @bridge.text(v_action) + "\"]"),
      ])
      let v_input : @bridge.V = @bridge.call(v_root, "querySelector", [
        @bridge.value("[name=\"" + @bridge.text(v_field) + "\"]"),
      ])
      if @bridge.truth(@bridge.and_then(v_button, () => v_input)) {
        @bridge.put(
          v_button,
          "disabled",
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.get(v_input, "value"), "trim", []),
            ),
          ),
        )
        |> ignore
      }
    }
    @bridge.missing
  })
  v_knowledge_action.val = @bridge.value((
    v_state : @bridge.V,
    v_button : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_workspace_id : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_action : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_index : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_response : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_result : Ref[@bridge.V] = Ref(@bridge.missing)
      v_workspace_id.val = @bridge.get(v_state, "workspaceId")
      v_action.val = @bridge.get(@bridge.get(v_button, "dataset"), "action")
      v_index.val = @bridge.checked_invoke(@bridge.global("Number"), [
        @bridge.get(@bridge.get(v_button, "dataset"), "index"),
      ])
      let v_records : @bridge.V = @bridge.alternative(
        @bridge.get(@bridge.get(v_state, "data"), "knowledge"),
        () => @bridge.list([]),
      )
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              v_action.val,
              @bridge.value("knowledge-save-embeddings"),
            ),
          ),
        ) {
        let v_get : @bridge.V = @bridge.value((v_name : @bridge.V) => {
          @bridge.get(
            @bridge.call(@bridge.get(v_state, "root"), "querySelector", [
              @bridge.value("[name=\"" + @bridge.text(v_name) + "\"]"),
            ]),
            "value",
          )
        })
        let v_response : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.global("fetch"), [
            @bridge.value(
              "/api/mooncode/setup/" +
              @bridge.text(
                @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
                  v_workspace_id.val,
                ]),
              ) +
              "",
            ),
            @bridge.object([
              ("method", @bridge.value("POST")),
              (
                "headers",
                @bridge.object([
                  ("Content-Type", @bridge.value("application/json")),
                ]),
              ),
              (
                "body",
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  @bridge.object([
                    ("action", @bridge.value("save-embeddings")),
                    (
                      "url",
                      @bridge.checked_invoke(v_get, [
                        @bridge.value("knowledge-embedding-url"),
                      ]),
                    ),
                    (
                      "model",
                      @bridge.checked_invoke(v_get, [
                        @bridge.value("knowledge-embedding-model"),
                      ]),
                    ),
                    (
                      "token",
                      @bridge.checked_invoke(v_get, [
                        @bridge.value("knowledge-embedding-token"),
                      ]),
                    ),
                  ]),
                ]),
              ),
            ]),
          ]),
        )
        let v_result : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_response, "json", []),
        )
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
          ) {
          return @bridge.invalid(
            @bridge.checked_construct(@bridge.global("Error"), [
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(
                        @bridge.kind(@bridge.get(v_result, "error")),
                      ),
                      @bridge.value("string"),
                    ),
                  ),
                ) {
                @bridge.get(v_result, "error")
              } else {
                @bridge.alternative(@bridge.get(v_result, "message"), () => {
                  @bridge.value("Could not save embedding configuration.")
                })
              },
            ]),
          )
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                v_workspace_id.val,
                @bridge.get(v_state, "workspaceId"),
              ),
            ),
          ) {
          return @bridge.value("")
        }
        @bridge.put(v_state, "data", v_result) |> ignore
        return if @bridge.truth(
            @bridge.get(@bridge.get(v_result, "embeddings"), "configured"),
          ) {
          @bridge.value(
            "Embedding provider saved. Re-extract or save sources to build their semantic index.",
          )
        } else {
          @bridge.value(
            "Semantic search disabled; text search remains available.",
          )
        }
      }
      let v_draft : @bridge.V = @bridge.alternative(
        @bridge.get(v_state, "knowledgeDraft"),
        () => @bridge.object([]),
      )
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(v_action.val, @bridge.value("knowledge-new")),
          ),
        ) {
        @bridge.put(v_state, "knowledgeDraft", @bridge.object([])) |> ignore
        return @bridge.value("Add a file path or paste reference text.")
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(v_action.val, @bridge.value("knowledge-select")),
          ),
        ) {
        @bridge.put(
          v_state,
          "knowledgeDraft",
          @bridge.checked_invoke(@bridge.global("structuredClone"), [
            @bridge.get(v_records, @bridge.text(v_index.val)),
          ]),
        )
        |> ignore
        return @bridge.value("")
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(v_action.val, @bridge.value("knowledge-context")),
          ),
        ) {
        let v_hit : @bridge.V = @bridge.get(
          @bridge.get(v_state, "knowledgeHits"),
          @bridge.text(v_index.val),
        )
        @bridge.checked_call(@bridge.global("globalThis"), "dispatchEvent", [
          @bridge.checked_construct(@bridge.global("CustomEvent"), [
            @bridge.value("moondesk:add-context"),
            @bridge.object([
              (
                "detail",
                @bridge.object([
                  ("kind", @bridge.value("knowledge")),
                  ("label", @bridge.get(v_hit, "citation")),
                  (
                    "text",
                    @bridge.value(
                      "" +
                      @bridge.text(@bridge.get(v_hit, "citation")) +
                      "\nSource: " +
                      @bridge.text(@bridge.get(v_hit, "path")) +
                      "\n" +
                      @bridge.text(@bridge.get(v_hit, "text")) +
                      "",
                    ),
                  ),
                  ("path", @bridge.get(v_hit, "path")),
                  ("workspaceId", @bridge.get(v_state, "workspaceId")),
                ]),
              ),
            ]),
          ]),
        ])
        |> ignore
        return @bridge.value("Passage added with its source citation.")
      }
      let v_payload : @bridge.V = if @bridge.truth(
          @bridge.value(
            @bridge.equal(v_action.val, @bridge.value("knowledge-search")),
          ),
        ) {
        @bridge.object([
          ("action", @bridge.value("search")),
          (
            "query",
            @bridge.get(
              @bridge.checked_call(
                @bridge.get(v_state, "root"),
                "querySelector",
                [@bridge.value("[name=\"knowledge-query\"]")],
              ),
              "value",
            ),
          ),
        ])
      } else {
        @bridge.object([
          (
            "action",
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_action.val, @bridge.value("knowledge-index")),
                ),
              ) {
              @bridge.value("index")
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_action.val, @bridge.value("knowledge-remove")),
                ),
              ) {
              @bridge.value("remove")
            } else {
              @bridge.value("save-text")
            },
          ),
          (
            "id",
            @bridge.alternative(@bridge.get(v_draft, "id"), () => {
              @bridge.value("")
            }),
          ),
          (
            "title",
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_draft, "title"), () => {
                @bridge.get(v_draft, "path")
              }),
              () => @bridge.value("Reference"),
            ),
          ),
          (
            "path",
            @bridge.alternative(@bridge.get(v_draft, "path"), () => {
              @bridge.value("")
            }),
          ),
          (
            "text",
            @bridge.alternative(@bridge.get(v_draft, "extracted_text"), () => {
              @bridge.value("")
            }),
          ),
          ("enabled", @bridge.value(true)),
        ])
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_payload, "action"),
              @bridge.value("search"),
            ),
          ),
        ) {
        @bridge.put(v_state, "knowledgeQuery", @bridge.get(v_payload, "query"))
        |> ignore
      }
      v_response.val = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          @bridge.value(
            "/api/mooncode/knowledge/" +
            @bridge.text(
              @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
                @bridge.get(v_state, "workspaceId"),
              ]),
            ) +
            "",
          ),
          @bridge.object([
            ("method", @bridge.value("POST")),
            (
              "headers",
              @bridge.object([
                ("Content-Type", @bridge.value("application/json")),
              ]),
            ),
            (
              "body",
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_payload,
              ]),
            ),
          ]),
        ]),
      )
      v_result.val = @bridge.resolve(
        @bridge.checked_call(v_response.val, "json", []),
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_response.val, "ok"))),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(
                      @bridge.kind(@bridge.get(v_result.val, "error")),
                    ),
                    @bridge.value("string"),
                  ),
                ),
              ) {
              @bridge.get(v_result.val, "error")
            } else {
              @bridge.alternative(@bridge.get(v_result.val, "message"), () => {
                @bridge.value("Could not update the knowledge library.")
              })
            },
          ]),
        )
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_state, "workspaceId"),
              v_workspace_id.val,
            ),
          ),
        ) {
        return @bridge.value("")
      }
      if @bridge.truth(@bridge.get(v_result.val, "hits")) {
        @bridge.put(v_state, "knowledgeHits", @bridge.get(v_result.val, "hits"))
        |> ignore
        @bridge.put(
          v_state,
          "knowledgeRetrieval",
          @bridge.get(v_result.val, "retrieval"),
        )
        |> ignore
        return if @bridge.truth(@bridge.get(v_result.val, "semantic_error")) {
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_result.val, "semantic_error")) +
            ". Showing text matches.",
          )
        } else if @bridge.truth(
            @bridge.get(@bridge.get(v_result.val, "hits"), "length"),
          ) {
          @bridge.value(
            "Found " +
            @bridge.text(
              @bridge.get(@bridge.get(v_result.val, "hits"), "length"),
            ) +
            " passages using " +
            @bridge.text(
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_result.val, "retrieval"),
                      @bridge.value("hybrid"),
                    ),
                  ),
                ) {
                @bridge.value("hybrid semantic and text")
              } else {
                @bridge.value("ranked text")
              },
            ) +
            " search.",
          )
        } else {
          @bridge.value(
            "No matching passages. Try a phrase used in your sources.",
          )
        }
      }
      @bridge.put(
        @bridge.get(v_state, "data"),
        "knowledge",
        @bridge.get(v_result.val, "records"),
      )
      |> ignore
      @bridge.put(
        v_state,
        "knowledgeDraft",
        @bridge.alternative(
          @bridge.checked_call(@bridge.get(v_result.val, "records"), "find", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.alternative(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "id"),
                    @bridge.get(v_draft, "id"),
                  ),
                ),
                () => {
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_item, "path"),
                        @bridge.get(v_draft, "path"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_item, "title"),
                          @bridge.get(v_payload, "title"),
                        ),
                      )
                    },
                  )
                },
              )
            }),
          ]),
          () => @bridge.object([]),
        ),
      )
      |> ignore
      if @bridge.truth(
          @bridge.get(@bridge.get(v_state, "knowledgeDraft"), "semantic_error"),
        ) {
        return @bridge.value(
          "Text saved. " +
          @bridge.text(
            @bridge.get(
              @bridge.get(v_state, "knowledgeDraft"),
              "semantic_error",
            ),
          ) +
          "",
        )
      }
      return if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_payload, "action"),
              @bridge.value("remove"),
            ),
          ),
        ) {
        @bridge.value("Source removed from the library.")
      } else {
        @bridge.value(
          "Knowledge source saved and available to coding conversations.",
        )
      }
    })
  })
  v_escape.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.or_else(v_value, () => @bridge.value("")),
      ]),
      "replace",
      [
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("[&<>\"']"),
          @bridge.value("g"),
        ]),
        @bridge.value((v_c : @bridge.V) => {
          @bridge.get(
            @bridge.object([
              ("&", @bridge.value("&amp;")),
              ("<", @bridge.value("&lt;")),
              (">", @bridge.value("&gt;")),
              ("\"", @bridge.value("&quot;")),
              ("'", @bridge.value("&#39;")),
            ]),
            @bridge.text(v_c),
          )
        }),
      ],
    )
  })
  @bridge.object([
    (
      "renderKnowledgeEmbeddingSettings",
      v_render_knowledge_embedding_settings.val,
    ),
    ("captureKnowledgeDraft", v_capture_knowledge_draft.val),
    ("renderKnowledge", v_render_knowledge.val),
    ("syncKnowledgeActions", v_sync_knowledge_actions.val),
    ("knowledgeAction", v_knowledge_action.val),
  ])
}
