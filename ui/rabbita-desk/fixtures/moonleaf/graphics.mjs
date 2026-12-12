// A portable single-page PDF made from literal ASCII operators. The gradient
// shadings, inline image and stencil exercise independent decoding paths.
export function graphicsPDF() {
  const content = [
    'q 15 135 140 85 re W n /A sh Q',
    'q 165 135 140 85 re W n /R sh Q',
    'q 140 0 0 85 15 25 cm BI /W 2 /H 2 /BPC 8 /CS /RGB /F /AHx ID ff000000ff000000ffffee00> EI Q',
    'q 0.15 0.25 0.8 rg 140 0 0 85 165 25 cm BI /W 8 /H 5 /IM true /D [1 0] /F /AHx ID 0042241800> EI Q',
  ].join('\n')
  const ramp = '/ColorSpace /DeviceRGB /Extend [true true] /Function << /FunctionType 2 /Domain [0 1] /C0 [1 0 0] /C1 [0 0 1] /N 1 >>'
  const axial = '<< /ShadingType 2 /Coords [15 0 155 0] '+ramp+' >>'
  const radial = '<< /ShadingType 3 /Coords [235 177 0 235 177 55] '+ramp+' >>'
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Count 1 /Kids [3 0 R] >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 320 240] /Resources << /Shading << /A '+axial+' /R '+radial+' >> >> /Contents 4 0 R >>',
    '<< /Length '+content.length+' >>\nstream\n'+content+'\nendstream',
  ]
  let pdf='%PDF-1.5\n', xref='xref\n0 5\n0000000000 65535 f \n'
  for (const [index,obj] of objects.entries()) {
    xref+=String(pdf.length).padStart(10,'0')+' 00000 n \n'
    pdf+=(index+1)+' 0 obj\n'+obj+'\nendobj\n'
  }
  pdf+=xref+'trailer\n<< /Size 5 /Root 1 0 R >>\nstartxref\n'+pdf.length+'\n%%EOF\n'
  return new TextEncoder().encode(pdf)
}
