///|
/// ui/rabbita-desk/specialist-task-form.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_task_input_keys : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_valid_task_form : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_task_input_errors : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fill_task_form : Ref[@bridge.V] = Ref(@bridge.missing)
  // Task forms produce a new invocation, never a new creator revision or authority.
  v_task_input_keys.val = @bridge.value((v_template : @bridge.V) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.value(@bridge.kind(v_template)),
                  @bridge.value("string"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.call(v_template, "trim", [])),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_template, "length"),
                  @bridge.value(8000),
                  ">",
                ),
              )
            },
          ),
          () => {
            @bridge.call(v_template, "includes", [@bridge.value("\u{0000}")])
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "A task template must contain 1–8 {{input_name}} fields and fit 8,000 characters.",
          ),
        ]),
      )
    }
    let v_keys : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.construct(@bridge.global("Set"), [
            @bridge.call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.call(v_template, "matchAll", [
                      @bridge.construct(@bridge.global("RegExp"), [
                        @bridge.value("\\{\\{([a-z][a-z0-9_]{0,39})\\}\\}"),
                        @bridge.value("g"),
                      ]),
                    ]),
                  ]),
                ]),
              ),
              "map",
              [
                @bridge.value((v_match : @bridge.V) => {
                  @bridge.get(v_match, @bridge.text(@bridge.value(1)))
                }),
              ],
            ),
          ]),
        ]),
      ]),
    )
    let v_rest : @bridge.V = @bridge.call(v_template, "replace", [
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("\\{\\{([a-z][a-z0-9_]{0,39})\\}\\}"),
        @bridge.value("g"),
      ]),
      @bridge.value(""),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.get(v_keys, "length"))),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_keys, "length"),
                      @bridge.value(8),
                      ">",
                    ),
                  )
                },
              ),
              () => @bridge.call(v_rest, "includes", [@bridge.value("{{")]),
            ),
            () => @bridge.call(v_rest, "includes", [@bridge.value("}}")]),
          ),
          () => {
            @bridge.call(v_keys, "some", [
              @bridge.value((v_key : @bridge.V) => {
                @bridge.call(
                  @bridge.list([
                    @bridge.value("constructor"),
                    @bridge.value("prototype"),
                    @bridge.value("__proto__"),
                  ]),
                  "includes",
                  [v_key],
                )
              }),
            ])
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Use 1–8 distinct {{input_name}} fields: lowercase letters, numbers and underscores; start with a letter.",
          ),
        ]),
      )
    }
    return v_keys
  })
  v_valid_task_form.val = @bridge.value((v_form : @bridge.V) => {
    match
      @bridge.attempt(() => {
        return Some(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_form, "contract"),
                @bridge.value("moondesk.specialist-task-form.v1"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(
                    @bridge.invoke(v_task_input_keys.val, [
                      @bridge.get(v_form, "template"),
                    ]),
                    "length",
                  ),
                  @bridge.value(0),
                  ">",
                ),
              )
            },
          ),
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.value(false)
    }
    @bridge.missing
  })
  v_task_input_errors.val = @bridge.value((
    v_form : @bridge.V,
    v_values : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(@bridge.invoke(v_valid_task_form.val, [v_form])),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "This creator has no valid task form. Revise its template first.",
          ),
        ]),
      )
    }
    let v_errors : @bridge.V = @bridge.list([])
    for
      item_1175 in @bridge.entries(
        @bridge.invoke(v_task_input_keys.val, [@bridge.get(v_form, "template")]),
      ) {
      let v_key : @bridge.V = item_1175
      let v_value : @bridge.V = if @bridge.truth(
          @bridge.and_then(v_values, () => {
            @bridge.call(@bridge.global("Object"), "hasOwn", [v_values, v_key])
          }),
        ) {
        @bridge.get(v_values, @bridge.text(v_key))
      } else {
        @bridge.null_value
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.value(@bridge.kind(v_value)),
                    @bridge.value("string"),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.call(v_value, "trim", [])),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_value, "length"),
                    @bridge.value(4000),
                    ">",
                  ),
                )
              },
            ),
            () => @bridge.call(v_value, "includes", [@bridge.value("\u{0000}")]),
          ),
        ) {
        @bridge.call(v_errors, "push", [
          @bridge.value(
            "Enter " + @bridge.text(v_key) + " (1–4,000 characters).",
          ),
        ])
        |> ignore
      }
    }
    return v_errors
  })
  v_fill_task_form.val = @bridge.value((
    v_form : @bridge.V,
    v_values : @bridge.V,
  ) => {
    let v_errors : @bridge.V = @bridge.invoke(v_task_input_errors.val, [
      v_form, v_values,
    ])
    if @bridge.truth(@bridge.get(v_errors, "length")) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.get(v_errors, @bridge.text(@bridge.value(0))),
        ]),
      )
    }
    let v_task : @bridge.V = @bridge.call(
      @bridge.get(v_form, "template"),
      "replace",
      [
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("\\{\\{([a-z][a-z0-9_]{0,39})\\}\\}"),
          @bridge.value("g"),
        ]),
        @bridge.value((_v__ : @bridge.V, v_key : @bridge.V) => {
          @bridge.get(v_values, @bridge.text(v_key))
        }),
      ],
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_task, "length"),
            @bridge.value(8000),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "The filled task exceeds 8,000 characters. Shorten the inputs or template.",
          ),
        ]),
      )
    }
    return v_task
  })
  @bridge.object([
    ("taskInputKeys", v_task_input_keys.val),
    ("validTaskForm", v_valid_task_form.val),
    ("taskInputErrors", v_task_input_errors.val),
    ("fillTaskForm", v_fill_task_form.val),
  ])
}
