///|
/// ui/rabbita-desk/ui-icons.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v__i_c_o_n__n_a_m_e_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_icon_markup : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_icon_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_status_icon_name : Ref[@bridge.V] = Ref(@bridge.missing)
  v_icon_markup.val = @bridge.value((v_name : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(v__i_c_o_n__n_a_m_e_s.val, "includes", [v_name]),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Unknown UI icon: " + @bridge.text(v_name) + ""),
        ]),
      )
    }
    return @bridge.value(
      "<span class=\"moon-icon\" data-icon=\"" +
      @bridge.text(v_name) +
      "\" aria-hidden=\"true\"></span>",
    )
  })
  v_set_icon_button.val = @bridge.value((
    v_button : @bridge.V,
    v_name : @bridge.V,
    v_label : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let group_1213 : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.object([])
    })
    let v_pressed : @bridge.V = @bridge.get(group_1213, "pressed")
    let v_markup : @bridge.V = @bridge.invoke(v_icon_markup.val, [v_name])
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(@bridge.get(v_button, "dataset"), "controlIcon"),
            v_name,
          ),
        ),
      ) {
      @bridge.put(v_button, "innerHTML", v_markup) |> ignore
      @bridge.put(@bridge.get(v_button, "dataset"), "controlIcon", v_name)
      |> ignore
    }
    @bridge.call(@bridge.get(v_button, "classList"), "add", [
      @bridge.value("moon-icon-button"),
    ])
    |> ignore
    @bridge.call(v_button, "setAttribute", [
      @bridge.value("aria-label"),
      v_label,
    ])
    |> ignore
    @bridge.put(v_button, "title", v_label) |> ignore
    @bridge.put(@bridge.get(v_button, "dataset"), "tooltip", v_label) |> ignore
    if @bridge.truth(@bridge.value(!@bridge.equal(v_pressed, @bridge.missing))) {
      @bridge.call(v_button, "setAttribute", [
        @bridge.value("aria-pressed"),
        @bridge.invoke(@bridge.global("String"), [v_pressed]),
      ])
      |> ignore
    }
    return v_button
  })
  // Unknown states keep their text; only actual runtime state chooses a glyph.
  v_status_icon_name.val = @bridge.value((v_status : @bridge.V) => {
    let checked_1748 = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(v_status, () => @bridge.value("")),
      ]),
      "toLowerCase",
      [],
    )
    if @bridge.equal(checked_1748, @bridge.value("queued")) ||
      @bridge.equal(checked_1748, @bridge.value("pending")) {
      return @bridge.value("queued")
    } else if @bridge.equal(checked_1748, @bridge.value("running")) ||
      @bridge.equal(checked_1748, @bridge.value("working")) ||
      @bridge.equal(checked_1748, @bridge.value("in_progress")) {
      return @bridge.value("running")
    } else if @bridge.equal(checked_1748, @bridge.value("waiting")) ||
      @bridge.equal(checked_1748, @bridge.value("needs_input")) ||
      @bridge.equal(checked_1748, @bridge.value("awaiting_user")) {
      return @bridge.value("waiting")
    } else if @bridge.equal(checked_1748, @bridge.value("completed")) ||
      @bridge.equal(checked_1748, @bridge.value("complete")) ||
      @bridge.equal(checked_1748, @bridge.value("succeeded")) ||
      @bridge.equal(checked_1748, @bridge.value("done")) {
      return @bridge.value("complete")
    } else if @bridge.equal(checked_1748, @bridge.value("failed")) ||
      @bridge.equal(checked_1748, @bridge.value("error")) {
      return @bridge.value("failed")
    } else if @bridge.equal(checked_1748, @bridge.value("paused")) ||
      @bridge.equal(checked_1748, @bridge.value("stopped")) ||
      @bridge.equal(checked_1748, @bridge.value("cancelled")) ||
      @bridge.equal(checked_1748, @bridge.value("canceled")) {
      return @bridge.value("paused")
    } else {
      return @bridge.null_value
    }
    @bridge.missing
  })
  v__i_c_o_n__n_a_m_e_s.val = @bridge.call(@bridge.global("Object"), "freeze", [
    @bridge.list([
      @bridge.value("files"),
      @bridge.value("changes"),
      @bridge.value("browser"),
      @bridge.value("terminal"),
      @bridge.value("compare"),
      @bridge.value("search"),
      @bridge.value("selection"),
      @bridge.value("chat"),
      @bridge.value("split"),
      @bridge.value("settings"),
      @bridge.value("calendar"),
      @bridge.value("attach"),
      @bridge.value("mic"),
      @bridge.value("mic-off"),
      @bridge.value("send"),
      @bridge.value("stop"),
      @bridge.value("more"),
      @bridge.value("fork"),
      @bridge.value("queued"),
      @bridge.value("running"),
      @bridge.value("waiting"),
      @bridge.value("complete"),
      @bridge.value("failed"),
      @bridge.value("paused"),
      @bridge.value("home"),
      @bridge.value("folder"),
      @bridge.value("book"),
      @bridge.value("code"),
      @bridge.value("workflow"),
      @bridge.value("package"),
      @bridge.value("plus"),
      @bridge.value("close"),
      @bridge.value("check"),
      @bridge.value("edit"),
      @bridge.value("copy"),
      @bridge.value("trash"),
      @bridge.value("refresh"),
      @bridge.value("undo"),
      @bridge.value("redo"),
      @bridge.value("save"),
      @bridge.value("upload"),
      @bridge.value("download"),
      @bridge.value("external-link"),
      @bridge.value("link"),
      @bridge.value("pin"),
      @bridge.value("unpin"),
      @bridge.value("filter"),
      @bridge.value("history"),
      @bridge.value("panel-left"),
      @bridge.value("panel-right"),
      @bridge.value("panel-bottom"),
      @bridge.value("expand"),
      @bridge.value("collapse"),
      @bridge.value("chevron-left"),
      @bridge.value("chevron-right"),
      @bridge.value("chevron-up"),
      @bridge.value("chevron-down"),
      @bridge.value("eye"),
      @bridge.value("eye-off"),
      @bridge.value("review"),
      @bridge.value("play"),
      @bridge.value("volume"),
      @bridge.value("volume-off"),
      @bridge.value("image"),
      @bridge.value("camera"),
      @bridge.value("plug"),
      @bridge.value("unplug"),
      @bridge.value("help"),
      @bridge.value("info"),
      @bridge.value("branch"),
      @bridge.value("commit"),
      @bridge.value("offline"),
    ]),
  ])
  @bridge.object([
    ("ICON_NAMES", v__i_c_o_n__n_a_m_e_s.val),
    ("iconMarkup", v_icon_markup.val),
    ("setIconButton", v_set_icon_button.val),
    ("statusIconName", v_status_icon_name.val),
  ])
}
