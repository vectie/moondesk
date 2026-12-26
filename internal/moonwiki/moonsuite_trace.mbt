///|
fn moonsuite_trace_contract_id() -> String {
  "moonsuite.trace.v1"
}

///|
fn moonsuite_traces_dir(workspace_root : String) -> String {
  @pathx.join(
    workspace_context(workspace_root).state_dir,
    "products/moondesk/traces",
  )
}

///|
fn is_safe_trace_id(trace_id : String) -> Bool {
  let trimmed = trace_id.trim().to_owned()
  if trimmed == "" || trimmed.length() > 96 {
    return false
  }
  for ch in trimmed {
    let ok = (ch >= 'a' && ch <= 'z') ||
      (ch >= 'A' && ch <= 'Z') ||
      (ch >= '0' && ch <= '9') ||
      ch == '-' ||
      ch == '_' ||
      ch == '.'
    if !ok {
      return false
    }
  }
  !trimmed.contains("..")
}

///|
fn moonsuite_trace_file_path(
  workspace_root : String,
  trace_id : String,
) -> String {
  @pathx.join(moonsuite_traces_dir(workspace_root), trace_id + ".jsonl")
}

///|
fn moonsuite_domain_for_product(product : String) -> String {
  match product.to_lower() {
    "moontown" => "orchestration"
    "moonproj" => "erp"
    "moonfish" => "finance"
    "moonbird" => "legal"
    "moonfind" => "research"
    "moonlink" | "moonmold" => "hardware"
    "moonclaw" | "mooncode" => "coding"
    "moonbook" | "moonwiki" | "moondesk" => "knowledge"
    "moonflow" => "workflow"
    _ => "general"
  }
}

///|
fn normalize_trace_status(raw : String) -> String {
  match raw.trim().to_lower() {
    "ok"
    | "success"
    | "succeeded"
    | "completed"
    | "accepted"
    | "durable"
    | "done" => "ok"
    "partial" | "partial_success" => "partial"
    "blocked" | "denied" | "skipped" => "blocked"
    "reconcile_required" | "reconcile-required" | "uncertain" =>
      "reconcile_required"
    "failed" | "error" | "rejected" | "cancelled" => "failed"
    _ => "ok"
  }
}

