///|
/// ui/desk-web/pages/desk-living.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_send : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_esc : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
  v_render.val = @bridge.value(() => {
    let v_items : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(@bridge.value(!@bridge.truth(v_state.val))) {
      return @bridge.missing
    }
    @bridge.put(
      @bridge.global("document"),
      "title",
      @bridge.get(v_state.val, "title"),
    )
    |> ignore
    @bridge.put(
      @bridge.call(@bridge.global("document"), "querySelector", [
        @bridge.value("#kind"),
      ]),
      "textContent",
      @bridge.call(
        @bridge.invoke(@bridge.global("String"), [
          @bridge.alternative(@bridge.get(v_state.val, "kind"), () => {
            @bridge.value("living artifact")
          }),
        ]),
        "replace",
        [@bridge.value("-"), @bridge.value(" ")],
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.call(@bridge.global("document"), "querySelector", [
        @bridge.value("#title"),
      ]),
      "textContent",
      @bridge.get(v_state.val, "title"),
    )
    |> ignore
    @bridge.put(
      @bridge.call(@bridge.global("document"), "querySelector", [
        @bridge.value("#purpose"),
      ]),
      "textContent",
      @bridge.alternative(@bridge.get(v_state.val, "purpose"), () => {
        @bridge.value("")
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.call(@bridge.global("document"), "querySelector", [
        @bridge.value("#status"),
      ]),
      "textContent",
      @bridge.value("Saved in this MoonBook"),
    )
    |> ignore
    v_items.val = if @bridge.truth(
        @bridge.call(@bridge.global("Array"), "isArray", [
          @bridge.get(v_state.val, "items"),
        ]),
      ) {
      @bridge.get(v_state.val, "items")
    } else {
      @bridge.list([])
    }
    @bridge.put(
      @bridge.call(@bridge.global("document"), "querySelector", [
        @bridge.value("#count"),
      ]),
      "textContent",
      @bridge.value(
        "" +
        @bridge.text(@bridge.get(v_items.val, "length")) +
        " item" +
        @bridge.text(
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_items.val, "length"),
                  @bridge.value(1),
                ),
              ),
            ) {
            @bridge.value("")
          } else {
            @bridge.value("s")
          },
        ) +
        "",
      ),
    )
    |> ignore
    let v_root : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "querySelector",
      [@bridge.value("#items")],
    )
    @bridge.call(v_root, "replaceChildren", []) |> ignore
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_items.val, "length"))),
      ) {
      let v_empty : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("div")],
      )
      @bridge.put(v_empty, "className", @bridge.value("empty")) |> ignore
      @bridge.put(
        v_empty,
        "textContent",
        @bridge.value("Add the first item to make this artifact useful."),
      )
      |> ignore
      @bridge.call(v_root, "append", [v_empty]) |> ignore
      return @bridge.missing
    }
    for item_998 in @bridge.entries(v_items.val) {
      let v_item : @bridge.V = item_998
      let v_row : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("div")],
      )
      @bridge.put(
        v_row,
        "className",
        @bridge.value(
          "item" +
          @bridge.text(
            if @bridge.truth(@bridge.get(v_item, "done")) {
              @bridge.value(" done")
            } else {
              @bridge.value("")
            },
          ) +
          "",
        ),
      )
      |> ignore
      let v_toggle : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("input")],
      )
      @bridge.put(v_toggle, "type", @bridge.value("checkbox")) |> ignore
      @bridge.put(
        v_toggle,
        "checked",
        @bridge.invoke(@bridge.global("Boolean"), [@bridge.get(v_item, "done")]),
      )
      |> ignore
      @bridge.call(v_toggle, "addEventListener", [
        @bridge.value("change"),
        @bridge.value(() => {
          @bridge.invoke(v_send.val, [
            @bridge.value("command"),
            @bridge.object([
              ("command", @bridge.value("toggle-item")),
              ("item_id", @bridge.get(v_item, "id")),
            ]),
          ])
        }),
      ])
      |> ignore
      let v_label : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("label")],
      )
      let v_strong : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("strong")],
      )
      @bridge.put(
        v_strong,
        "textContent",
        @bridge.invoke(v_esc.val, [@bridge.get(v_item, "label")]),
      )
      |> ignore
      let v_source : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("small")],
      )
      @bridge.put(
        v_source,
        "textContent",
        if @bridge.truth(@bridge.get(v_item, "source")) {
          @bridge.value(
            "Source: " +
            @bridge.text(
              @bridge.invoke(v_esc.val, [@bridge.get(v_item, "source")]),
            ) +
            "",
          )
        } else {
          @bridge.value("")
        },
      )
      |> ignore
      @bridge.call(v_label, "append", [v_strong, v_source]) |> ignore
      let v_value : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("input")],
      )
      @bridge.put(v_value, "className", @bridge.value("value")) |> ignore
      @bridge.put(
        v_value,
        "value",
        @bridge.invoke(v_esc.val, [@bridge.get(v_item, "value")]),
      )
      |> ignore
      @bridge.put(v_value, "placeholder", @bridge.value("Value or note"))
      |> ignore
      @bridge.put(v_value, "maxLength", @bridge.value(4000)) |> ignore
      @bridge.call(v_value, "addEventListener", [
        @bridge.value("change"),
        @bridge.value(() => {
          @bridge.invoke(v_send.val, [
            @bridge.value("command"),
            @bridge.object([
              ("command", @bridge.value("set-value")),
              ("item_id", @bridge.get(v_item, "id")),
              ("value", @bridge.get(v_value, "value")),
            ]),
          ])
        }),
      ])
      |> ignore
      @bridge.call(v_row, "append", [v_toggle, v_label, v_value]) |> ignore
      @bridge.call(v_root, "append", [v_row]) |> ignore
    }
    @bridge.missing
  })
  let v_artifact_id : @bridge.V = @bridge.value("__MOONDESK_ARTIFACT_ID__")
  let v_contract : @bridge.V = @bridge.value(
    "moondesk.living-artifact-message.v1",
  )
  v_state.val = @bridge.null_value
  v_send.val = @bridge.value((v_type : @bridge.V, arg_1 : @bridge.V) => {
    let v_detail : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.object([]))
    @bridge.call(@bridge.global("parent"), "postMessage", [
      {
        let object_160 = @bridge.object([])
        @bridge.put(object_160, "contract", v_contract) |> ignore
        @bridge.put(object_160, "type", v_type) |> ignore
        @bridge.put(object_160, "artifact_id", v_artifact_id) |> ignore
        @bridge.call(@bridge.global("Object"), "assign", [object_160, v_detail])
        |> ignore
        object_160
      },
      @bridge.value("*"),
    ])
  })
  v_esc.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.invoke(@bridge.global("String"), [
      @bridge.or_else(v_value, () => @bridge.value("")),
    ])
  })
  @bridge.call(@bridge.global("window"), "addEventListener", [
    @bridge.value("message"),
    @bridge.value((v_event : @bridge.V) => {
      let v_value : @bridge.V = @bridge.alternative(
        @bridge.get(v_event, "data"),
        () => @bridge.object([]),
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_value, "contract"),
                @bridge.value("moondesk.living-artifact-host.v1"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_value, "artifact_id"),
                  v_artifact_id,
                ),
              )
            },
          ),
        ) {
        return @bridge.missing
      }
      ({
        v_state.val = @bridge.get(v_value, "artifact")
        v_state.val
      })
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.call(
    @bridge.call(@bridge.global("document"), "querySelector", [
      @bridge.value("#add"),
    ]),
    "addEventListener",
    [
      @bridge.value("submit"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.call(v_event, "preventDefault", []) |> ignore
        let v_data : @bridge.V = @bridge.construct(@bridge.global("FormData"), [
          @bridge.get(v_event, "currentTarget"),
        ])
        @bridge.invoke(v_send.val, [
          @bridge.value("command"),
          @bridge.object([
            ("command", @bridge.value("add-item")),
            ("label", @bridge.call(v_data, "get", [@bridge.value("label")])),
            ("value", @bridge.call(v_data, "get", [@bridge.value("value")])),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(v_event, "currentTarget"), "reset", [])
        |> ignore
        @bridge.missing
      }),
    ],
  )
  |> ignore
  @bridge.invoke(v_send.val, [@bridge.value("ready")]) |> ignore
  @bridge.object([])
}
