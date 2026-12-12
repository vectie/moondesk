import { read_word } from '@moonleaf-view/docx_view/docx_view.js'

self.onmessage = ({data}) => {
  const scene = read_word(new Uint8Array(data))
  self.postMessage(scene || null)
}
