///|
/// docs/design/work-continuity/check-scope.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_host : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_root : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_folders : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_inspect : Ref[@bridge.V] = Ref(@bridge.missing)
    v_inspect.val = @bridge.value((v_book : @bridge.V) => {
      @bridge.promise(() => {
        let v_summary : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_url : @bridge.V = @bridge.checked_construct(
          @bridge.global("URL"),
          [@bridge.value("/api/moonclaw/runs"), v_host.val],
        )
        @bridge.checked_call(@bridge.get(v_url, "searchParams"), "set", [
          @bridge.value("workspace"),
          v_book,
        ])
        |> ignore
        let v_response : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.global("fetch"), [
            v_url,
            @bridge.object([
              (
                "signal",
                @bridge.checked_call(@bridge.global("AbortSignal"), "timeout", [
                  @bridge.value(15000),
                ]),
              ),
            ]),
          ]),
        )
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
          ) {
          return @bridge.invalid(
            @bridge.checked_invoke(@bridge.global("Error"), [
              @bridge.add(
                @bridge.value("Run listing returned HTTP "),
                @bridge.get(v_response, "status"),
              ),
            ]),
          )
        }
        let v_rows : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_response, "json", []),
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(@bridge.global("Array"), "isArray", [
                    v_rows,
                  ]),
                ),
              ),
              () => {
                @bridge.checked_call(v_rows, "some", [
                  @bridge.value((v_r : @bridge.V) => {
                    @bridge.value(!@bridge.truth(@bridge.get(v_r, "run_id")))
                  }),
                ])
              },
            ),
          ) {
          return @bridge.invalid(
            @bridge.checked_invoke(@bridge.global("Error"), [
              @bridge.value("Unexpected run listing"),
            ]),
          )
        }
        let v_ids : @bridge.V = @bridge.checked_construct(
          @bridge.global("Set"),
          [
            @bridge.checked_call(v_rows, "map", [
              @bridge.value((v_r : @bridge.V) => @bridge.get(v_r, "run_id")),
            ]),
          ],
        )
        v_summary.val = @bridge.object([
          ("rows", @bridge.get(v_rows, "length")),
          ("unique", @bridge.get(v_ids, "size")),
          (
            "labelledAsSelected",
            @bridge.get(
              @bridge.checked_call(v_rows, "filter", [
                @bridge.value((v_r : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_r, "book_id"), v_book),
                  )
                }),
              ]),
              "length",
            ),
          ),
          (
            "distinctTitles",
            @bridge.get(
              @bridge.checked_construct(@bridge.global("Set"), [
                @bridge.checked_call(v_rows, "map", [
                  @bridge.value((v_r : @bridge.V) => @bridge.get(v_r, "summary")),
                ]),
              ]),
              "size",
            ),
          ),
          (
            "noVisibleFiles",
            @bridge.get(
              @bridge.checked_call(v_rows, "filter", [
                @bridge.value((v_r : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_r, "artifacts"), "length"),
                      @bridge.value(0),
                    ),
                  )
                }),
              ]),
              "length",
            ),
          ),
        ])
        if @bridge.truth(v_root.val) {
          let v_scope : @bridge.V = @bridge.object([
            ("library", @bridge.value(0)),
            ("selectedFolder", @bridge.value(0)),
            ("other", @bridge.value(0)),
            ("unknown", @bridge.value(0)),
          ])
          for item_1666 in @bridge.entries(v_ids) {
            let v_id : @bridge.V = item_1666
            let v_source : @bridge.V = @bridge.checked_call(
              v_folders.val,
              "get",
              [v_id],
            )
            if @bridge.truth(@bridge.value(!@bridge.truth(v_source))) {
              ({
                let prior = @bridge.get(v_scope, "unknown")
                @bridge.put(
                  v_scope,
                  "unknown",
                  @bridge.add(@bridge.get(v_scope, "unknown"), @bridge.value(1)),
                )
                |> ignore
                prior
              })
              |> ignore
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    v_source,
                    @bridge.checked_invoke(@bridge.get(bindings, "resolve"), [
                      v_root.val,
                    ]),
                  ),
                ),
              ) {
              ({
                let prior = @bridge.get(v_scope, "library")
                @bridge.put(
                  v_scope,
                  "library",
                  @bridge.add(@bridge.get(v_scope, "library"), @bridge.value(1)),
                )
                |> ignore
                prior
              })
              |> ignore
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    v_source,
                    @bridge.checked_invoke(@bridge.get(bindings, "resolve"), [
                      v_root.val,
                      @bridge.value("books"),
                      @bridge.checked_call(v_book, "replace", [
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("^book-"),
                          @bridge.value(""),
                        ]),
                        @bridge.value(""),
                      ]),
                    ]),
                  ),
                ),
              ) {
              ({
                let prior = @bridge.get(v_scope, "selectedFolder")
                @bridge.put(
                  v_scope,
                  "selectedFolder",
                  @bridge.add(
                    @bridge.get(v_scope, "selectedFolder"),
                    @bridge.value(1),
                  ),
                )
                |> ignore
                prior
              })
              |> ignore
            } else {
              ({
                let prior = @bridge.get(v_scope, "other")
                @bridge.put(
                  v_scope,
                  "other",
                  @bridge.add(@bridge.get(v_scope, "other"), @bridge.value(1)),
                )
                |> ignore
                prior
              })
              |> ignore
            }
          }
          @bridge.put(v_summary.val, "sourceHints", v_scope) |> ignore
        }
        return @bridge.object([("summary", v_summary.val), ("ids", v_ids)])
      })
    })
    let group_311 : @bridge.V = @bridge.checked_call(
      @bridge.get(@bridge.global("process"), "argv"),
      "slice",
      [@bridge.value(2)],
    )
    v_host.val = @bridge.get(group_311, "0")
    let v_a : @bridge.V = @bridge.get(group_311, "1")
    let v_b : @bridge.V = @bridge.get(group_311, "2")
    v_root.val = @bridge.get(group_311, "3")
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_host.val)), () => {
              @bridge.value(!@bridge.truth(v_a))
            }),
            () => @bridge.value(!@bridge.truth(v_b)),
          ),
          () => @bridge.value(@bridge.equal(v_a, v_b)),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_invoke(@bridge.global("Error"), [
          @bridge.value(
            "Usage: node check-scope.mjs http://127.0.0.1:PORT BOOK_A BOOK_B [LIBRARY_ROOT]",
          ),
        ]),
      )
    }
    v_folders.val = @bridge.checked_construct(@bridge.global("Map"), [])
    if @bridge.truth(v_root.val) {
      let v_jobs : @bridge.V = @bridge.checked_invoke(
        @bridge.get(bindings, "join"),
        [v_root.val, @bridge.value(".moonsuite/products/moonclaw/jobs")],
      )
      for
        item_587 in @bridge.entries(
          @bridge.checked_call(
            @bridge.checked_invoke(@bridge.get(bindings, "readdirSync"), [
              v_jobs,
            ]),
            "filter",
            [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.call(v_n, "startsWith", [@bridge.value("run-")])
              }),
            ],
          ),
        ) {
        let v_name : @bridge.V = item_587
        match
          @bridge.attempt(() => {
            let group_680 : @bridge.V = @bridge.call(
              @bridge.global("JSON"),
              "parse",
              [
                @bridge.invoke(@bridge.get(bindings, "readFileSync"), [
                  @bridge.invoke(@bridge.get(bindings, "join"), [
                    v_jobs,
                    v_name,
                    @bridge.value("run.json"),
                  ]),
                  @bridge.value("utf8"),
                ]),
              ],
            )
            let v_run_id : @bridge.V = @bridge.get(group_680, "run_id")
            let v_source_workspace : @bridge.V = @bridge.get(
              group_680, "source_workspace",
            )
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(@bridge.equal(v_name, v_run_id)),
                  () => v_source_workspace,
                ),
              ) {
              @bridge.call(v_folders.val, "set", [
                v_name,
                @bridge.invoke(@bridge.get(bindings, "resolve"), [
                  v_source_workspace,
                ]),
              ])
              |> ignore
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
      }
    }
    let v_left : @bridge.V = @bridge.resolve(
      @bridge.checked_invoke(v_inspect.val, [v_a]),
    )
    let v_right : @bridge.V = @bridge.resolve(
      @bridge.checked_invoke(v_inspect.val, [v_b]),
    )
    let v_shared : @bridge.V = @bridge.get(
      @bridge.checked_call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.get(v_left, "ids"),
            ]),
          ]),
        ),
        "filter",
        [
          @bridge.value((v_id : @bridge.V) => {
            @bridge.call(@bridge.get(v_right, "ids"), "has", [v_id])
          }),
        ],
      ),
      "length",
    )
    @bridge.checked_call(@bridge.global("console"), "log", [
      @bridge.checked_call(@bridge.global("JSON"), "stringify", [
        @bridge.object([
          ("first", @bridge.get(v_left, "summary")),
          ("second", @bridge.get(v_right, "summary")),
          ("shared", v_shared),
        ]),
        @bridge.null_value,
        @bridge.value(2),
      ]),
    ])
    |> ignore
    @bridge.object([])
  })
}