///|
fn normalize_moonsuite_span(
  raw : Json,
  fallback_trace_id : String,
  source_format : String,
  index : Int32,
) -> Json {
  let contract = json_string(raw, "contract_id", default="")
  if contract == moonsuite_trace_contract_id() {
    let product = json_string(raw, "product", default="moondesk")
    let domain = json_string(
      raw,
      "domain",
      default=moonsuite_domain_for_product(product),
    )
    let span_id = json_string(raw, "span_id", default="span-\{index}")
    return {
      "contract_id": moonsuite_trace_contract_id(),
      "trace_id": json_string(raw, "trace_id", default=fallback_trace_id),
      "span_id": span_id,
      "parent_span_id": json_string(raw, "parent_span_id", default=""),
      "product": product,
      "domain": domain,
      "agent_role": json_string(raw, "agent_role", default=product),
      "operation": json_string(raw, "operation", default="step"),
      "sequence": json_int(raw, "sequence", default=index),
      "started_at_ms": json_timestamp_field(raw, "started_at_ms"),
      "duration_ms": json_int(raw, "duration_ms", default=0),
      "status": normalize_trace_status(json_string(raw, "status", default="ok")),
      "input_hash": json_string(raw, "input_hash", default=""),
      "output_hash": json_string(raw, "output_hash", default=""),
      "artifact_refs": json_array_field(raw, "artifact_refs"),
      "tokens_in": json_int(raw, "tokens_in", default=0),
      "tokens_out": json_int(raw, "tokens_out", default=0),
      "error_class": json_string(raw, "error_class", default=""),
      "verifier_status": json_string(raw, "verifier_status", default="pending"),
    }
  }
  // Auto-adapt MoonFind capability-execution.jsonl records
  if source_format == "moonfind" ||
    contract == "moonfind.research-execution-record.v1" {
    let op = json_string(
      raw,
      "operation_ref",
      default=json_string(raw, "event_type", default="research.step"),
    )
    let span_id = json_string(
      raw,
      "attempt_id",
      default=json_string(raw, "id", default="moonfind-\{index}"),
    )
    let status = normalize_trace_status(
      json_string(
        raw,
        "status",
        default=json_string(raw, "phase", default="ok"),
      ),
    )
    return {
      "contract_id": moonsuite_trace_contract_id(),
      "trace_id": fallback_trace_id,
      "span_id": span_id,
      "parent_span_id": json_string(raw, "parent_span_id", default=""),
      "product": "moonfind",
      "domain": "research",
      "agent_role": "researcher",
      "operation": op,
      "sequence": json_int(raw, "revision", default=index),
      "started_at_ms": json_timestamp_field(raw, "started_at_ms"),
      "duration_ms": json_int(raw, "duration_ms", default=0),
      "status": status,
      "input_hash": json_string(raw, "idempotency_key", default=""),
      "output_hash": json_string(raw, "output_digest", default=""),
      "artifact_refs": json_array_field(raw, "artifact_refs"),
      "tokens_in": 0,
      "tokens_out": 0,
      "error_class": json_string(raw, "error_class", default=""),
      "verifier_status": if status == "ok" {
        "verified"
      } else {
        "pending"
      },
    }
  }
  // Auto-adapt MoonFish UI trajectories or ReplayStep records
  if source_format == "moonfish" ||
    json_string(raw, "action_type", default="") != "" ||
    json_string(raw, "schema_id", default="").contains("moonfish") {
    let span_id = json_string(
      raw,
      "event_id",
      default=json_string(raw, "step_id", default="moonfish-\{index}"),
    )
    let op = json_string(
      raw,
      "action_type",
      default=json_string(raw, "kind", default="finance.step"),
    )
    let status = normalize_trace_status(
      json_string(
        raw,
        "outcome",
        default=json_string(raw, "status", default="ok"),
      ),
    )
    let artifacts : Array[Json] = []
    let path = json_string(raw, "path", default="")
    if path != "" {
      artifacts.push(ToJson::to_json(path))
    }
    return {
      "contract_id": moonsuite_trace_contract_id(),
      "trace_id": fallback_trace_id,
      "span_id": span_id,
      "parent_span_id": json_string(raw, "parent_span_id", default=""),
      "product": "moonfish",
      "domain": "finance",
      "agent_role": "analyst",
      "operation": op,
      "sequence": json_int(raw, "seq", default=index),
      "started_at_ms": json_timestamp_field(raw, "timestamp_ms"),
      "duration_ms": json_int(raw, "duration_ms", default=0),
      "status": status,
      "input_hash": json_string(raw, "source_revision", default=""),
      "output_hash": json_string(raw, "output_hash", default=""),
      "artifact_refs": Json::array(artifacts),
      "tokens_in": 0,
      "tokens_out": 0,
      "error_class": json_string(raw, "error", default=""),
      "verifier_status": json_string(raw, "review_status", default="pending"),
    }
  }
  // Auto-adapt MoonBird prompt_sha256 replay turns
  if source_format == "moonbird" ||
    json_string(raw, "prompt_sha256", default="") != "" {
    let hash = json_string(raw, "prompt_sha256", default="")
    return {
      "contract_id": moonsuite_trace_contract_id(),
      "trace_id": fallback_trace_id,
      "span_id": "moonbird-\{index}",
      "parent_span_id": json_string(raw, "parent_span_id", default=""),
      "product": "moonbird",
      "domain": "legal",
      "agent_role": "counsel",
      "operation": "legal.strategy_turn",
      "sequence": index,
      "started_at_ms": json_timestamp_field(raw, "started_at_ms"),
      "duration_ms": json_int(raw, "duration_ms", default=0),
      "status": "ok",
      "input_hash": hash,
      "output_hash": "",
      "artifact_refs": Json::array([]),
      "tokens_in": 0,
      "tokens_out": 0,
      "error_class": "",
      "verifier_status": "verified",
    }
  }
  // Auto-adapt MoonClaw conversation events
  let desc = json_object_field_or_empty(raw, "desc")
  let desc_msg = json_string(desc, "msg", default="")
  if source_format == "moonclaw" || desc_msg != "" {
    let usage = json_object_field_or_empty(desc, "usage")
    let span_id = json_string(raw, "id", default="moonclaw-\{index}")
    let role = if desc_msg == "UserMessage" {
      "user"
    } else if desc_msg == "AssistantMessage" {
      "coder"
    } else {
      "runtime"
    }
    return {
      "contract_id": moonsuite_trace_contract_id(),
      "trace_id": fallback_trace_id,
      "span_id": span_id,
      "parent_span_id": json_string(raw, "parent_span_id", default=""),
      "product": "moonclaw",
      "domain": "coding",
      "agent_role": role,
      "operation": if desc_msg == "" {
        "event"
      } else {
        desc_msg
      },
      "sequence": index,
      "started_at_ms": json_timestamp_field(raw, "created"),
      "duration_ms": json_int(raw, "duration_ms", default=0),
      "status": if desc_msg == "Failed" {
        "failed"
      } else {
        "ok"
      },
      "input_hash": "",
      "output_hash": "",
      "artifact_refs": Json::array([]),
      "tokens_in": json_int(usage, "input_tokens", default=0),
      "tokens_out": json_int(usage, "output_tokens", default=0),
      "error_class": if desc_msg == "Failed" {
        "runtime_error"
      } else {
        ""
      },
      "verifier_status": "pending",
    }
  }
  // Generic fallback for MoonTown / MoonProj / MoonLink / MoonBook receipts
  let product = if source_format != "" && source_format != "auto" {
    source_format
  } else {
    json_string(raw, "product", default="moondesk")
  }
  {
    "contract_id": moonsuite_trace_contract_id(),
    "trace_id": fallback_trace_id,
    "span_id": json_string(raw, "span_id", default="\{product}-\{index}"),
    "parent_span_id": json_string(raw, "parent_span_id", default=""),
    "product": product,
    "domain": moonsuite_domain_for_product(product),
    "agent_role": json_string(raw, "agent_role", default=product),
    "operation": json_string(raw, "operation", default="step"),
    "sequence": json_int(raw, "sequence", default=index),
    "started_at_ms": json_int(raw, "started_at_ms", default=0),
    "duration_ms": json_int(raw, "duration_ms", default=0),
    "status": normalize_trace_status(json_string(raw, "status", default="ok")),
    "input_hash": json_string(raw, "input_hash", default=""),
    "output_hash": json_string(raw, "output_hash", default=""),
    "artifact_refs": json_array_field(raw, "artifact_refs"),
    "tokens_in": json_int(raw, "tokens_in", default=0),
    "tokens_out": json_int(raw, "tokens_out", default=0),
    "error_class": json_string(raw, "error_class", default=""),
    "verifier_status": json_string(raw, "verifier_status", default="pending"),
  }
}

