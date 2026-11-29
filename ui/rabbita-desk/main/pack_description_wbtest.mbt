///|
fn pack_default_description(pack : PackAppRecord) -> String {
  if pack.description.trim() != "" {
    pack.description
  } else {
    "An installed \{pack.kind} with \{pack.workflow_count} workflow(s), \{pack.tool_count} tool(s), and \{pack.entrypoint_count} app surface(s)."
  }
}
