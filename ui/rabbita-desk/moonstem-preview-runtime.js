import { setIconButton } from './ui-icons.js'

let current

function label(name, params) {
  return window.MoonSuiteI18n.message(`code.latex_${name}`, params)
}

function element(tag, className, text) {
  const result = document.createElement(tag)
  if (className) result.className = className
  if (text) result.textContent = text
  return result
}

function control(icon, text, action) {
  const button = setIconButton(element('button'), icon, text)
  button.type = 'button'
  button.addEventListener('click', action)
  return button
}

function setStatus(view, message, error = false) {
  if (view.failedUrl) {
    URL.revokeObjectURL(view.failedUrl)
    view.failedUrl = null
  }
  view.status.textContent = message
  view.status.toggleAttribute('data-error', error)
}

function dispose(view) {
  view.observer.disconnect()
  view.request?.abort()
  view.render?.cancel()
  void view.loading?.destroy().catch(() => {})
  void view.pdf?.task.destroy().catch(() => {})
  if (view.pdf) URL.revokeObjectURL(view.pdf.url)
  if (view.failedUrl) URL.revokeObjectURL(view.failedUrl)
  view.panel.replaceChildren()
  view.panel.hidden = true
  if (current === view) current = undefined
}

function isCurrent(view) {
  return current === view && view.panel.isConnected &&
    view.surface.dataset.workspaceId === view.workspace &&
    view.surface.dataset.sourcePath === view.path
}

function initPreview(surface, panel, workspace, path) {
  const status = element('p', 'moonstem-status')
  status.setAttribute('role', 'status')
  const diagnostics = element('details', 'moonstem-diagnostics')
  diagnostics.hidden = true
  const toolbar = element('div', 'moonstem-preview-toolbar')
  toolbar.hidden = true
  toolbar.setAttribute('role', 'group')
  toolbar.setAttribute('aria-label', label('preview'))
  const pageLabel = element('span')
  pageLabel.setAttribute('aria-live', 'polite')
  const download = setIconButton(element('a'), 'download', label('download'))
  const page = element('div', 'moonstem-preview-page')
  page.hidden = true
  const view = { surface, panel, workspace, path, status, toolbar, diagnostics, page, pageLabel, download }
  view.previous = control('chevron-left', label('previous_page'), () => { void turnPage(view, -1) })
  view.next = control('chevron-right', label('next_page'), () => { void turnPage(view, 1) })
  const zoom = control('expand', label('actual_size'), () => {
    const actual = page.toggleAttribute('data-actual-size')
    setIconButton(zoom, actual ? 'collapse' : 'expand', label(actual ? 'fit_width' : 'actual_size'))
    if (!actual) page.scrollLeft = 0
  })
  toolbar.append(view.previous, pageLabel, view.next, zoom, download)
  panel.replaceChildren(status, diagnostics, toolbar, page)
  panel.hidden = false
  view.observer = new MutationObserver(() => {
    if (!isCurrent(view)) dispose(view)
  })
  view.observer.observe(surface.closest('#app') || document.body, {
    childList: true, subtree: true, attributes: true,
    attributeFilter: ['data-workspace-id', 'data-source-path'],
  })
  return view
}