///|
fn json_timestamp_field(value : Json, key : String) -> Json {
  match json_object_field(value, key) {
    Some(Number(n, repr~)) => Json::number(n, repr?)
    _ => ToJson::to_json(0)
  }
}

///|
fn json_timestamp_present(value : Json, key : String) -> Bool {
  match json_object_field(value, key) {
    Some(Number(n, ..)) => n > 0.0
    _ => false
  }
}

///|
fn json_array_field(value : Json, key : String) -> Json {
  match json_object_field(value, key) {
    Some(Array(items)) => Json::array(items)
    _ => Json::array([])
  }
}

///|
fn verify_moonsuite_trace_spans(trace_id : String, spans : Array[Json]) -> Json {
  let seen_ids : Map[String, Bool] = Map([])
  let mut duplicate_span_ids = 0
  let mut root_spans = 0
  let mut orphan_parent_count = 0
  let mut causal_order_violations = 0
  let mut monotonic_sequence = true
  let mut last_seq = -2147483648
  let mut with_timestamps = 0
  let mut with_hashes = 0
  let mut with_artifacts = 0
  let mut verified_count = 0
  let mut failed_count = 0
  let mut total_duration_ms = 0
  let mut total_tokens_in = 0
  let mut total_tokens_out = 0
  let durations : Array[Int32] = []
  let product_counts : Map[String, Int32] = Map([])
  let domain_counts : Map[String, Int32] = Map([])

  for span in spans {
    // Replay consumes spans in file order. A later parent (including a
    // self-link) cannot satisfy a dependency even when all IDs exist.
    let parent = json_string(span, "parent_span_id", default="")
    if parent != "" && !seen_ids.contains(parent) {
      causal_order_violations += 1
    }
    let sid = json_string(span, "span_id", default="")
    if sid != "" {
      if seen_ids.contains(sid) {
        duplicate_span_ids += 1
      } else {
        seen_ids[sid] = true
      }
    }
  }
  for span in spans {
    let parent = json_string(span, "parent_span_id", default="")
    if parent == "" {
      root_spans += 1
    } else if !seen_ids.contains(parent) {
      orphan_parent_count += 1
    }
    let seq = json_int(span, "sequence", default=0)
    if seq < last_seq {
      monotonic_sequence = false
    }
    last_seq = seq
    if json_timestamp_present(span, "started_at_ms") {
      with_timestamps += 1
    }
    if json_string(span, "input_hash", default="") != "" ||
      json_string(span, "output_hash", default="") != "" {
      with_hashes += 1
    }
    if json_array_items(span, "artifact_refs").length() > 0 {
      with_artifacts += 1
    }
    if json_string(span, "verifier_status", default="") == "verified" {
      verified_count += 1
    }
    let st = json_string(span, "status", default="ok")
    if st == "failed" || st == "blocked" {
      failed_count += 1
    }
    let dur = json_int(span, "duration_ms", default=0)
    total_duration_ms += dur
    durations.push(dur)
    total_tokens_in += json_int(span, "tokens_in", default=0)
    total_tokens_out += json_int(span, "tokens_out", default=0)
    let prod = json_string(span, "product", default="unknown")
    product_counts[prod] = product_counts.get(prod).unwrap_or(0) + 1
    let dom = json_string(span, "domain", default="general")
    domain_counts[dom] = domain_counts.get(dom).unwrap_or(0) + 1
  }
  durations.sort()
  let n = spans.length()
  let p50_ms = if n == 0 { 0 } else { durations[n / 2] }
  let p95_ms = if n == 0 { 0 } else { durations[n * 95 / 100] }
  let max_ms = if n == 0 { 0 } else { durations[n - 1] }

  // 5-invariant quality score (0..100)
  let gaps : Array[Json] = []
  let blocking : Array[Json] = []
  let mut score = 0
  if n == 0 {
    blocking.push(ToJson::to_json("Trace contains zero spans"))
  } else {
    // 1. Causal DAG integrity (25 pts)
    if root_spans > 0 && causal_order_violations == 0 && duplicate_span_ids == 0 {
      score += 25
    } else {
      if orphan_parent_count > 0 {
        gaps.push(
          ToJson::to_json("\{orphan_parent_count} orphan parent_span_id links"),
        )
        blocking.push(ToJson::to_json("Broken causal parent_span_id links"))
      }
      if duplicate_span_ids > 0 {
        gaps.push(ToJson::to_json("\{duplicate_span_ids} duplicate span_ids"))
        blocking.push(ToJson::to_json("Duplicate span identifiers"))
      }
      if causal_order_violations > orphan_parent_count {
        gaps.push(ToJson::to_json("A parent must precede its child"))
        blocking.push(ToJson::to_json("Invalid causal order or cycle"))
      }
      if root_spans == 0 {
        gaps.push(ToJson::to_json("Missing root span"))
        blocking.push(ToJson::to_json("No root span in causal DAG"))
      }
    }
    // 2. Timestamp coverage (20 pts)
    let ts_pts = with_timestamps * 20 / n
    score += ts_pts
    if with_timestamps < n {
      gaps.push(
        ToJson::to_json(
          "\{n - with_timestamps}/\{n} spans missing started_at_ms",
        ),
      )
    }
    // 3. Input/output content hashes (20 pts)
    let hash_pts = with_hashes * 20 / n
    score += hash_pts
    if with_hashes < n {
      gaps.push(
        ToJson::to_json(
          "\{n - with_hashes}/\{n} spans missing input_hash/output_hash",
        ),
      )
    }
    // 4. Artifact bindings (15 pts)
    let art_pts = if with_artifacts > 0 { 15 } else { 0 }
    score += art_pts
    if with_artifacts == 0 {
      gaps.push(ToJson::to_json("No spans bind output artifact_refs"))
    }
    // 5. Independent verifier coverage (20 pts)
    let ver_pts = verified_count * 20 / n
    score += ver_pts
    if verified_count == 0 {
      gaps.push(ToJson::to_json("No spans have verifier_status=verified"))
    }
  }
  let products_json : Map[String, Json] = Map([])
  for k, v in product_counts {
    products_json[k] = ToJson::to_json(v)
  }
  let domains_json : Map[String, Json] = Map([])
  for k, v in domain_counts {
    domains_json[k] = ToJson::to_json(v)
  }
  {
    "contract_id": "moonsuite.trace-verification.v1",
    "trace_id": trace_id,
    "span_count": n,
    "root_spans": root_spans,
    "orphan_parent_count": orphan_parent_count,
    "causal_order_violations": causal_order_violations,
    "duplicate_span_ids": duplicate_span_ids,
    "monotonic_sequence": monotonic_sequence,
    "quality_score": score,
    "can_replay": blocking.is_empty() && n > 0,
    "blocking_reasons": Json::array(blocking),
    "gaps": Json::array(gaps),
    "latency": {
      "total_duration_ms": total_duration_ms,
      "p50_ms": p50_ms,
      "p95_ms": p95_ms,
      "max_ms": max_ms,
    },
    "tokens": { "input": total_tokens_in, "output": total_tokens_out },
    "failed_or_blocked_spans": failed_count,
    "products": Json::object(products_json),
    "domains": Json::object(domains_json),
  }
}

