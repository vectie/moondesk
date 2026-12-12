///|
async fn route_workspace_api(
  workspace_root : String,
  segments : Array[String],
  method_ : @http.RequestMethod,
  request_path : String,
  body : &@io.Reader,
  conn : @http.ServerConnection,
  active_root? : Ref[String],
) -> Bool {
  match segments {
    ["api", "document-calendar"] => {
      if method_ == Post {
        handle_save_document_calendar(workspace_root, body, method_, conn)
      } else if method_ == Get || method_ == Head {
        handle_document_calendar(workspace_root, request_path, method_, conn)
      } else {
        send_method_not_allowed_with_methods(conn, method_, [
          "GET", "HEAD", "POST",
        ])
      }
      true
    }
    ["api", "document-room"] => {
      if method_ == Post {
        handle_save_document_room(workspace_root, body, method_, conn)
      } else if method_ == Get || method_ == Head {
        handle_document_room(workspace_root, request_path, method_, conn)
      } else {
        send_method_not_allowed_with_methods(conn, method_, [
          "GET", "HEAD", "POST",
        ])
      }
      true
    }
    ["api", "workspaces", workspace_id, "terminals"] => {
      handle_workspace_terminals(
        workspace_root,
        workspace_id,
        None,
        request_path,
        body,
        method_,
        conn,
      )
      true
    }
    ["api", "workspaces", workspace_id, "terminals", terminal_id] => {
      handle_workspace_terminals(
        workspace_root,
        workspace_id,
        Some(terminal_id),
        request_path,
        body,
        method_,
        conn,
      )
      true
    }
    ["api", "workspaces", workspace_id, "git", "workflow"] => {
      handle_workspace_git_workflow(
        workspace_root, workspace_id, request_path, body, method_, conn,
      )
      true
    }
    ["api", "agent-import"] => {
      handle_agent_import(
        workspace_root,
        None,
        request_path,
        method_,
        body,
        conn,
        active_root?,
      )
      true
    }
    ["api", "agent-import", operation_id] => {
      handle_agent_import(
        workspace_root,
        Some(operation_id),
        request_path,
        method_,
        body,
        conn,
        active_root?,
      )
      true
    }
    ["api", "workspaces", workspace_id, "agent-export"] => {
      handle_agent_export(
        workspace_root,
        workspace_id,
        None,
        request_path,
        method_,
        body,
        conn,
      )
      true
    }
    ["api", "workspaces", workspace_id, "agent-export", export_id] => {
      handle_agent_export(
        workspace_root,
        workspace_id,
        Some(export_id),
        request_path,
        method_,
        body,
        conn,
      )
      true
    }
    ["api", "workspaces"] => {
      let endpoint = @desk.workspaces_route()
      if desktop_api_route_accepts_read(endpoint, method_) {
        send_json(
          conn,
          method_,
          ToJson::to_json(discover_workspaces(workspace_root)),
        )
      } else if desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_create(workspace_root, body, method_, conn)
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", "metadata"] => {
      let endpoint = @desk.workspace_metadata_route()
      if desktop_api_route_accepts_read(endpoint, method_) {
        send_json(conn, method_, workspace_library_metadata(workspace_root))
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", "import"] => {
      let endpoint = @desk.workspace_import_route()
      if desktop_api_route_accepts_post(endpoint, method_) {
        handle_moonbook_import(workspace_root, body, method_, conn)
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "entries"] => {
      if query_value(request_path, "expected_library") is Some(expected) &&
        decode_query_value(expected) !=
        workspace_context(workspace_root).books_root {
        send_api_error(
          conn, method_, 409, "Conflict", "The selected library changed. Refresh the Book before selecting output files.",
        )
        return true
      }
      let endpoint = @desk.workspace_action_route("entries")
      if desktop_api_route_accepts_read(endpoint, method_) {
        handle_workspace_entries(
          workspace_root, workspace_id, request_path, method_, conn,
        )
      } else if desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_create_entry(
          workspace_root, workspace_id, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "entries", "import"] => {
      let endpoint = @desk.workspace_action_route("entries/import")
      if desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_import_files(
          workspace_root, workspace_id, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "document"] => {
      let endpoint = @desk.workspace_action_route("document")
      if desktop_api_route_accepts_read(endpoint, method_) {
        handle_workspace_document(
          workspace_root, workspace_id, request_path, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "preview"] => {
      let endpoint = @desk.workspace_action_route("preview")
      if desktop_api_route_accepts_read(endpoint, method_) {
        handle_workspace_preview(
          workspace_root, workspace_id, request_path, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "git"] => {
      let endpoint = @desk.workspace_action_route("git")
      if desktop_api_route_accepts_read(endpoint, method_) {
        handle_workspace_git_projection(
          workspace_root, workspace_id, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "git", "diff"] => {
      let endpoint = @desk.workspace_action_route("git/diff")
      if desktop_api_route_accepts_read(endpoint, method_) {
        handle_workspace_git_diff(
          workspace_root, workspace_id, request_path, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "git", "review"] => {
      let endpoint = @desk.workspace_action_route("git/review")
      if desktop_api_route_accepts_read(endpoint, method_) ||
        desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_git_review(
          workspace_root, workspace_id, request_path, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "git", "review", "progress"] => {
      let endpoint = @desk.workspace_action_route("git/review/progress")
      if desktop_api_route_accepts_read(endpoint, method_) {
        handle_workspace_git_review_progress(
          workspace_root, workspace_id, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "git", "github"] => {
      let endpoint = @desk.workspace_action_route("git/github")
      if desktop_api_route_accepts_read(endpoint, method_) {
        handle_workspace_github_context(
          workspace_root, workspace_id, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "git", "github", "checkout"] => {
      if method_ is Post {
        handle_workspace_github_checkout(
          workspace_root, workspace_id, body, method_, conn,
        )
      } else {
        send_method_not_allowed_with_methods(conn, method_, ["POST"])
      }
      true
    }
    ["api", "workspaces", workspace_id, "git", "github", "comment"] => {
      let endpoint = @desk.workspace_action_route("git/github/comment")
      if desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_github_comment(
          workspace_root, workspace_id, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "git", "github", "draft"] => {
      let endpoint = @desk.workspace_action_route("git/github/draft")
      if desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_github_comment_draft(
          workspace_root, workspace_id, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "git", "github", "inline"] => {
      let endpoint = @desk.workspace_action_route("git/github/inline")
      if desktop_api_route_accepts_read(endpoint, method_) ||
        desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_github_inline_review(
          workspace_root, workspace_id, request_path, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "git", "github", "inline", "draft"] => {
      let endpoint = @desk.workspace_action_route("git/github/inline/draft")
      if desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_github_inline_draft(
          workspace_root, workspace_id, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "versions"] => {
      let endpoint = @desk.workspace_action_route("versions")
      if desktop_api_route_allows_method(endpoint, method_) {
        handle_work_versions(
          workspace_root, workspace_id, request_path, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "source"] => {
      let endpoint = @desk.workspace_action_route("source")
      if desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_source(
          workspace_root, workspace_id, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "source", "semantics"] => {
      let endpoint = @desk.workspace_action_route("source/semantics")
      if desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_source_semantics(
          workspace_root, workspace_id, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "latex", "preview"] => {
      let endpoint = @desk.workspace_action_route("latex/preview")
      if desktop_api_route_accepts_read(endpoint, method_) {
        handle_workspace_latex_build(
          workspace_root, workspace_id, request_path, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "latex", "build"] => {
      let endpoint = @desk.workspace_action_route("latex/build")
      if desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_latex_build(
          workspace_root, workspace_id, request_path, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "json-table"] => {
      let endpoint = @desk.workspace_action_route("json-table")
      if desktop_api_route_accepts_read(endpoint, method_) {
        handle_workspace_json_table(
          workspace_root, workspace_id, request_path, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "office"] => {
      let endpoint = @desk.workspace_action_route("office")
      if desktop_api_route_accepts_read(endpoint, method_) {
        handle_workspace_office_open(
          workspace_root, workspace_id, request_path, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "office", "save"] => {
      let endpoint = @desk.workspace_action_route("office/save")
      if desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_office_save(
          workspace_root, workspace_id, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "office", "export"] => {
      let endpoint = @desk.workspace_action_route("office/export")
      if desktop_api_route_accepts_read(endpoint, method_) {
        handle_workspace_office_export(
          workspace_root, workspace_id, request_path, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "browser-evidence"] => {
      let endpoint = @desk.workspace_action_route("browser-evidence")
      if desktop_api_route_accepts_post(endpoint, method_) {
        handle_browser_evidence_persistence(
          workspace_root, workspace_id, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "raw"] => {
      let endpoint = @desk.workspace_action_route("raw")
      if desktop_api_route_accepts_read(endpoint, method_) {
        handle_workspace_raw(
          workspace_root, workspace_id, request_path, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "artifact"] => {
      let endpoint = @desk.workspace_action_route("artifact")
      if desktop_api_route_accepts_read(endpoint, method_) {
        handle_workspace_artifact(
          workspace_root, workspace_id, request_path, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "file", .. asset_segments] => {
      let endpoint = @desk.workspace_file_route()
      if desktop_api_route_accepts_read(endpoint, method_) {
        handle_workspace_file_asset(
          workspace_root,
          workspace_id,
          asset_segments.join("/"),
          method_,
          conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "site"] => {
      let endpoint = @desk.workspace_site_route()
      if desktop_api_route_accepts_read(endpoint, method_) {
        handle_workspace_site_asset(
          workspace_root, workspace_id, "", method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "site", .. asset_segments] => {
      let endpoint = @desk.workspace_site_route()
      if desktop_api_route_accepts_read(endpoint, method_) {
        handle_workspace_site_asset(
          workspace_root,
          workspace_id,
          asset_segments.join("/"),
          method_,
          conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "inbox"] => {
      let endpoint = @desk.workspace_action_route("inbox")
      if desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_inbox(
          workspace_root, workspace_id, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "markdown"] => {
      let endpoint = @desk.workspace_action_route("markdown")
      if desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_markdown(
          workspace_root, workspace_id, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "rename"] => {
      let endpoint = @desk.workspace_action_route("rename")
      if desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_rename_entry(
          workspace_root, workspace_id, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "move"] => {
      let endpoint = @desk.workspace_action_route("move")
      if desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_move_entry(
          workspace_root, workspace_id, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "copy"] => {
      let endpoint = @desk.workspace_action_route("copy")
      if desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_copy_entry(
          workspace_root, workspace_id, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "trash"] => {
      let endpoint = @desk.workspace_action_route("trash")
      if desktop_api_route_accepts_read(endpoint, method_) {
        handle_workspace_trash_listing(
          workspace_root, workspace_id, method_, conn,
        )
      } else if desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_trash_entry(
          workspace_root, workspace_id, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "restore"] => {
      let endpoint = @desk.workspace_action_route("restore")
      if desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_restore_entry(
          workspace_root, workspace_id, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "import"] => {
      let endpoint = @desk.workspace_action_route("import")
      if desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_import(
          workspace_root, workspace_id, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "reveal"] => {
      let endpoint = @desk.workspace_action_route("reveal")
      if desktop_api_route_accepts_post(endpoint, method_) {
        handle_workspace_reveal(
          workspace_root, workspace_id, body, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "search"] => {
      let endpoint = @desk.search_route()
      if desktop_api_route_accepts_read(endpoint, method_) {
        handle_search(workspace_root, request_path, method_, conn)
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    ["api", "workspaces", workspace_id, "review-diff"] => {
      let endpoint = @desk.workspace_action_route("review-diff")
      if desktop_api_route_accepts_read(endpoint, method_) {
        handle_workspace_review_diff(
          workspace_root, workspace_id, request_path, method_, conn,
        )
      } else {
        send_desktop_api_method_not_allowed(conn, method_, endpoint)
      }
      true
    }
    _ => false
  }
}
