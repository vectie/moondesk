///|
fn resolve_request_path(root : String, request_path : StringView) -> String? {
  let request_path = strip_query(request_path.to_owned())
  let relative = match request_path {
    "/" => "index.html"
    ['/', .. path] => path.to_owned()
    _ => return None
  }
  let normalized = @pathx.normalize(relative)
  if normalized == "." {
    return Some(@pathx.join(root, "index.html"))
  }
  if normalized == ".." || normalized.has_prefix("../") {
    return None
  }
  let resolved = @pathx.join(root, normalized)
  let expected_prefix = root + "/"
  if resolved == root || resolved.has_prefix(expected_prefix) {
    Some(resolved)
  } else {
    None
  }
}

///|
async fn discover_workspaces(
  workspace_root : String,
) -> Array[@desk.DeskWorkspace] {
  let context = workspace_context(workspace_root)
  let books_root = context.books_root
  let workspaces : Array[@desk.DeskWorkspace] = []
  if is_directory(books_root) {
    for name in read_directory_names(books_root, include_hidden=false) {
      let book_root = @pathx.join(books_root, name)
      if is_directory(book_root) {
        let workspace_name = moonbook_workspace_display_name(book_root, name)
        let workspace_status = moonbook_workspace_status(book_root)
        workspaces.push(
          @desk.workspace(
            id=@desk.stable_id("book", name),
            name=workspace_name,
            root_path=book_root,
            kind=MoonBook,
            status=workspace_status,
          ),
        )
      }
    }
    return sorted_discovered_workspaces(workspaces)
  }
  if !is_directory(context.state_dir) {
    return []
  }
  [
    @desk.workspace(
      id=@desk.stable_id("root", context.suite_root),
      name=@desk.display_name(context.suite_root),
      root_path=context.suite_root,
      kind=SuiteRoot,
    ),
  ]
}

///|
async fn moonbook_workspace_status(book_root : String) -> @desk.WorkspaceStatus {
  if moonbook_metadata_exists(book_root) {
    Ready
  } else {
    NeedsAttention
  }
}

///|
async fn moonbook_workspace_display_name(
  book_root : String,
  fallback : String,
) -> String {
  guard moonbook_metadata(book_root) is Some(metadata) else { return fallback }
  let title = json_string(metadata, "title", default="").trim().to_owned()
  if title != "" {
    return title
  }
  let name = json_string(metadata, "name", default="").trim().to_owned()
  if name != "" {
    return name
  }
  fallback
}

///|
async fn workspace_library_metadata(workspace_root : String) -> Json {
  let context = workspace_context(workspace_root)
  let products = workspace_product_registry_products(context.suite_root)
  let workspaces = discover_workspaces(workspace_root)
  api_contract_response(
    {
      "root_path": context.requested_root,
      "suite_root": context.suite_root,
      "active_suite_root": context.suite_root,
      "requested_root": context.requested_root,
      "library_path": context.books_root,
      "books_root": context.books_root,
      "suite_path": context.state_dir,
      "tmp_path": context.tmp_root,
      "product_registry_path": context.product_registry_path,
      "workspace_context": workspace_context_json(context),
      "workspace_count": workspaces.length(),
      "workspaces": ToJson::to_json(workspaces),
      "product_count": products.length(),
      "products": Json::array(products),
    },
    ok=true,
    status="ready",
    message="MoonSuite workspace metadata is ready",
  )
}

///|
async fn workspace_product_registry(root : String) -> Json {
  let path = moonsuite_product_registry_path(root)
  if @fsx.exists(path) {
    read_json_file_or_object(path)
  } else {
    moonsuite_product_registry(root)
  }
}

///|
async fn workspace_product_registry_products(root : String) -> Array[Json] {
  let products = json_array_items(workspace_product_registry(root), "products")
  if products.length() > 0 {
    products
  } else {
    json_array_items(moonsuite_product_registry(root), "products")
  }
}

///|
fn sorted_discovered_workspaces(
  workspaces : Array[@desk.DeskWorkspace],
) -> Array[@desk.DeskWorkspace] {
  // Compare normalized keys once per book. Previously each pair re-scanned
  // every selected ID and allocated both names as character arrays.
  let keyed = workspaces.map(book => {
    (book.name.to_lower().iter().collect(), book.root_path, book)
  })
  keyed.sort_by((a, b) => {
    let order = workspace_alphabetical_order(a.0, b.0)
    if order == 0 {
      a.1.compare(b.1)
    } else {
      order
    }
  })
  let seen : Map[String, Bool] = Map([])
  let sorted : Array[@desk.DeskWorkspace] = []
  for (_, _, book) in keyed {
    if !seen.contains(book.id) {
      seen[book.id] = true
      sorted.push(book)
    }
  }
  sorted
}

///|
fn workspace_alphabetical_order(
  left : Array[Char],
  right : Array[Char],
) -> Int32 {
  for i in 0..<left.length().min(right.length()) {
    let difference = left[i].to_int() - right[i].to_int()
    if difference != 0 {
      return difference
    }
  }
  left.length() - right.length()
}

///|
async fn find_workspace(
  workspace_root : String,
  workspace_id : String,
) -> @desk.DeskWorkspace? {
  for workspace in discover_workspaces(workspace_root) {
    if workspace.id == workspace_id {
      return Some(workspace)
    }
  }
  None
}