///|
async fn replay_moonsuite_trace_spans(
  workspace_root : String,
  trace_id : String,
  spans : Array[Json],
) -> Json {
  let started = @async.now()
  let verification = verify_moonsuite_trace_spans(trace_id, spans)
  let causal_order_violations = json_int(
    verification,
    "causal_order_violations",
    default=0,
  )
  let mut checked_artifacts = 0
  let mut missing_artifacts = 0
  let suite_root = workspace_context(workspace_root).suite_root
  for span in spans {
    for item in json_array_items(span, "artifact_refs") {
      match item {
        String(rel) if rel != "" && !rel.has_prefix("/") && !rel.contains("..") => {
          checked_artifacts += 1
          let full = @pathx.join(suite_root, rel)
          if !@fs.exists(full) {
            missing_artifacts += 1
          }
        }
        _ => ()
      }
    }
  }
  let elapsed_ms = (@async.now() - started).to_int()
  let safe_elapsed = if elapsed_ms <= 0 { 1 } else { elapsed_ms }
  let spans_per_sec = spans.length() * 1000 / safe_elapsed
  {
    "contract_id": "moonsuite.trace-replay.v1",
    "trace_id": trace_id,
    "ok": json_bool(verification, "can_replay", default=false),
    "replayed_spans": spans.length(),
    "causal_order_violations": causal_order_violations,
    "checked_artifacts": checked_artifacts,
    "missing_artifacts": missing_artifacts,
    "replay_elapsed_ms": elapsed_ms,
    "throughput_spans_per_sec": spans_per_sec,
    "verification": verification,
  }
}

