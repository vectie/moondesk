///|
/// Rabbita's HTTP operation discards non-2xx bodies. These edits need the
/// returned server version on conflict, including the empty string.
fn post_workspace_edit(
  url : String,
  body : Json,
  receive : (Result[Json, Error]) -> @rabbita.Cmd,
) -> @rabbita.Cmd {
  @cmd.custom_cmd(scheduler => {
    let request = @bridge.checked_invoke(@bridge.global("fetch"), [
      @bridge.value(url),
      @bridge.object([
        ("method", @bridge.value("POST")),
        (
          "headers",
          @bridge.object([("content-type", @bridge.value("application/json"))]),
        ),
        ("body", @bridge.value(body.stringify())),
      ]),
    ]) catch {
      err => {
        scheduler.add(receive(Err(err)))
        return
      }
    }
    @bridge.promise(() => {
      let result : Result[Json, Error] = try {
        let response = @bridge.resolve(request)
        let text = @bridge.resolve(@bridge.checked_call(response, "text", []))
        let payload = @json.parse(@bridge.text(text))
        if @bridge.truth(@bridge.get(response, "ok")) {
          Ok(payload)
        } else if payload is Object(fields) && !(payload is { "ok": true, .. }) {
          // Keep the HTTP status authoritative even for older error payloads.
          let status : Int32 = @bridge.get(response, "status").cast()
          fields["code"] = Json::number(status.to_double())
          Ok(payload)
        } else {
          Err(@http.HttpError::RequestError("Unexpected workspace response"))
        }
      } catch {
        error => Err(error)
      }
      scheduler.add(receive(result))
      @bridge.missing
    })
    |> ignore
  })
}
