///|
/// ui/rabbita-desk/review-findings.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v__k_e_y : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_safe_local_storage : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_read_review_findings : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_save_review_findings : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_link_submitted_findings : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reconcile_review_finding : Ref[@bridge.V] = Ref(@bridge.missing)
  v_read_review_findings.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_storage : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.invoke(v_safe_local_storage.val, [])
    })
    match
      @bridge.attempt(() => {
        let v_value : @bridge.V = @bridge.call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.alternative(
              @bridge.method_if(v_storage, "getItem", [v__k_e_y.val]),
              () => @bridge.value("[]"),
            ),
          ],
        )
        return Some(
          if @bridge.truth(
              @bridge.call(@bridge.global("Array"), "isArray", [v_value]),
            ) {
            v_value
          } else {
            @bridge.list([])
          },
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.list([])
    }
    @bridge.missing
  })
  v_save_review_findings.val = @bridge.value((
    v_findings : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_storage : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.invoke(v_safe_local_storage.val, [])
    })
    match
      @bridge.attempt(() => {
        @bridge.method_if(v_storage, "setItem", [
          v__k_e_y.val,
          @bridge.call(@bridge.global("JSON"), "stringify", [v_findings]),
        ])
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    @bridge.missing
  })
  v_link_submitted_findings.val = @bridge.value((
    v_findings : @bridge.V,
    v_submission : @bridge.V,
  ) => {
    let v_text : @bridge.V = @bridge.call(@bridge.global("JSON"), "stringify", [
      @bridge.alternative(@bridge.get(v_submission, "contexts"), () => {
        @bridge.list([])
      }),
    ])
    return @bridge.call(v_findings, "map", [
      @bridge.value((v_finding : @bridge.V) => {
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_finding, "workspaceId"),
                  @bridge.get(v_submission, "workspaceId"),
                ),
              ),
              () => {
                @bridge.call(v_text, "includes", [
                  @bridge.value(
                    "[Review finding " +
                    @bridge.text(@bridge.get(v_finding, "id")) +
                    "]",
                  ),
                ])
              },
            ),
          ) {
          let object_776 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_776, v_finding,
          ])
          |> ignore
          @bridge.put(
            object_776,
            "sessionId",
            @bridge.get(v_submission, "sessionId"),
          )
          |> ignore
          @bridge.put(
            object_776,
            "clientTurnId",
            @bridge.alternative(@bridge.get(v_submission, "clientTurnId"), () => {
              @bridge.value("")
            }),
          )
          |> ignore
          @bridge.put(object_776, "status", @bridge.value("submitted"))
          |> ignore
          object_776
        } else {
          v_finding
        }
      }),
    ])
  })
  v_reconcile_review_finding.val = @bridge.value((
    v_finding : @bridge.V,
    v_conversation : @bridge.V,
  ) => {
    let v_turn : Ref[@bridge.V] = Ref(@bridge.missing)
    v_turn.val = @bridge.call(
      @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_conversation]),
          ]),
        ),
        "reverse",
        [],
      ),
      "find",
      [
        @bridge.value((v_turn : @bridge.V) => {
          @bridge.call(
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.alternative(@bridge.get(v_turn, "user"), () => {
                @bridge.object([])
              }),
            ]),
            "includes",
            [
              @bridge.value(
                "[Review finding " +
                @bridge.text(@bridge.get(v_finding, "id")) +
                "]",
              ),
            ],
          )
        }),
      ],
    )
    return if @bridge.truth(v_turn.val) {
      let object_1122 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [object_1122, v_finding])
      |> ignore
      @bridge.put(
        object_1122,
        "commandId",
        @bridge.get(v_turn.val, "command_id"),
      )
      |> ignore
      @bridge.put(object_1122, "taskStatus", @bridge.get(v_turn.val, "status"))
      |> ignore
      @bridge.put(
        object_1122,
        "taskAnswer",
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.get(@bridge.get(v_turn.val, "assistant"), "content"),
              () => @bridge.get(@bridge.get(v_turn.val, "assistant"), "message"),
            ),
            () => @bridge.get(@bridge.get(v_turn.val, "assistant"), "text"),
          ),
          () => @bridge.value(""),
        ),
      )
      |> ignore
      object_1122
    } else {
      v_finding
    }
  })
  v__k_e_y.val = @bridge.value("moondesk.review.findings.v1")
  v_safe_local_storage.val = @bridge.value(() => {
    match
      @bridge.attempt(() => {
        return Some(@bridge.get(@bridge.global("globalThis"), "localStorage"))
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.null_value
    }
    @bridge.missing
  })
  @bridge.object([
    ("readReviewFindings", v_read_review_findings.val),
    ("saveReviewFindings", v_save_review_findings.val),
    ("linkSubmittedFindings", v_link_submitted_findings.val),
    ("reconcileReviewFinding", v_reconcile_review_finding.val),
  ])
}