///|
async fn write_moonsuite_trace_jsonl(
  workspace_root : String,
  trace_id : String,
  spans : Array[Json],
) -> Unit {
  let dir = moonsuite_traces_dir(workspace_root)
  @fs.mkdir(dir, permission=0o755, recursive=true) catch {
    _ => ()
  }
  let buf = StringBuilder()
  for span in spans {
    buf.write_string(span.stringify())
    buf.write_char('\n')
  }
  let path = moonsuite_trace_file_path(workspace_root, trace_id)
  let staging = path + "." + @async.now().to_string() + ".tmp"
  @fs.write_file(
    staging,
    buf.to_string(),
    create_mode=CreateNew,
    permission=0o644,
  )
  errdefer (@fs.remove(staging) catch { _ => () })
  @fs.rename(staging, path, replace=true)
}

///|
fn moonsuite_trace_import_rows(payload : Json) -> Array[Json]? {
  let rows = match json_object_field(payload, "spans") {
    Some(Array(items)) => items
    Some(_) => return None
    None => json_array_items(payload, "records")
  }
  if rows.is_empty() {
    return None
  }
  for row in rows {
    guard row is Object(fields) && !fields.is_empty() else { return None }
  }
  Some(rows)
}

///|
async fn read_moonsuite_trace_jsonl(
  workspace_root : String,
  trace_id : String,
) -> Array[Json]? {
  let path = moonsuite_trace_file_path(workspace_root, trace_id)
  if !@fs.exists(path) {
    return None
  }
  let raw = @fs.read_file(path).text() catch { _ => return None }
  let spans : Array[Json] = []
  for line in raw.split("\n") {
    let trimmed = line.trim().to_owned()
    if trimmed == "" {
      continue
    }
    let parsed = @json.parse(trimmed) catch { _ => continue }
    spans.push(parsed)
  }
  Some(spans)
}

