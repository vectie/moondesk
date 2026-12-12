import { open_pdf, render_pdf } from '@moonleaf-view/pdf_view/pdf_view.js'

self.onmessage = ({data, ports:[port]}) => {
  try {
    port.postMessage(data instanceof Uint8Array ? open_pdf(data) : render_pdf(data))
  } catch {
    port.postMessage(null)
  } finally {
    port.close()
  }
}
