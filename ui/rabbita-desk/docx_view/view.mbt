///|
/// Parse inside a disposable worker. Only the display contract leaves it.
#export_name("read_word")
pub fn read_word(data : FixedArray[Byte]) -> String {
  @docx.display_document(@opc.open(data)).stringify() catch {
    _ => ""
  }
}