///|
async fn route_moonsuite_traces_api(
  workspace_root : String,
  segments : Array[String],
  method_ : @http.RequestMethod,
  request_path : String,
  body : &@io.Reader,
  conn : @http.ServerConnection,
) -> Bool {
  match segments {
    ["api", "traces"] => {
      if !(method_ is Get || method_ is Head) {
        send_method_not_allowed_with_methods(conn, method_, ["GET", "HEAD"])
        return true
      }
      let dir = moonsuite_traces_dir(workspace_root)
      let items : Array[Json] = []
      if is_directory(dir) {
        for name in read_directory_names(dir, include_hidden=false) {
          if !name.has_suffix(".jsonl") {
            continue
          }
          let tid = name[0:name.length() - 6].to_owned()
          match read_moonsuite_trace_jsonl(workspace_root, tid) {
            Some(spans) => items.push(verify_moonsuite_trace_spans(tid, spans))
            None => ()
          }
        }
      }
      send_json(conn, method_, {
        "contract_id": "moonsuite.trace-list.v1",
        "traces": Json::array(items),
      })
      true
    }
    ["api", "traces", "ingest"] => {
      if !(method_ is Post) {
        send_method_not_allowed_with_methods(conn, method_, ["POST"])
        return true
      }
      let payload = match read_json_body(body) {
        Some(value) => value
        None => {
          send_api_error(conn, method_, 400, "Bad Request", "Invalid JSON body")
          return true
        }
      }
      let trace_id = json_string(payload, "trace_id", default="")
      if !is_safe_trace_id(trace_id) {
        send_api_error(
          conn, method_, 400, "Bad Request", "Valid trace_id is required",
        )
        return true
      }
      let source_format = json_string(payload, "source_format", default="auto")
      guard moonsuite_trace_import_rows(payload) is Some(raw_items) else {
        send_api_error(
          conn, method_, 400, "Bad Request", "Supply a nonempty array of span or record objects",
        )
        return true
      }
      let normalized : Array[Json] = []
      let mut idx = 0
      for item in raw_items {
        normalized.push(
          normalize_moonsuite_span(item, trace_id, source_format, idx),
        )
        idx += 1
      }
      write_moonsuite_trace_jsonl(workspace_root, trace_id, normalized) catch {
        error => {
          send_api_error(
            conn,
            method_,
            500,
            "Internal Server Error",
            moonflow_public_error_message(error),
          )
          return true
        }
      }
      let verification = verify_moonsuite_trace_spans(trace_id, normalized)
      send_json(conn, method_, {
        "contract_id": "moonsuite.trace-ingest.v1",
        "ok": true,
        "trace_id": trace_id,
        "ingested_spans": normalized.length(),
        "verification": verification,
      })
      true
    }
    ["api", "traces", trace_id] => {
      if !(method_ is Get || method_ is Head) {
        send_method_not_allowed_with_methods(conn, method_, ["GET", "HEAD"])
        return true
      }
      if !is_safe_trace_id(trace_id) {
        send_api_error(conn, method_, 400, "Bad Request", "Invalid trace_id")
        return true
      }
      match read_moonsuite_trace_jsonl(workspace_root, trace_id) {
        None => {
          send_api_error(conn, method_, 404, "Not Found", "Trace not found")
          true
        }
        Some(spans) => {
          let offset = match query_value(request_path, "offset") {
            Some(v) => parse_trace_nonneg_int(v, 0)
            None => 0
          }
          let limit = match query_value(request_path, "limit") {
            Some(v) => parse_trace_nonneg_int(v, 100)
            None => 100
          }
          let safe_offset = if offset < 0 { 0 } else { offset }
          let safe_limit = if limit <= 0 {
            100
          } else if limit > 1000 {
            1000
          } else {
            limit
          }
          let page : Array[Json] = []
          for i = safe_offset
              i < spans.length() && page.length() < safe_limit
              i = i + 1 {
            page.push(spans[i])
          }
          send_json(conn, method_, {
            "contract_id": "moonsuite.trace-detail.v1",
            "trace_id": trace_id,
            "total_spans": spans.length(),
            "offset": safe_offset,
            "limit": safe_limit,
            "verification": verify_moonsuite_trace_spans(trace_id, spans),
            "spans": Json::array(page),
          })
          true
        }
      }
    }
    ["api", "traces", trace_id, "verify"] => {
      if !(method_ is Post) {
        send_method_not_allowed_with_methods(conn, method_, ["POST"])
        return true
      }
      if !is_safe_trace_id(trace_id) {
        send_api_error(conn, method_, 400, "Bad Request", "Invalid trace_id")
        return true
      }
      match read_moonsuite_trace_jsonl(workspace_root, trace_id) {
        None => {
          send_api_error(conn, method_, 404, "Not Found", "Trace not found")
          true
        }
        Some(spans) => {
          send_json(
            conn,
            method_,
            verify_moonsuite_trace_spans(trace_id, spans),
          )
          true
        }
      }
    }
    ["api", "traces", trace_id, "replay"] => {
      if !(method_ is Post) {
        send_method_not_allowed_with_methods(conn, method_, ["POST"])
        return true
      }
      if !is_safe_trace_id(trace_id) {
        send_api_error(conn, method_, 400, "Bad Request", "Invalid trace_id")
        return true
      }
      match read_moonsuite_trace_jsonl(workspace_root, trace_id) {
        None => {
          send_api_error(conn, method_, 404, "Not Found", "Trace not found")
          true
        }
        Some(spans) => {
          let report = replay_moonsuite_trace_spans(
            workspace_root, trace_id, spans,
          )
          send_json(conn, method_, report)
          true
        }
      }
    }
    _ => false
  }
}

///|
fn parse_trace_nonneg_int(raw : String, fallback : Int32) -> Int32 {
  let trimmed = raw.trim().to_owned()
  if trimmed == "" {
    return fallback
  }
  let mut acc = 0
  for ch in trimmed {
    if ch < '0' || ch > '9' {
      return fallback
    }
    acc = acc * 10 + (ch.to_int() - '0'.to_int())
  }
  acc
}
