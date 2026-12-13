///|
/// ui/rabbita-desk/fixtures/moonleaf/graphics.mjs
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_graphics_p_d_f : Ref[@bridge.V] = Ref(@bridge.missing)
  // shadings, inline image and stencil exercise independent decoding paths.
  v_graphics_p_d_f.val = @bridge.value(() => {
    let v_content : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value("q 15 135 140 85 re W n /A sh Q"),
        @bridge.value("q 165 135 140 85 re W n /R sh Q"),
        @bridge.value(
          "q 140 0 0 85 15 25 cm BI /W 2 /H 2 /BPC 8 /CS /RGB /F /AHx ID ff000000ff000000ffffee00> EI Q",
        ),
        @bridge.value(
          "q 0.15 0.25 0.8 rg 140 0 0 85 165 25 cm BI /W 8 /H 5 /IM true /D [1 0] /F /AHx ID 0042241800> EI Q",
        ),
      ]),
      "join",
      [@bridge.value("\n")],
    )
    let v_ramp : @bridge.V = @bridge.value(
      "/ColorSpace /DeviceRGB /Extend [true true] /Function << /FunctionType 2 /Domain [0 1] /C0 [1 0 0] /C1 [0 0 1] /N 1 >>",
    )
    let v_axial : @bridge.V = @bridge.add(
      @bridge.add(
        @bridge.value("<< /ShadingType 2 /Coords [15 0 155 0] "),
        v_ramp,
      ),
      @bridge.value(" >>"),
    )
    let v_radial : @bridge.V = @bridge.add(
      @bridge.add(
        @bridge.value("<< /ShadingType 3 /Coords [235 177 0 235 177 55] "),
        v_ramp,
      ),
      @bridge.value(" >>"),
    )
    let v_objects : @bridge.V = @bridge.list([
      @bridge.value("<< /Type /Catalog /Pages 2 0 R >>"),
      @bridge.value("<< /Type /Pages /Count 1 /Kids [3 0 R] >>"),
      @bridge.add(
        @bridge.add(
          @bridge.add(
            @bridge.add(
              @bridge.value(
                "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 320 240] /Resources << /Shading << /A ",
              ),
              v_axial,
            ),
            @bridge.value(" /R "),
          ),
          v_radial,
        ),
        @bridge.value(" >> >> /Contents 4 0 R >>"),
      ),
      @bridge.add(
        @bridge.add(
          @bridge.add(
            @bridge.add(
              @bridge.value("<< /Length "),
              @bridge.get(v_content, "length"),
            ),
            @bridge.value(" >>\nstream\n"),
          ),
          v_content,
        ),
        @bridge.value("\nendstream"),
      ),
    ])
    let mut v_pdf : @bridge.V = @bridge.value("%PDF-1.5\n")
    let mut v_xref : @bridge.V = @bridge.value(
      "xref\n0 5\n0000000000 65535 f \n",
    )
    for item_1177 in @bridge.entries(@bridge.call(v_objects, "entries", [])) {
      let group_1188 : @bridge.V = item_1177
      let v_index : @bridge.V = @bridge.get(group_1188, "0")
      let v_obj : @bridge.V = @bridge.get(group_1188, "1")
      ({
        v_xref = @bridge.add(
          v_xref,
          @bridge.add(
            @bridge.call(
              @bridge.invoke(@bridge.global("String"), [
                @bridge.get(v_pdf, "length"),
              ]),
              "padStart",
              [@bridge.value(10), @bridge.value("0")],
            ),
            @bridge.value(" 00000 n \n"),
          ),
        )
        v_xref
      })
      |> ignore
      ({
        v_pdf = @bridge.add(
          v_pdf,
          @bridge.add(
            @bridge.add(
              @bridge.add(
                @bridge.add(v_index, @bridge.value(1)),
                @bridge.value(" 0 obj\n"),
              ),
              v_obj,
            ),
            @bridge.value("\nendobj\n"),
          ),
        )
        v_pdf
      })
      |> ignore
    }
    ({
      v_pdf = @bridge.add(
        v_pdf,
        @bridge.add(
          @bridge.add(
            @bridge.add(
              v_xref,
              @bridge.value("trailer\n<< /Size 5 /Root 1 0 R >>\nstartxref\n"),
            ),
            @bridge.get(v_pdf, "length"),
          ),
          @bridge.value("\n%%EOF\n"),
        ),
      )
      v_pdf
    })
    |> ignore
    return @bridge.call(
      @bridge.construct(@bridge.global("TextEncoder"), []),
      "encode",
      [v_pdf],
    )
  })
  @bridge.object([("graphicsPDF", v_graphics_p_d_f.val)])
}
