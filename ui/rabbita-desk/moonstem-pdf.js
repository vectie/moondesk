import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist/legacy/build/pdf.min.mjs'
import worker from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'

GlobalWorkerOptions.workerSrc = worker

export function loadPdf(data) {
  return getDocument({ data, isEvalSupported: false, enableXfa: false, useWasm: false })
}
