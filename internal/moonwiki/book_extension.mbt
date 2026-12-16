///|
/// Stage a reference, formula or MoonBit tool for the source editor. The
/// address comes from the selected Book and content, never the caller.
/// No file is promoted into the Book's installed tools by this operation.
///
/// ```mbt check
/// async test {
///   let staged = @moonwiki.stage_book_extension("/dev/null", "{}") catch {
///     _ => return
///   }
///   fail(staged.stringify())
/// }
/// ```
pub async fn stage_book_extension(root : String, payload : String) -> Json {
  guard @fsx.read_confined_text(root, "book.json") is Some(manifest) &&
    @json.parse(manifest) is { "id": String(book), .. } else {
    fail("Select an existing Book")
  }
  let proposal = @json.parse(payload, reject_duplicate_keys=true)
  guard proposal
    is {
      "contract": "moondesk.book-extension.v1",
      "book": String(id),
      "mode": String(mode),
      "origin": String(origin),
      "product": String(product),
      "title": String(title),
      "draft": Object(_),
      ..
    } &&
    id == book &&
    mode is ("wiki" | "code") &&
    [origin, product, title].all(v => !v.trim().is_empty() && !v.contains("\n")) else {
    fail("Invalid Book proposal")
  }
  let hash = @crypto.bytes_to_hex_string(
    @crypto.sha256(@encoding/utf8.encode(proposal.stringify())),
  )
  // Keep one discoverable pointer per Book. The research worker retains
  // the versioned sources, not a second growing inbox of code and results.
  if proposal is { "delivery": "registry", "draft": draft, .. } {
    guard mode == "code" &&
      product == "moonfish" &&
      draft is { "operation": "diagnostic" | "diagnostic-result", .. } else {
      fail("Invalid registry delivery")
    }
    let path = "inbox/moonfish-tools.json"
    let link : Json = {
      "contract": "moonfish.tools.v1",
      "book": book,
      "product": "moonfish",
      "command": "moonfish station tools",
    }
    stage_extension_file(root, path, link.stringify(indent=2) + "\n")
    return {
      "contract": "moondesk.book-extension-receipt.v1",
      "book": book,
      "mode": mode,
      "origin": origin,
      "product": product,
      "digest": hash,
      "path": path,
      "delivery": "registry",
      "status": "draft",
      "adopted": false,
      "draft": draft,
    }
  }
  // Registry submissions above are file-backed. Their only inbox
  // write is a fixed link, independent of the resident's source size.
  guard payload.length() <= 131072 else { fail("Book inbox draft too large") }
  let path = if mode == "wiki" {
    "wiki/reviews/" + hash + ".md"
  } else {
    "inbox/" + hash + ".json"
  }
  let body = if mode == "wiki" {
    guard proposal is { "markdown": String(prose), .. } &&
      !prose.trim().is_empty() &&
      is_editable_markdown_path(path) else {
      fail("Expected a Wiki source note")
    }
    "# " +
    title +
    "\n\n" +
    product +
    " · " +
    origin +
    " · 待复核\n\n" +
    prose +
    "\n"
  } else {
    proposal.stringify(indent=2) + "\n"
  }
  let source = if mode == "code" &&
    proposal is { "draft": { "moonbit": String(src), .. }, .. } {
    guard !src.trim().is_empty() else { fail("Empty MoonBit draft") }
    let filename = if proposal is { "draft": { "entry": "report", .. }, .. } {
      "/report.mbt"
    } else {
      "/score.mbt"
    }
    let file = "inbox/" + hash + filename
    stage_extension_file(root, file, src)
    Json::string(file)
  } else {
    Json::null()
  }
  stage_extension_file(root, path, body)
  let receipt : Json = {
    "contract": "moondesk.book-extension-receipt.v1",
    "book": book,
    "mode": mode,
    "origin": origin,
    "product": product,
    "digest": hash,
    "path": path,
    "status": "draft",
    "adopted": false,
    "draft": if proposal is { "draft": draft, .. } {
      draft
    } else {
      Json::null()
    },
  }
  if source is String(_) && receipt is Object(fields) {
    fields["source"] = source
  }
  receipt
}

///|
async fn stage_extension_file(
  root : String,
  path : String,
  body : String,
) -> Unit {
  guard resolve_workspace_write_path(root, path) is Some((target, clean)) &&
    clean == path else {
    fail("Invalid Book path")
  }
  if !@fs.exists(target) {
    @fs.mkdir(
      @pathx.dirname(target).to_owned(),
      recursive=true,
      allow_exist=true,
      permission=0o700,
    )
    @fs.write_file(target, body, create_mode=CreateNew, permission=0o600)
  }
  guard @fsx.read_confined_text(root, path) == Some(body) else {
    fail("A local revision exists, preserving it")
  }
}
