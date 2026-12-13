///|
/// ui/desk-web/pages/desk-login.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  @bridge.call(
    @bridge.call(@bridge.global("document"), "querySelector", [
      @bridge.value("#login"),
    ]),
    "addEventListener",
    [
      @bridge.value("submit"),
      @bridge.value((v_e : @bridge.V) => {
        @bridge.promise(() => {
          @bridge.checked_call(v_e, "preventDefault", []) |> ignore
          let v_b : @bridge.V = @bridge.checked_call(
            @bridge.global("document"),
            "querySelector",
            [@bridge.value("#submit")],
          )
          let v_s : @bridge.V = @bridge.checked_call(
            @bridge.global("document"),
            "querySelector",
            [@bridge.value("#status")],
          )
          @bridge.put(v_b, "disabled", @bridge.value(true)) |> ignore
          @bridge.put(v_s, "textContent", @bridge.value("正在登录…"))
          |> ignore
          {
            defer @bridge.put(v_b, "disabled", @bridge.value(false)) |> ignore
            match
              @bridge.attempt_async(() => {
                let v_r : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(@bridge.global("fetch"), [
                    @bridge.value("/auth/password"),
                    @bridge.object([
                      ("method", @bridge.value("POST")),
                      (
                        "headers",
                        @bridge.object([
                          ("Content-Type", @bridge.value("application/json")),
                        ]),
                      ),
                      (
                        "body",
                        @bridge.checked_call(
                          @bridge.global("JSON"),
                          "stringify",
                          [
                            @bridge.object([
                              (
                                "username",
                                @bridge.get(
                                  @bridge.checked_call(
                                    @bridge.global("document"),
                                    "querySelector",
                                    [@bridge.value("#username")],
                                  ),
                                  "value",
                                ),
                              ),
                              (
                                "password",
                                @bridge.get(
                                  @bridge.checked_call(
                                    @bridge.global("document"),
                                    "querySelector",
                                    [@bridge.value("#password")],
                                  ),
                                  "value",
                                ),
                              ),
                            ]),
                          ],
                        ),
                      ),
                    ]),
                  ]),
                )
                @bridge.put(
                  @bridge.checked_call(
                    @bridge.global("document"),
                    "querySelector",
                    [@bridge.value("#password")],
                  ),
                  "value",
                  @bridge.value(""),
                )
                |> ignore
                if @bridge.truth(@bridge.get(v_r, "ok")) {
                  @bridge.checked_call(@bridge.global("location"), "replace", [
                    @bridge.add(
                      @bridge.value("__MOONDESK_LOGIN_TARGET__"),
                      @bridge.get(@bridge.global("location"), "hash"),
                    ),
                  ])
                  |> ignore
                } else {
                  @bridge.put(
                    v_s,
                    "textContent",
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_r, "status"),
                            @bridge.value(403),
                          ),
                        ),
                      ) {
                      @bridge.value(
                        "账号没有有效的平台管理员权限。",
                      )
                    } else if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_r, "status"),
                            @bridge.value(401),
                          ),
                        ),
                      ) {
                      @bridge.value("用户名或密码不正确。")
                    } else {
                      @bridge.value("身份服务暂时不可用。")
                    },
                  )
                  |> ignore
                }
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(_) =>
                @bridge.put(
                  v_s,
                  "textContent",
                  @bridge.value("身份服务暂时不可用。"),
                )
                |> ignore
            }
          }
          @bridge.missing
        })
      }),
    ],
  )
  |> ignore
  @bridge.object([])
}
