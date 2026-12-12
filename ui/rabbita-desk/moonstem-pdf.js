import { paintPage } from './moonleaf-pdf-canvas.js'

// A disposable worker owns the parsed document. The editor only ever
// transfers the original bytes once and requests one page at a time.
export function loadPdf(data) {
  const worker = new Worker(new URL('./moonleaf-pdf-worker.js', import.meta.url), {type:'module'})
  let closed = false
  const pending = new Set()
  function close() {
    if (closed) return
    closed = true
    worker.terminate()
    for (const cancel of pending) cancel()
  }
  worker.onerror = close
  function request(value) {
    if (closed) return Promise.reject(Error('PDF closed'))
    return new Promise((resolve,reject) => {
      const {port1,port2} = new MessageChannel()
      const timer = setTimeout(close,30000)
      const cleanup = () => {
        clearTimeout(timer)
        port1.close()
        pending.delete(cancel)
      }
      const cancel = () => { cleanup(); reject(Error('PDF worker stopped')) }
      pending.add(cancel)
      port1.onmessage = ({data}) => { cleanup(); resolve(data) }
      port1.onmessageerror = close
      worker.postMessage(value,value instanceof Uint8Array ? [port2,value.buffer] : [port2])
    })
  }
  const promise = request(data).then(numPages => {
    if (!Number.isInteger(numPages) || numPages < 1) throw Error('Invalid PDF')
    return {
      numPages,
      async getPage(number) {
        if (!Number.isInteger(number) || number < 1 || number > numPages) throw Error('Invalid page')
        const page = JSON.parse(await request(number))
        if (page?.schema !== 'moonleaf.pdf.page.v1' || page.number !== number) throw Error('Unsupported page')
        const rotated = page.rotate === 90 || page.rotate === 270
        const width = rotated ? page.height : page.width
        const height = rotated ? page.width : page.height
        return {
          systemFonts: page.systemFonts,
          getViewport({scale}) { return {width:width*scale,height:height*scale,scale} },
          render({canvas,viewport}) {
            const controller = new AbortController()
            return {
              cancel: () => controller.abort(),
              promise: paintPage(page, canvas, viewport.scale, controller.signal),
            }
          },
        }
      },
    }
  })
  return {promise, async destroy(){ close() }}
}
