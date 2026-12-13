///|
/// ui/rabbita-desk/provider-connection-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_parse_provider_connection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_provider_connection_request : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_decode_provider_connection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_connection_preview : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_current_dialog : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_t : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_node : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_open_provider_connection : Ref[@bridge.V] = Ref(@bridge.missing)
  v_parse_provider_connection.val = @bridge.value((v_text : @bridge.V) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.value(@bridge.kind(v_text)),
              @bridge.value("string"),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(
                  @bridge.call(
                    @bridge.construct(@bridge.global("TextEncoder"), []),
                    "encode",
                    [v_text],
                  ),
                  "length",
                ),
                @bridge.value(8192),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Invalid connection settings."),
        ]),
      )
    }
    let mut v_value : @bridge.V = @bridge.missing
    match
      @bridge.attempt(() => {
        ({
          v_value = @bridge.call(@bridge.global("JSON"), "parse", [v_text])
          v_value
        })
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) =>
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value("Invalid connection settings."),
          ]),
        )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_value)), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_value, "version"),
                @bridge.value("openai.connection.v1"),
              ),
            )
          }),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_value, "api"),
                @bridge.value("chat.completions"),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Unsupported connection format."),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.value(@bridge.kind(@bridge.get(v_value, "base_url"))),
                @bridge.value("string"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_value, "base_url"), "length"),
                  @bridge.value(2048),
                  ">",
                ),
              )
            },
          ),
          () => {
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("[\\s\\\\?#@]"),
                @bridge.value(""),
              ]),
              "test",
              [@bridge.get(v_value, "base_url")],
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Invalid provider URL."),
        ]),
      )
    }
    let mut v_url : @bridge.V = @bridge.missing
    match
      @bridge.attempt(() => {
        ({
          v_url = @bridge.construct(@bridge.global("URL"), [
            @bridge.get(v_value, "base_url"),
          ])
          v_url
        })
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) =>
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value("Invalid provider URL."),
          ]),
        )
    }
    let v_loopback : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value("localhost"),
        @bridge.value("127.0.0.1"),
        @bridge.value("[::1]"),
      ]),
      "includes",
      [@bridge.get(v_url, "hostname")],
    )
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_url, "protocol"),
              @bridge.value("https:"),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_url, "protocol"),
                      @bridge.value("http:"),
                    ),
                  ),
                  () => v_loopback,
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Use HTTPS for a remote provider."),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.get(v_url, "username"), () => {
            @bridge.get(v_url, "password")
          }),
          () => {
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("\\/chat\\/completions\\/?$"),
                @bridge.value(""),
              ]),
              "test",
              [@bridge.get(v_url, "pathname")],
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Use the API base URL."),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.value(@bridge.kind(@bridge.get(v_value, "api_key"))),
                @bridge.value("string"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("^[\\x21-\\x7e]{1,512}$"),
                      @bridge.value(""),
                    ]),
                    "test",
                    [@bridge.get(v_value, "api_key")],
                  ),
                ),
              )
            },
          ),
          () => {
            @bridge.call(@bridge.get(v_value, "api_key"), "startsWith", [
              @bridge.value("api-key-"),
            ])
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Use an API secret, not a key record ID."),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.value(@bridge.kind(@bridge.get(v_value, "model"))),
              @bridge.value("string"),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("^[\\x21-\\x7e]{1,256}$"),
                    @bridge.value(""),
                  ]),
                  "test",
                  [@bridge.get(v_value, "model")],
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Invalid model ID."),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Number"), "isInteger", [
                  @bridge.get(v_value, "max_output_tokens"),
                ]),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_value, "max_output_tokens"),
                  @bridge.value(1),
                  "<",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_value, "max_output_tokens"),
                @bridge.value(131072),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Invalid output limit."),
        ]),
      )
    }
    return @bridge.object([
      ("version", @bridge.get(v_value, "version")),
      ("api", @bridge.get(v_value, "api")),
      (
        "base_url",
        @bridge.call(@bridge.get(v_value, "base_url"), "replace", [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("\\/$"),
            @bridge.value(""),
          ]),
          @bridge.value(""),
        ]),
      ),
      ("api_key", @bridge.get(v_value, "api_key")),
      ("model", @bridge.get(v_value, "model")),
      ("max_output_tokens", @bridge.get(v_value, "max_output_tokens")),
    ])
  })
  v_provider_connection_request.val = @bridge.value((v_value : @bridge.V) => {
    let v_settings : @bridge.V = @bridge.invoke(
      v_parse_provider_connection.val,
      [@bridge.call(@bridge.global("JSON"), "stringify", [v_value])],
    )
    return @bridge.object([
      ("method", @bridge.value("POST")),
      ("credentials", @bridge.value("same-origin")),
      ("cache", @bridge.value("no-store")),
      ("redirect", @bridge.value("error")),
      (
        "headers",
        @bridge.object([
          ("Content-Type", @bridge.value("application/json")),
          ("Accept", @bridge.value("application/json")),
        ]),
      ),
      ("body", @bridge.call(@bridge.global("JSON"), "stringify", [v_settings])),
    ])
  })
  v_decode_provider_connection.val = @bridge.value((v_image_data : @bridge.V) => {
    let v_decoded : @bridge.V = @bridge.invoke(@bridge.get(bindings, "jsQR"), [
      @bridge.get(v_image_data, "data"),
      @bridge.get(v_image_data, "width"),
      @bridge.get(v_image_data, "height"),
      @bridge.object([("inversionAttempts", @bridge.value("dontInvert"))]),
    ])
    return if @bridge.truth(v_decoded) {
      @bridge.invoke(v_parse_provider_connection.val, [
        @bridge.get(v_decoded, "data"),
      ])
    } else {
      @bridge.null_value
    }
  })
  v_node.val = @bridge.value((v_tag : @bridge.V, v_text : @bridge.V) => {
    let v_result : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [v_tag],
    )
    if @bridge.truth(v_text) {
      @bridge.put(v_result, "textContent", v_text) |> ignore
    }
    return v_result
  })
  v_open_provider_connection.val = @bridge.value(() => {
    let v_accept : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(v_current_dialog.val) {
      @bridge.call(v_current_dialog.val, "focus", []) |> ignore
      return @bridge.missing
    }
    let v_trigger : @bridge.V = @bridge.get(
      @bridge.global("document"),
      "activeElement",
    )
    let v_dialog : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("dialog"),
    ])
    @bridge.put(
      v_dialog,
      "className",
      @bridge.value("provider-connection-dialog"),
    )
    |> ignore
    @bridge.call(v_dialog, "setAttribute", [
      @bridge.value("aria-labelledby"),
      @bridge.value("provider-connection-title"),
    ])
    |> ignore
    let v_title : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("h2"),
      @bridge.invoke(v_t.val, [
        @bridge.value("Connect a model"),
        @bridge.value("连接模型"),
      ]),
    ])
    @bridge.put(v_title, "id", @bridge.value("provider-connection-title"))
    |> ignore
    let v_message : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("p"),
      @bridge.invoke(v_t.val, [
        @bridge.value("Scan the private connection QR from your model service."),
        @bridge.value("扫描模型服务页面中的私密连接二维码。"),
      ]),
    ])
    let v_status : @bridge.V = @bridge.invoke(v_node.val, [@bridge.value("p")])
    @bridge.call(v_status, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("status"),
    ])
    |> ignore
    let v_camera : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("button"),
      @bridge.invoke(v_t.val, [
        @bridge.value("Use camera"),
        @bridge.value("使用摄像头"),
      ]),
    ])
    @bridge.put(v_camera, "type", @bridge.value("button")) |> ignore
    let v_file_label : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("label"),
      @bridge.invoke(v_t.val, [
        @bridge.value("Choose QR image"),
        @bridge.value("选择二维码图片"),
      ]),
    ])
    let v_file : @bridge.V = @bridge.invoke(v_node.val, [@bridge.value("input")])
    @bridge.put(v_file, "type", @bridge.value("file")) |> ignore
    @bridge.put(v_file, "accept", @bridge.value("image/*")) |> ignore
    @bridge.call(v_file_label, "append", [v_file]) |> ignore
    let v_video : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("video"),
    ])
    @bridge.put(v_video, "autoplay", @bridge.value(true)) |> ignore
    @bridge.put(v_video, "playsInline", @bridge.value(true)) |> ignore
    @bridge.put(v_video, "hidden", @bridge.value(true)) |> ignore
    let v_advanced : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("details"),
    ])
    @bridge.call(v_advanced, "append", [
      @bridge.invoke(v_node.val, [
        @bridge.value("summary"),
        @bridge.invoke(v_t.val, [
          @bridge.value("Paste connection settings"),
          @bridge.value("粘贴连接配置"),
        ]),
      ]),
    ])
    |> ignore
    let v_text : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("textarea"),
    ])
    @bridge.put(v_text, "maxLength", @bridge.value(8192)) |> ignore
    @bridge.put(v_text, "autocomplete", @bridge.value("off")) |> ignore
    @bridge.call(v_text, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.invoke(v_t.val, [
        @bridge.value("Private connection JSON"),
        @bridge.value("私密连接 JSON"),
      ]),
    ])
    |> ignore
    let v_parse : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("button"),
      @bridge.invoke(v_t.val, [
        @bridge.value("Review settings"),
        @bridge.value("预览配置"),
      ]),
    ])
    @bridge.put(v_parse, "type", @bridge.value("button")) |> ignore
    @bridge.call(v_advanced, "append", [v_text, v_parse]) |> ignore
    let v_preview : @bridge.V = @bridge.invoke(v_node.val, [@bridge.value("dl")])
    @bridge.put(v_preview, "hidden", @bridge.value(true)) |> ignore
    let v_privacy : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("p"),
      @bridge.invoke(v_t.val, [
        @bridge.value(
          "Review the destination before connecting. Your model gateway saves the API key; QR images stay on this device.",
        ),
        @bridge.value(
          "连接前请核对服务地址。API 密钥交由模型网关保存，二维码图片仅在本机处理。",
        ),
      ]),
    ])
    let v_actions : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("div"),
    ])
    @bridge.put(
      v_actions,
      "className",
      @bridge.value("provider-connection-actions"),
    )
    |> ignore
    let v_cancel : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("button"),
      @bridge.invoke(v_t.val, [@bridge.value("Cancel"), @bridge.value("取消")]),
    ])
    @bridge.put(v_cancel, "type", @bridge.value("button")) |> ignore
    let v_connect : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("button"),
      @bridge.invoke(v_t.val, [
        @bridge.value("Connect"),
        @bridge.value("连接"),
      ]),
    ])
    @bridge.put(v_connect, "type", @bridge.value("button")) |> ignore
    @bridge.put(v_connect, "disabled", @bridge.value(true)) |> ignore
    @bridge.call(v_actions, "append", [v_cancel, v_connect]) |> ignore
    @bridge.call(v_dialog, "append", [
      v_title, v_message, v_camera, v_file_label, v_video, v_advanced, v_preview,
      v_privacy, v_status, v_actions,
    ])
    |> ignore
    let mut v_candidate : @bridge.V = @bridge.null_value
    let mut v_stream : @bridge.V = @bridge.null_value
    let mut v_timer : @bridge.V = @bridge.null_value
    let mut v_closed : @bridge.V = @bridge.value(false)
    let mut v_pending : @bridge.V = @bridge.value(false)
    let mut v_source_generation : @bridge.V = @bridge.value(0)
    let v_stop_camera : @bridge.V = @bridge.value(() => {
      @bridge.invoke(@bridge.global("clearTimeout"), [v_timer]) |> ignore
      ({
        v_timer = @bridge.null_value
        v_timer
      })
      |> ignore
      @bridge.method_if(
        @bridge.method_if(v_stream, "getTracks", []),
        "forEach",
        [
          @bridge.value((v_track : @bridge.V) => {
            @bridge.call(v_track, "stop", [])
          }),
        ],
      )
      |> ignore
      ({
        v_stream = @bridge.null_value
        v_stream
      })
      |> ignore
      @bridge.put(v_video, "srcObject", @bridge.null_value) |> ignore
      @bridge.put(v_video, "hidden", @bridge.value(true)) |> ignore
      @bridge.missing
    })
    let v_finish : @bridge.V = @bridge.value(() => {
      ({
        v_closed = @bridge.value(true)
        v_closed
      })
      |> ignore
      ({
        let prior = v_source_generation
        ({
          v_source_generation = @bridge.add(
            v_source_generation,
            @bridge.value(1),
          )
          v_source_generation
        })
        |> ignore
        prior
      })
      |> ignore
      @bridge.invoke(v_stop_camera, []) |> ignore
      ({
        v_candidate = @bridge.null_value
        v_candidate
      })
      |> ignore
      @bridge.put(v_text, "value", @bridge.value("")) |> ignore
      @bridge.put(v_file, "value", @bridge.value("")) |> ignore
      ({
        v_current_dialog.val = @bridge.null_value
        v_current_dialog.val
      })
      |> ignore
      @bridge.call(v_dialog, "remove", []) |> ignore
      @bridge.call(@bridge.global("window"), "removeEventListener", [
        @bridge.value("pagehide"),
        v_stop_camera,
      ])
      |> ignore
      if @bridge.truth(@bridge.get(v_trigger, "isConnected")) {
        @bridge.call(v_trigger, "focus", []) |> ignore
      }
      @bridge.missing
    })
    @bridge.call(@bridge.global("window"), "addEventListener", [
      @bridge.value("pagehide"),
      v_stop_camera,
    ])
    |> ignore
    @bridge.call(v_cancel, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_pending))) {
          @bridge.call(v_dialog, "close", []) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_dialog, "addEventListener", [
      @bridge.value("cancel"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(v_pending) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_dialog, "addEventListener", [
      @bridge.value("close"),
      v_finish,
      @bridge.object([("once", @bridge.value(true))]),
    ])
    |> ignore
    let v_clear_candidate : @bridge.V = @bridge.value(() => {
      ({
        let prior = v_source_generation
        ({
          v_source_generation = @bridge.add(
            v_source_generation,
            @bridge.value(1),
          )
          v_source_generation
        })
        |> ignore
        prior
      })
      |> ignore
      ({
        v_candidate = @bridge.null_value
        v_candidate
      })
      |> ignore
      @bridge.put(v_preview, "hidden", @bridge.value(true)) |> ignore
      @bridge.call(v_preview, "replaceChildren", []) |> ignore
      @bridge.put(v_connect, "disabled", @bridge.value(true)) |> ignore
      @bridge.missing
    })
    @bridge.call(v_text, "addEventListener", [
      @bridge.value("input"),
      v_clear_candidate,
    ])
    |> ignore
    v_accept.val = @bridge.value((v_value : @bridge.V) => {
      if @bridge.truth(v_closed) {
        return @bridge.missing
      }
      @bridge.invoke(v_stop_camera, []) |> ignore
      ({
        v_candidate = v_value
        v_candidate
      })
      |> ignore
      @bridge.put(v_text, "value", @bridge.value("")) |> ignore
      @bridge.put(v_file, "value", @bridge.value("")) |> ignore
      @bridge.call(v_preview, "replaceChildren", []) |> ignore
      let v_labels : @bridge.V = @bridge.object([
        (
          "base_url",
          @bridge.invoke(v_t.val, [
            @bridge.value("Service URL"),
            @bridge.value("服务地址"),
          ]),
        ),
        (
          "model",
          @bridge.invoke(v_t.val, [
            @bridge.value("Model"),
            @bridge.value("模型"),
          ]),
        ),
        (
          "max_output_tokens",
          @bridge.invoke(v_t.val, [
            @bridge.value("Maximum output tokens"),
            @bridge.value("最大输出词元数"),
          ]),
        ),
        (
          "api_key",
          @bridge.invoke(v_t.val, [
            @bridge.value("API key"),
            @bridge.value("API 密钥"),
          ]),
        ),
      ])
      for
        item_5984 in @bridge.entries(
          @bridge.call(@bridge.global("Object"), "entries", [
            @bridge.invoke(v_connection_preview.val, [v_value]),
          ]),
        ) {
        let group_5995 : @bridge.V = item_5984
        let v_label : @bridge.V = @bridge.get(group_5995, "0")
        let v_item : @bridge.V = @bridge.get(group_5995, "1")
        let v_content : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("dd"),
          @bridge.invoke(@bridge.global("String"), [v_item]),
        ])
        @bridge.call(v_content, "setAttribute", [
          @bridge.value("translate"),
          @bridge.value("no"),
        ])
        |> ignore
        @bridge.call(v_preview, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("dt"),
            @bridge.alternative(@bridge.get(v_labels, @bridge.text(v_label)), () =>
              v_label),
          ]),
          v_content,
        ])
        |> ignore
      }
      @bridge.put(v_preview, "hidden", @bridge.value(false)) |> ignore
      @bridge.put(v_connect, "disabled", @bridge.value(false)) |> ignore
      @bridge.put(
        v_status,
        "textContent",
        @bridge.invoke(v_t.val, [
          @bridge.value("Ready to connect. Check the URL and model."),
          @bridge.value("可以连接，请核对地址和模型。"),
        ]),
      )
      |> ignore
      @bridge.missing
    })
    let v_report : @bridge.V = @bridge.value((v_error : @bridge.V) => {
      if @bridge.truth(@bridge.value(!@bridge.truth(v_closed))) {
        @bridge.put(
          v_status,
          "textContent",
          @bridge.alternative(@bridge.get(v_error, "message"), () => {
            @bridge.invoke(v_t.val, [
              @bridge.value("Could not read the QR code."),
              @bridge.value("无法读取二维码。"),
            ])
          }),
        )
        |> ignore
        @bridge.put(
          v_connect,
          "disabled",
          @bridge.value(!@bridge.truth(v_candidate)),
        )
        |> ignore
      }
      @bridge.missing
    })
    @bridge.call(v_parse, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        @bridge.invoke(v_clear_candidate, []) |> ignore
        match
          @bridge.attempt(() => {
            @bridge.invoke(v_accept.val, [
              @bridge.invoke(v_parse_provider_connection.val, [
                @bridge.get(v_text, "value"),
              ]),
            ])
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            @bridge.invoke(v_report, [v_error]) |> ignore
          }
        }
        @bridge.missing
      }),
    ])
    |> ignore
    let v_pixels : @bridge.V = @bridge.value((v_source : @bridge.V) => {
      let v_width : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_height : Ref[@bridge.V] = Ref(@bridge.missing)
      v_width.val = @bridge.alternative(@bridge.get(v_source, "videoWidth"), () => {
        @bridge.get(v_source, "width")
      })
      v_height.val = @bridge.alternative(@bridge.get(v_source, "videoHeight"), () => {
        @bridge.get(v_source, "height")
      })
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_width.val)), () => {
            @bridge.value(!@bridge.truth(v_height.val))
          }),
        ) {
        return @bridge.null_value
      }
      let v_scale : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(1),
        @bridge.value(
          @bridge.number(@bridge.value(1600)) /
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "max", [
              v_width.val,
              v_height.val,
            ]),
          ),
        ),
      ])
      let v_canvas : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("canvas")],
      )
      @bridge.put(
        v_canvas,
        "width",
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(1),
          @bridge.call(@bridge.global("Math"), "round", [
            @bridge.value(@bridge.number(v_width.val) * @bridge.number(v_scale)),
          ]),
        ]),
      )
      |> ignore
      @bridge.put(
        v_canvas,
        "height",
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(1),
          @bridge.call(@bridge.global("Math"), "round", [
            @bridge.value(
              @bridge.number(v_height.val) * @bridge.number(v_scale),
            ),
          ]),
        ]),
      )
      |> ignore
      let v_context : @bridge.V = @bridge.call(v_canvas, "getContext", [
        @bridge.value("2d"),
        @bridge.object([("willReadFrequently", @bridge.value(true))]),
      ])
      @bridge.call(v_context, "drawImage", [
        v_source,
        @bridge.value(0),
        @bridge.value(0),
        @bridge.get(v_canvas, "width"),
        @bridge.get(v_canvas, "height"),
      ])
      |> ignore
      return @bridge.call(v_context, "getImageData", [
        @bridge.value(0),
        @bridge.value(0),
        @bridge.get(v_canvas, "width"),
        @bridge.get(v_canvas, "height"),
      ])
    })
    @bridge.call(v_file, "addEventListener", [
      @bridge.value("change"),
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_image : @bridge.V = @bridge.get(
            @bridge.get(v_file, "files"),
            @bridge.text(@bridge.value(0)),
          )
          if @bridge.truth(@bridge.value(!@bridge.truth(v_image))) {
            return @bridge.missing
          }
          @bridge.checked_invoke(v_clear_candidate, []) |> ignore
          @bridge.checked_invoke(v_stop_camera, []) |> ignore
          let v_generation : @bridge.V = v_source_generation
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_image, "size"),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(10)) *
                        @bridge.number(@bridge.value(1024)),
                      ),
                    ) *
                    @bridge.number(@bridge.value(1024)),
                  ),
                  ">",
                ),
              ),
            ) {
            @bridge.checked_invoke(v_report, [
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.checked_invoke(v_t.val, [
                  @bridge.value("Choose an image smaller than 10 MiB."),
                  @bridge.value("请选择小于 10 MiB 的图片。"),
                ]),
              ]),
            ])
            |> ignore
            return @bridge.missing
          }
          let mut v_bitmap : @bridge.V = @bridge.missing
          {
            defer {
              @bridge.checked_method_if(v_bitmap, "close", []) |> ignore
              @bridge.put(v_file, "value", @bridge.value("")) |> ignore
            }
            match
              @bridge.attempt_async(() => {
                ({
                  v_bitmap = @bridge.resolve(
                    @bridge.checked_invoke(
                      @bridge.global("createImageBitmap"),
                      [v_image],
                    ),
                  )
                  v_bitmap
                })
                |> ignore
                if @bridge.truth(
                    @bridge.alternative(v_closed, () => {
                      @bridge.value(
                        !@bridge.equal(v_generation, v_source_generation),
                      )
                    }),
                  ) {
                  return Some(@bridge.missing)
                }
                let v_value : @bridge.V = @bridge.checked_invoke(
                  v_decode_provider_connection.val,
                  [@bridge.checked_invoke(v_pixels, [v_bitmap])],
                )
                if @bridge.truth(@bridge.value(!@bridge.truth(v_value))) {
                  return Some(
                    @bridge.invalid(
                      @bridge.checked_construct(@bridge.global("Error"), [
                        @bridge.checked_invoke(v_t.val, [
                          @bridge.value("No connection QR found."),
                          @bridge.value("未找到连接二维码。"),
                        ]),
                      ]),
                    ),
                  )
                }
                @bridge.checked_invoke(v_accept.val, [v_value]) |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                @bridge.checked_invoke(v_report, [v_error]) |> ignore
              }
            }
          }
          @bridge.missing
        })
      }),
    ])
    |> ignore
    @bridge.call(v_camera, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        @bridge.promise(() => {
          @bridge.checked_invoke(v_stop_camera, []) |> ignore
          @bridge.checked_invoke(v_clear_candidate, []) |> ignore
          let v_generation : @bridge.V = v_source_generation
          match
            @bridge.attempt_async(() => {
              let v_scan : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_capture : @bridge.V = @bridge.resolve(
                @bridge.checked_call(
                  @bridge.get(@bridge.global("navigator"), "mediaDevices"),
                  "getUserMedia",
                  [
                    @bridge.object([
                      ("audio", @bridge.value(false)),
                      (
                        "video",
                        @bridge.object([
                          (
                            "facingMode",
                            @bridge.object([
                              ("ideal", @bridge.value("environment")),
                            ]),
                          ),
                          (
                            "width",
                            @bridge.object([("ideal", @bridge.value(640))]),
                          ),
                        ]),
                      ),
                    ]),
                  ],
                ),
              )
              if @bridge.truth(
                  @bridge.alternative(v_closed, () => {
                    @bridge.value(
                      !@bridge.equal(v_generation, v_source_generation),
                    )
                  }),
                ) {
                @bridge.checked_call(
                  @bridge.checked_call(v_capture, "getTracks", []),
                  "forEach",
                  [
                    @bridge.value((v_track : @bridge.V) => {
                      @bridge.call(v_track, "stop", [])
                    }),
                  ],
                )
                |> ignore
                return Some(@bridge.missing)
              }
              ({
                v_stream = v_capture
                v_stream
              })
              |> ignore
              @bridge.put(v_video, "srcObject", v_capture) |> ignore
              @bridge.put(v_video, "hidden", @bridge.value(false)) |> ignore
              @bridge.resolve(@bridge.checked_call(v_video, "play", []))
              |> ignore
              v_scan.val = @bridge.value(() => {
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.alternative(v_closed, () => {
                        @bridge.value(
                          !@bridge.equal(v_generation, v_source_generation),
                        )
                      }),
                      () => @bridge.value(!@bridge.truth(v_stream)),
                    ),
                  ) {
                  return @bridge.missing
                }
                match
                  @bridge.attempt(() => {
                    let v_image : @bridge.V = @bridge.invoke(v_pixels, [v_video])
                    let v_value : @bridge.V = @bridge.and_then(v_image, () => {
                      @bridge.invoke(v_decode_provider_connection.val, [v_image])
                    })
                    if @bridge.truth(v_value) {
                      @bridge.invoke(v_accept.val, [v_value]) |> ignore
                      return Some(@bridge.missing)
                    }
                    None
                  }) {
                  Ok(Some(result)) => return result
                  Ok(None) => ()
                  Err(failure) => {
                    let v_error : @bridge.V = failure
                    @bridge.invoke(v_report, [v_error]) |> ignore
                    @bridge.invoke(v_stop_camera, []) |> ignore
                    return @bridge.missing
                  }
                }
                ({
                  v_timer = @bridge.invoke(@bridge.global("setTimeout"), [
                    v_scan.val,
                    @bridge.value(250),
                  ])
                  v_timer
                })
                |> ignore
                @bridge.missing
              })
              @bridge.checked_invoke(v_scan.val, []) |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) =>
              @bridge.checked_invoke(v_report, [
                @bridge.checked_construct(@bridge.global("Error"), [
                  @bridge.checked_invoke(v_t.val, [
                    @bridge.value(
                      "Camera unavailable. Choose a QR image or paste settings.",
                    ),
                    @bridge.value(
                      "摄像头不可用，请选择二维码图片或粘贴配置。",
                    ),
                  ]),
                ]),
              ])
              |> ignore
          }
          @bridge.missing
        })
      }),
    ])
    |> ignore
    @bridge.call(v_connect, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        @bridge.promise(() => {
          if @bridge.truth(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_candidate)), () =>
                v_pending),
            ) {
            return @bridge.missing
          }
          ({
            v_pending = @bridge.value(true)
            v_pending
          })
          |> ignore
          @bridge.checked_invoke(v_stop_camera, []) |> ignore
          @bridge.put(v_connect, "disabled", @bridge.value(true)) |> ignore
          @bridge.put(v_cancel, "disabled", @bridge.value(true)) |> ignore
          @bridge.put(v_camera, "disabled", @bridge.value(true)) |> ignore
          @bridge.put(v_file, "disabled", @bridge.value(true)) |> ignore
          @bridge.put(v_parse, "disabled", @bridge.value(true)) |> ignore
          @bridge.put(
            v_status,
            "textContent",
            @bridge.checked_invoke(v_t.val, [
              @bridge.value("Verifying and connecting…"),
              @bridge.value("正在验证并连接…"),
            ]),
          )
          |> ignore
          {
            defer {
              ({
                v_pending = @bridge.value(false)
                v_pending
              })
              |> ignore
              @bridge.put(v_cancel, "disabled", @bridge.value(false)) |> ignore
              @bridge.put(v_camera, "disabled", @bridge.value(false)) |> ignore
              @bridge.put(v_file, "disabled", @bridge.value(false)) |> ignore
              @bridge.put(v_parse, "disabled", @bridge.value(false)) |> ignore
            }
            match
              @bridge.attempt_async(() => {
                let v_response : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(@bridge.global("fetch"), [
                    @bridge.value("/api/desktop/provider-connection"),
                    @bridge.checked_invoke(v_provider_connection_request.val, [
                      v_candidate,
                    ]),
                  ]),
                )
                let v_result : @bridge.V = @bridge.resolve(
                  @bridge.checked_call(v_response, "json", []),
                )
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_response, "ok")),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_result, "ok"),
                              @bridge.value(true),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_result, "status"),
                            @bridge.value("connected"),
                          ),
                        )
                      },
                    ),
                  ) {
                  return Some(
                    @bridge.invalid(
                      @bridge.checked_construct(@bridge.global("Error"), [
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.equal(
                                @bridge.value(
                                  @bridge.kind(@bridge.get(v_result, "error")),
                                ),
                                @bridge.value("string"),
                              ),
                            ),
                          ) {
                          @bridge.get(v_result, "error")
                        } else {
                          @bridge.checked_invoke(v_t.val, [
                            @bridge.value("Connection was not confirmed."),
                            @bridge.value("尚未确认连接成功。"),
                          ])
                        },
                      ]),
                    ),
                  )
                }
                ({
                  v_candidate = @bridge.null_value
                  v_candidate
                })
                |> ignore
                @bridge.put(v_text, "value", @bridge.value("")) |> ignore
                @bridge.put(
                  v_status,
                  "textContent",
                  @bridge.checked_invoke(v_t.val, [
                    @bridge.value("Connected."),
                    @bridge.value("已连接。"),
                  ]),
                )
                |> ignore
                @bridge.checked_call(
                  @bridge.get(@bridge.global("window"), "location"),
                  "assign",
                  [
                    @bridge.checked_invoke(
                      @bridge.get(bindings, "connectedWorkspaceUrl"),
                      [
                        @bridge.get(
                          @bridge.get(@bridge.global("window"), "location"),
                          "href",
                        ),
                      ],
                    ),
                  ],
                )
                |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                @bridge.checked_invoke(v_report, [v_error]) |> ignore
                @bridge.put(v_connect, "disabled", @bridge.value(false))
                |> ignore
              }
            }
          }
          @bridge.missing
        })
      }),
    ])
    |> ignore
    @bridge.call(@bridge.get(@bridge.global("document"), "body"), "append", [
      v_dialog,
    ])
    |> ignore
    ({
      v_current_dialog.val = v_dialog
      v_current_dialog.val
    })
    |> ignore
    @bridge.call(v_dialog, "showModal", []) |> ignore
    @bridge.missing
  })
  v_connection_preview.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.object([
      ("base_url", @bridge.get(v_value, "base_url")),
      ("model", @bridge.get(v_value, "model")),
      ("max_output_tokens", @bridge.get(v_value, "max_output_tokens")),
      ("api_key", @bridge.value("••••••••")),
    ])
  })
  v_current_dialog.val = @bridge.null_value
  v_t.val = @bridge.value((v_english : @bridge.V, v_chinese : @bridge.V) => {
    if @bridge.truth(
        @bridge.call(
          @bridge.get(
            @bridge.get(@bridge.global("document"), "documentElement"),
            "lang",
          ),
          "startsWith",
          [@bridge.value("zh")],
        ),
      ) {
      v_chinese
    } else {
      v_english
    }
  })
  if @bridge.truth(
      @bridge.value(
        !@bridge.equal(
          @bridge.value(@bridge.kind(@bridge.global("document"))),
          @bridge.value("undefined"),
        ),
      ),
    ) {
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("click"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.call(@bridge.get(v_event, "target"), "closest", [
              @bridge.value("[data-provider-connection-import]"),
            ]),
          ) {
          @bridge.invoke(v_open_provider_connection.val, []) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
  }
  @bridge.object([
    ("parseProviderConnection", v_parse_provider_connection.val),
    ("providerConnectionRequest", v_provider_connection_request.val),
    ("decodeProviderConnection", v_decode_provider_connection.val),
    ("connectionPreview", v_connection_preview.val),
    ("openProviderConnection", v_open_provider_connection.val),
  ])
}
