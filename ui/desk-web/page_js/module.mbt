///|
/// ui/rabbita-desk/fixtures/moonleaf/page.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_labels : @bridge.V = @bridge.resolve(
      @bridge.checked_call(
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.global("fetch"), [
            @bridge.value("/en-US.json"),
          ]),
        ),
        "json",
        [],
      ),
    )
    @bridge.put(
      @bridge.global("window"),
      "MoonSuiteI18n",
      @bridge.object([
        (
          "message",
          @bridge.value((v_key : @bridge.V, v_args : @bridge.V) => {
            @bridge.call(
              @bridge.call(
                @bridge.get(v_labels, @bridge.text(v_key)),
                "replaceAll",
                [@bridge.value("{count}"), @bridge.get(v_args, "count")],
              ),
              "replaceAll",
              [@bridge.value("{total}"), @bridge.get(v_args, "total")],
            )
          }),
        ),
      ]),
    )
    |> ignore
    let v_count_ink : @bridge.V = @bridge.value((v_canvas : @bridge.V) => {
      let v_pixels : @bridge.V = @bridge.get(
        @bridge.call(
          @bridge.call(v_canvas, "getContext", [@bridge.value("2d")]),
          "getImageData",
          [
            @bridge.value(0),
            @bridge.value(0),
            @bridge.get(v_canvas, "width"),
            @bridge.get(v_canvas, "height"),
          ],
        ),
        "data",
      )
      let mut v_red : @bridge.V = @bridge.value(0)
      let mut v_black : @bridge.V = @bridge.value(0)
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        while @bridge.truth(
                @bridge.value(
                  @bridge.compare(v_i, @bridge.get(v_pixels, "length"), "<"),
                ),
              ) {
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_pixels, @bridge.text(v_i)),
                      @bridge.value(180),
                      ">",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(
                          v_pixels,
                          @bridge.text(@bridge.add(v_i, @bridge.value(1))),
                        ),
                        @bridge.value(100),
                        "<",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(
                        v_pixels,
                        @bridge.text(@bridge.add(v_i, @bridge.value(2))),
                      ),
                      @bridge.value(100),
                      "<",
                    ),
                  )
                },
              ),
            ) {
            ({
              let prior = v_red
              ({
                v_red = @bridge.add(v_red, @bridge.value(1))
                v_red
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_pixels, @bridge.text(v_i)),
                      @bridge.value(100),
                      "<",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(
                          v_pixels,
                          @bridge.text(@bridge.add(v_i, @bridge.value(1))),
                        ),
                        @bridge.value(100),
                        "<",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(
                        v_pixels,
                        @bridge.text(@bridge.add(v_i, @bridge.value(2))),
                      ),
                      @bridge.value(100),
                      "<",
                    ),
                  )
                },
              ),
            ) {
            ({
              let prior = v_black
              ({
                v_black = @bridge.add(v_black, @bridge.value(1))
                v_black
              })
              |> ignore
              prior
            })
            |> ignore
          }
          ({
            v_i = @bridge.add(v_i, @bridge.value(4))
            v_i
          })
          |> ignore
        }
      }
      @bridge.put(@bridge.get(v_canvas, "dataset"), "red", v_red) |> ignore
      @bridge.put(@bridge.get(v_canvas, "dataset"), "black", v_black) |> ignore
      let v_probe : @bridge.V = @bridge.value((v_x : @bridge.V, v_y : @bridge.V) => {
        let v_offset : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(4)) *
          @bridge.number(
            @bridge.add(
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "floor", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_y) *
                          @bridge.number(@bridge.get(v_canvas, "height")),
                        ),
                      ) /
                      @bridge.number(@bridge.value(240)),
                    ),
                  ]),
                ) *
                @bridge.number(@bridge.get(v_canvas, "width")),
              ),
              @bridge.call(@bridge.global("Math"), "floor", [
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_x) *
                      @bridge.number(@bridge.get(v_canvas, "width")),
                    ),
                  ) /
                  @bridge.number(@bridge.value(320)),
                ),
              ]),
            ),
          ),
        )
        return @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_pixels, "slice", [
            v_offset,
            @bridge.add(v_offset, @bridge.value(3)),
          ]),
        ])
      })
      @bridge.put(
        @bridge.get(v_canvas, "dataset"),
        "colors",
        @bridge.call(@bridge.global("JSON"), "stringify", [
          @bridge.call(
            @bridge.list([
              @bridge.list([@bridge.value(84), @bridge.value(145)]),
              @bridge.list([@bridge.value(86), @bridge.value(145)]),
              @bridge.list([@bridge.value(84), @bridge.value(205)]),
              @bridge.list([@bridge.value(86), @bridge.value(205)]),
              @bridge.list([@bridge.value(230), @bridge.value(190)]),
              @bridge.list([@bridge.value(235), @bridge.value(140)]),
              @bridge.list([@bridge.value(30), @bridge.value(60)]),
              @bridge.list([@bridge.value(235), @bridge.value(63)]),
            ]),
            "map",
            [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_1144 : @bridge.V = arg_0
                let v_x : @bridge.V = @bridge.get(group_1144, "0")
                let v_y : @bridge.V = @bridge.get(group_1144, "1")
                @bridge.invoke(v_probe, [v_x, v_y])
              }),
            ],
          ),
        ]),
      )
      |> ignore
      @bridge.missing
    })
    let v_editor : @bridge.V = @bridge.checked_call(
      @bridge.global("document"),
      "querySelector",
      [@bridge.value("#editor")],
    )
    @bridge.checked_call(
      @bridge.checked_construct(@bridge.global("MutationObserver"), [
        @bridge.value((v_changes : @bridge.V) => {
          for item_1248 in @bridge.entries(v_changes) {
            let v_change : @bridge.V = item_1248
            for
              item_1277 in @bridge.entries(@bridge.get(v_change, "addedNodes")) {
              let v_node : @bridge.V = item_1277
              if @bridge.truth(
                  @bridge.call(
                    @bridge.get(
                      @bridge.global("HTMLCanvasElement"),
                      "prototype",
                    ),
                    "isPrototypeOf",
                    [v_node],
                  ),
                ) {
                @bridge.invoke(v_count_ink, [v_node]) |> ignore
              }
            }
          }
          @bridge.missing
        }),
      ]),
      "observe",
      [
        v_editor,
        @bridge.object([
          ("childList", @bridge.value(true)),
          ("subtree", @bridge.value(true)),
        ]),
      ],
    )
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "installWikiDocxRuntime"), [])
    |> ignore
    @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "buildMoonStemPreview"), [
        v_editor,
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.global("fetch"), [
            @bridge.value("/sample.pdf"),
          ]),
        ),
      ]),
    )
    |> ignore
    for
      item_1507 in @bridge.entries(
        @bridge.list([@bridge.value("truetype"), @bridge.value("graphics")]),
      ) {
      let v_kind : @bridge.V = item_1507
      @bridge.put(
        @bridge.checked_call(@bridge.global("document"), "getElementById", [
          v_kind,
        ]),
        "onclick",
        @bridge.value(() => {
          @bridge.promise(() => {
            @bridge.resolve(
              @bridge.checked_invoke(
                @bridge.get(bindings, "buildMoonStemPreview"),
                [
                  v_editor,
                  @bridge.resolve(
                    @bridge.checked_invoke(@bridge.global("fetch"), [
                      @bridge.add(
                        @bridge.add(@bridge.value("/"), v_kind),
                        @bridge.value(".pdf"),
                      ),
                    ]),
                  ),
                ],
              ),
            )
            |> ignore
            @bridge.put(@bridge.get(v_editor, "dataset"), "complete", v_kind)
            |> ignore
            @bridge.missing
          })
        }),
      )
      |> ignore
    }
    @bridge.object([])
  })
}
