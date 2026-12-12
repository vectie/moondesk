///|
/// Each PDF worker owns one open document, reclaimed on termination.
let active : Ref[@viewer.Document?] = Ref(None)

///|
#export_name("open_pdf")
pub fn open_pdf(bytes : Bytes) -> Int32 {
  active.val = None
  let doc = @viewer.open(bytes) catch { _ => return 0 }
  active.val = Some(doc)
  doc.page_count()
}

///|
#export_name("render_pdf")
pub fn render_pdf(number : Int32) -> String {
  guard active.val is Some(doc) else { return "" }
  doc.display_page(number).stringify() catch {
    _ => ""
  }
}