export function latexErrorLocations(log, source) {
  const folder = source.slice(0, source.lastIndexOf('/') + 1)
  return log.split('\n').flatMap(line => {
    const match = /^error: (.+?):([1-9]\d*):\s*(.+)$/.exec(line.trim())
    if (!match) return []
    const relative = match[1].replace(/^\.\//, '')
    if (!/\.(tex|sty|cls|bib)$/i.test(relative) ||
        /[\\:\x00-\x1f]/.test(relative) ||
        relative.split('/').some(part => !part || part === '..' || part === '.')) return []
    return [{ path: folder + relative, line: match[2], detail: match[3] }]
  }).slice(0, 8)
}

function showFailure(view, problem) {
  const known = ['invalid_source', 'compile_failed', 'moonstem_unavailable', 'compiler_unavailable',
    'sandbox_unavailable', 'bundle_unavailable', 'timeout', 'busy', 'no_pdf', 'pdf_size']
  const error = label(known.includes(problem?.kind) ? problem.kind : 'build_unavailable')
  setStatus(view, view.pdf ? `${error} ${label('previous_pdf')}` : error, true)
  const log = typeof problem?.log === 'string' ? problem.log : ''
  view.diagnostics.hidden = !log
  if (log) {
    const summary = element('summary', '', label('compiler_log'))
    const details = element('pre', '', log)
    view.diagnostics.replaceChildren(summary)
    for (const location of latexErrorLocations(log, view.path)) {
      const button = element('button', 'secondary-button', `${location.path}:${location.line} · ${location.detail}`)
      button.type = 'button'
      button.dataset.semanticPath = location.path
      button.dataset.semanticLine = location.line
      button.dataset.i18nScope = 'technical'
      view.diagnostics.append(button)
    }
    view.diagnostics.append(details)
    view.diagnostics.open = true
  }
}

async function renderPage(view, document, number) {
  const page = await document.getPage(number)
  if (!isCurrent(view)) return
  const original = page.getViewport({ scale: 1 })
  const viewport = page.getViewport({ scale: Math.min(1400 / original.width, 2200 / original.height) })
  const canvas = element('canvas')
  canvas.width = Math.ceil(viewport.width)
  canvas.height = Math.ceil(viewport.height)
  canvas.style.setProperty('--moonstem-pdf-page-width', `${Math.round(original.width * 4 / 3)}px`)
  canvas.setAttribute('role', 'img')
  canvas.setAttribute('aria-label', label('page_number', { count: number, total: document.numPages }))
  const render = page.render({ canvas, viewport, annotationMode: 0 })
  if (page.systemFonts) canvas.dataset.systemFonts = 'true'
  view.render = render
  try {
    await render.promise
    return canvas
  } finally {
    if (view.render === render) view.render = null
  }
}

function showPage(view, canvas, number) {
  view.pdf.number = number
  view.page.replaceChildren(canvas)
  view.page.scrollTop = 0
  view.pageLabel.textContent = label('page_number', { count: number, total: view.pdf.document.numPages })
  view.previous.disabled = number === 1
  view.next.disabled = number === view.pdf.document.numPages
  const note = canvas.dataset.systemFonts ? label('system_fonts') : ''
  setStatus(view, [view.pdf.status,note].filter(Boolean).join(' '))
}

async function turnPage(view, direction) {
  const pdf = view.pdf
  if (!pdf || view.request || view.turning) return
  const number = pdf.number + direction
  if (number < 1 || number > pdf.document.numPages) return
  view.turning = true
  try {
    const canvas = await renderPage(view, pdf.document, number)
    if (isCurrent(view) && canvas) showPage(view, canvas, number)
  } catch {
    if (isCurrent(view)) setStatus(view, label('preview_failed'), true)
  } finally {
    view.turning = false
  }
}

export async function restoreMoonStemPreview(surface) {
  const panel = surface.querySelector('[data-testid="moonstem-preview"]')
  const {workspaceId: workspace, sourcePath: path} = surface.dataset
  if (!panel?.hidden || !workspace || !path) return
  try {
    const response = await fetch(`/api/workspaces/${encodeURIComponent(workspace)}/latex/preview?path=${encodeURIComponent(path)}`)
    if (response.status !== 200 || !response.headers.get('content-type')?.startsWith('application/pdf') ||
        !panel.isConnected || !panel.hidden || surface.dataset.workspaceId !== workspace || surface.dataset.sourcePath !== path) return
    await buildMoonStemPreview(surface, response)
  } catch { /* A missing cached preview must never start a build. */ }
}

export async function buildMoonStemPreview(surface, restored) {
  const panel = surface.querySelector('[data-testid="moonstem-preview"]')
  const { workspaceId: workspace, sourcePath: path, sourceDirty, sourceRuntimeDirty } = surface.dataset
  if (!panel || !workspace || !path || sourceDirty === 'true' || sourceRuntimeDirty === 'true') return
  if (current && (!isCurrent(current) || current.panel !== panel)) dispose(current)
  const view = current ??= initPreview(surface, panel, workspace, path)
  if (view.turning) return
  if (view.request && !view.restoring) return
  if (view.restoring) {
    dispose(view)
    return buildMoonStemPreview(surface)
  }
  view.restoring = Boolean(restored)
  const request = new AbortController()
  view.request = request
  view.page.setAttribute('aria-busy', 'true')
  view.diagnostics.hidden = true
  setStatus(view, label(restored ? 'retained' : 'building'))
  let loadingTask, blob
  const filename = path.split('/').at(-1).replace(/\.tex$/i, '.pdf')
  try {
    const url = `/api/workspaces/${encodeURIComponent(workspace)}/latex/build?path=${encodeURIComponent(path)}`
    const response = restored || await fetch(url, { method: 'POST', signal: request.signal })
    if (!isCurrent(view)) return
    if (!response.ok || !response.headers.get('content-type')?.startsWith('application/pdf')) {
      showFailure(view, await response.json().catch(() => null))
      return
    }
    blob = await response.blob()
    const { loadPdf } = await import('./moonstem-pdf.js')
    if (!isCurrent(view)) return
    loadingTask = loadPdf(new Uint8Array(await blob.arrayBuffer()))
    view.loading = loadingTask
    const pdf = await loadingTask.promise
    if (!isCurrent(view)) return
    const number = Math.min(view.pdf?.number ?? 1, pdf.numPages)
    const canvas = await renderPage(view, pdf, number)
    if (!isCurrent(view) || !canvas) return
    const previous = view.pdf
    const status = restored ? label('retained') :
      response.headers.get('x-moondesk-retained') === 'false' ? label('transient') : ''
    view.pdf = { task: loadingTask, document: pdf, url: URL.createObjectURL(blob), status }
    loadingTask = null
    if (previous) {
      void previous.task.destroy().catch(() => {})
      URL.revokeObjectURL(previous.url)
    }
    view.download.href = view.pdf.url
    view.download.download = filename
    showPage(view, canvas, number)
    view.toolbar.hidden = false
    view.page.hidden = false
  } catch {
    if (!isCurrent(view)) return
    if (!blob) {
      setStatus(view, label('build_unavailable'), true)
      return
    }
    // Unsupported drawing instructions still leave the original PDF intact.
    // Keep the old page and its toolbar associated with the previous file.
    setStatus(view, [label('preview_failed'), view.pdf && label('previous_pdf')].filter(Boolean).join(' '), true)
    const download = element('a', '', label('download'))
    view.failedUrl = URL.createObjectURL(blob)
    download.href = view.failedUrl
    download.download = filename
    view.status.append(' ', download)
  } finally {
    void loadingTask?.destroy().catch(() => {})
    view.loading = null
    if (isCurrent(view)) {
      view.request = null
      view.restoring = false
      view.page.removeAttribute('aria-busy')
    }
  }
}
