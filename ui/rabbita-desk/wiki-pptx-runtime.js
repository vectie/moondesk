// Interactive PPTX slide preview, shape text editor, speaker notes, and AI chat
// integration backed by MoonLeaf `preview_json` SVG + `pptx-ops`.

const cache = new Map()

function resolveWorkspaceAndPath(host) {
  const url = new URL(globalThis.location.href)
  const workspaceId = host?.dataset?.workspaceId || url.searchParams.get('workspace') || ''
  const path = host?.dataset?.documentPath || url.searchParams.get('path') || ''
  return { workspaceId, path }
}

function slideIndexFromHost(host, summary) {
  if (host?.dataset?.pptxSlideIndex !== undefined && host.dataset.pptxSlideIndex !== '') {
    const explicit = Number(host.dataset.pptxSlideIndex)
    if (Number.isFinite(explicit) && explicit >= 0) return explicit
  }
  const section = host?.dataset?.section || ''
  const slides = summary?.slides || []
  if (section) {
    const byPart = slides.findIndex(s => s.part === section || s.part.endsWith('/' + section))
    if (byPart >= 0) return byPart
  }
  return 0
}

async function fetchOfficePptx(workspaceId, path, force = false) {
  const key = `${workspaceId}::${path}`
  if (!force && cache.has(key)) return cache.get(key)
  const res = await fetch(
    `/api/workspaces/${encodeURIComponent(workspaceId)}/office?path=${encodeURIComponent(path)}`,
    { credentials: 'same-origin', cache: 'no-store' },
  )
  if (!res.ok) return null
  const data = await res.json()
  cache.set(key, data)
  return data
}

async function savePptxOps(workspaceId, path, baseline, ops) {
  const send = async (base) => fetch(
    `/api/workspaces/${encodeURIComponent(workspaceId)}/office/save`,
    {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path, baseline, operation: 'pptx-ops', ops }),
    },
  )
  let res = await send(baseline)
  let data = await res.json().catch(() => ({}))
  if (res.status === 409 && data?.current_baseline) {
    res = await send(data.current_baseline)
    data = await res.json().catch(() => ({}))
  }
  if (!res.ok || !data?.ok) {
    throw new Error(data?.error || `Save failed (${res.status})`)
  }
  cache.set(`${workspaceId}::${path}`, data)
  return data
}

function makeBtn(label, title, onClick, primary = false) {
  const btn = document.createElement('button')
  btn.type = 'button'
  btn.className = primary ? 'primary-button' : 'secondary-button'
  btn.style.cssText = 'height:28px;padding:0 10px;font-size:12px;border-radius:6px;'
  btn.textContent = label
  btn.title = title
  btn.addEventListener('click', onClick)
  return btn
}

async function enhancePptxHost(host) {
  if (!host || host.dataset.pptxRendering === 'true') return
  const { workspaceId, path } = resolveWorkspaceAndPath(host)
  if (!workspaceId || !path || !path.toLowerCase().endsWith('.pptx')) return
  const slideIdxHint = host.dataset.section || ''
  const renderKey = `${workspaceId}::${path}::${slideIdxHint}`
  if (host.dataset.pptxRenderedKey === renderKey && host.querySelector('.pptx-svg-stage')) return

  host.dataset.pptxRendering = 'true'
  try {
    const data = await fetchOfficePptx(workspaceId, path)
    if (!data || !host.isConnected) return
    const preview = data.pptx_preview
    const summary = data.pptx_summary
    if (!preview || !Array.isArray(preview.slides) || !preview.slides.length) return

    const idx = Math.min(Math.max(0, slideIndexFromHost(host, summary)), preview.slides.length - 1)
    const slide = preview.slides[idx]
    const slideMeta = summary?.slides?.[idx] || { shapes: [], notes: '' }

    const slideBox = host.querySelector('.office-preview-slide')
    if (!slideBox) return
    const geomBox = host.querySelector('.office-preview-geometry')
    if (geomBox) geomBox.style.display = 'none'

    // Replace raw unstyled div boxes with MoonLeaf SVG stage
    slideBox.innerHTML = ''
    slideBox.style.cssText = 'position:relative;width:100%;aspect-ratio:16/9;background:#fff;border:1px solid rgba(15,23,42,0.12);border-radius:8px;overflow:hidden;box-shadow:0 4px 18px rgba(15,23,42,0.07);'
    const svgStage = document.createElement('div')
    svgStage.className = 'pptx-svg-stage'
    svgStage.style.cssText = 'width:100%;height:100%;'
    svgStage.innerHTML = slide.svg || ''
    const svgEl = svgStage.querySelector('svg')
    if (svgEl) {
      svgEl.style.cssText = 'width:100%;height:100%;display:block;'
    }
    slideBox.appendChild(svgStage)

    // Remove old inspector/toolbar if re-rendering
    host.querySelector('.pptx-ops-panel')?.remove()
    const panel = document.createElement('div')
    panel.className = 'pptx-ops-panel'
    panel.style.cssText = 'margin-top:10px;padding:10px 12px;border:1px solid rgba(15,23,42,0.1);border-radius:8px;background:var(--bg-raised,#fff);display:flex;flex-direction:column;gap:8px;font-size:12px;'

    const bar = document.createElement('div')
    bar.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:6px;'
    const status = document.createElement('span')
    status.style.cssText = 'margin-left:auto;color:#64748b;font-size:11px;'
    status.textContent = `Slide ${idx + 1} / ${preview.slides.length}`

    const slideSelect = document.createElement('select')
    slideSelect.id = 'pptx-slide-select'
    slideSelect.title = 'Jump to slide'
    slideSelect.style.cssText = 'height:28px;max-width:220px;padding:0 6px;font-size:12px;border:1px solid rgba(15,23,42,0.16);border-radius:6px;background:var(--bg-raised,#fff);color:inherit;'
    for (let si = 0; si < preview.slides.length; si++) {
      const opt = document.createElement('option')
      opt.value = String(si)
      const t = String(preview.slides[si]?.title || '').trim()
      opt.textContent = t ? `${si + 1}. ${t.slice(0, 26)}` : `Slide ${si + 1}`
      if (si === idx) opt.selected = true
      slideSelect.appendChild(opt)
    }
    slideSelect.addEventListener('change', () => {
      host.dataset.pptxSlideIndex = slideSelect.value
      host.dataset.pptxRenderedKey = ''
      void enhancePptxHost(host)
    })

    const moveSlide = async (delta) => {
      const target = idx + delta
      if (target < 0 || target >= preview.slides.length) return
      status.textContent = 'Reordering…'
      const order = preview.slides.map((_, i) => i)
      const [moved] = order.splice(idx, 1)
      order.splice(target, 0, moved)
      try {
        await savePptxOps(workspaceId, path, data.baseline, [
          { op: 'reorder_slides', order },
        ])
        host.dataset.pptxSlideIndex = String(target)
        host.dataset.pptxRenderedKey = ''
        status.textContent = `Moved to ${target + 1}`
        await enhancePptxHost(host)
      } catch (e) {
        status.textContent = String(e?.message || e)
      }
    }

    const moveLeftBtn = makeBtn('Move ◀', 'Move slide earlier', () => void moveSlide(-1))
    moveLeftBtn.disabled = idx <= 0
    const moveRightBtn = makeBtn('Move ▶', 'Move slide later', () => void moveSlide(1))
    moveRightBtn.disabled = idx >= preview.slides.length - 1

    const duplicateBtn = makeBtn('+ Duplicate', 'Clone this slide after current', async () => {
      status.textContent = 'Duplicating…'
      try {
        await savePptxOps(workspaceId, path, data.baseline, [
          { op: 'clone_slide', template_slide: idx, insert_at: idx + 1 },
        ])
        host.dataset.pptxSlideIndex = String(idx + 1)
        host.dataset.pptxRenderedKey = ''
        status.textContent = 'Duplicated'
        await enhancePptxHost(host)
      } catch (e) {
        status.textContent = String(e?.message || e)
      }
    })

    const deleteBtn = makeBtn('Delete slide', 'Delete current slide from PPTX', async () => {
      if (preview.slides.length <= 1) return
      status.textContent = 'Deleting…'
      try {
        await savePptxOps(workspaceId, path, data.baseline, [
          { op: 'delete_slide', slide: idx },
        ])
        host.dataset.pptxSlideIndex = String(Math.max(0, idx - 1))
        host.dataset.pptxRenderedKey = ''
        status.textContent = 'Deleted'
        await enhancePptxHost(host)
      } catch (e) {
        status.textContent = String(e?.message || e)
      }
    })
    deleteBtn.disabled = preview.slides.length <= 1

    const exportNotesBtn = makeBtn('Export Notes', 'Download page-by-page speaker script (.md)', () => {
      const md = (summary?.slides || preview.slides).map((sm, si) => {
        const title = String(preview.slides[si]?.title || `Slide ${si + 1}`).trim()
        const notes = String(sm?.notes || '').trim() || '(No speaker notes)'
        return `## Slide ${String(si + 1).padStart(2, '0')}｜${title}\n\n${notes}\n`
      }).join('\n---\n\n')
      const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${(path.split('/').pop() || 'presentation').replace(/\.pptx$/i, '')}-speaker-notes.md`
      a.click()
      globalThis.setTimeout(() => URL.revokeObjectURL(url), 1000)
      status.textContent = 'Notes exported'
    })

    const refreshBtn = makeBtn('↻', 'Reload PPTX from disk', async () => {
      status.textContent = 'Reloading…'
      cache.delete(`${workspaceId}::${path}`)
      host.dataset.pptxRenderedKey = ''
      await enhancePptxHost(host)
    })

    const askAiBtn = makeBtn('✨ Ask AI', 'Send slide context to Wiki Chat', () => {
      const label = `${path} · Slide ${idx + 1}`
      globalThis.dispatchEvent(new CustomEvent('moondesk:docx-chat-action', {
        detail: {
          type: 'add-context',
          focusChat: true,
          item: {
            id: `pptx:${path}:${idx}`.slice(0, 150),
            kind: 'selection',
            label: label.slice(0, 150),
            value: path,
            detail: JSON.stringify({
              path,
              slide_index: idx,
              slide_count: preview.slides.length,
              title: slide.title || '',
              shapes: slideMeta.shapes || [],
              notes: slideMeta.notes || '',
            }),
          },
        },
      }))
      status.textContent = 'Sent to Wiki Chat'
    }, true)

    const prevBtn = makeBtn('◀ Prev', 'Previous slide', () => {
      if (idx <= 0) return
      host.dataset.pptxSlideIndex = String(idx - 1)
      host.dataset.pptxRenderedKey = ''
      void enhancePptxHost(host)
    })
    prevBtn.disabled = idx <= 0

    const nextBtn = makeBtn('Next ▶', 'Next slide', () => {
      if (idx >= preview.slides.length - 1) return
      host.dataset.pptxSlideIndex = String(idx + 1)
      host.dataset.pptxRenderedKey = ''
      void enhancePptxHost(host)
    })
    nextBtn.disabled = idx >= preview.slides.length - 1

    const exportPdfBtn = makeBtn('Export PDF', 'Export all slides to PDF', () => {
      const win = globalThis.open('', '_blank', 'width=1024,height=640')
      if (!win) {
        status.textContent = 'Allow popups to export PDF'
        return
      }
      const slidesHtml = preview.slides
        .map((s, si) => {
          const p = `s${si}_`
          const scoped = String(s.svg || '')
            .replaceAll('id="', `id="${p}`)
            .replaceAll('url(#', `url(#${p}`)
            .replaceAll('href="#', `href="#${p}`)
          return `<section class="slide">${scoped}</section>`
        })
        .join('')
      win.document.open()
      win.document.write(
        `<!doctype html><html><head><meta charset="utf-8"><title>${path.split('/').pop() || 'presentation'}.pdf</title><style>` +
        `@page { size: 960pt 540pt; margin: 0; }` +
        `html, body { margin: 0; padding: 0; background: #fff; }` +
        `.slide { width: 960pt; height: 540pt; page-break-after: always; break-after: page; overflow: hidden; }` +
        `.slide:last-child { page-break-after: auto; break-after: auto; }` +
        `.slide svg { width: 100%; height: 100%; display: block; }` +
        `</style></head><body>${slidesHtml}</body></html>`,
      )
      win.document.close()
      win.focus()
      globalThis.setTimeout(() => win.print(), 150)
    })

    bar.append(prevBtn, slideSelect, nextBtn, moveLeftBtn, moveRightBtn, duplicateBtn, deleteBtn, exportNotesBtn, exportPdfBtn, refreshBtn, askAiBtn, status)

    // Inline shape editor when user clicks a shape in the SVG
    const shapeEditor = document.createElement('div')
    shapeEditor.style.cssText = 'display:none;flex-direction:column;gap:6px;padding-top:6px;border-top:1px solid rgba(15,23,42,0.08);'
    const shapeLabel = document.createElement('strong')
    const shapeInput = document.createElement('textarea')
    shapeInput.id = 'pptx-shape-text-input'
    shapeInput.name = 'pptx_shape_text'
    shapeInput.rows = 3
    shapeInput.style.cssText = 'width:100%;padding:6px 8px;border:1px solid rgba(15,23,42,0.16);border-radius:6px;font-size:12px;font-family:inherit;'
    let activeShapeId = ''
    const saveShapeBtn = makeBtn('Save text', 'Save shape text to PPTX', async () => {
      if (!activeShapeId) return
      status.textContent = 'Saving…'
      try {
        await savePptxOps(workspaceId, path, data.baseline, [{
          op: 'replace_shape_text',
          slide: idx,
          shape_id: activeShapeId,
          paragraphs: shapeInput.value.split('\n'),
        }])
        host.dataset.pptxRenderedKey = ''
        await enhancePptxHost(host)
      } catch (e) {
        status.textContent = String(e?.message || e)
      }
    }, true)
    shapeEditor.append(shapeLabel, shapeInput, saveShapeBtn)

    for (const g of svgStage.querySelectorAll('g[data-shape-id]')) {
      const sid = g.getAttribute('data-shape-id') || ''
      const meta = (slideMeta.shapes || []).find(s => String(s.id) === sid)
      if (!meta) continue
      g.style.cursor = 'pointer'
      g.addEventListener('click', () => {
        activeShapeId = sid
        shapeLabel.textContent = `Edit ${meta.name || `Shape #${meta.index + 1}`}`
        shapeInput.value = meta.text || ''
        shapeEditor.style.display = 'flex'
        shapeInput.focus()
      })
    }

    // Multi-line speaker notes editor (preserves paragraphs & shows speaking pace)
    const notesBox = document.createElement('div')
    notesBox.style.cssText = 'display:flex;flex-direction:column;gap:6px;padding-top:6px;border-top:1px solid rgba(15,23,42,0.08);'
    const notesHeader = document.createElement('div')
    notesHeader.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;'
    const notesTitle = document.createElement('strong')
    notesTitle.style.cssText = 'font-size:12px;'
    const notesMeta = document.createElement('span')
    notesMeta.style.cssText = 'font-size:11px;color:#64748b;'
    const notesInput = document.createElement('textarea')
    notesInput.id = 'pptx-slide-notes-input'
    notesInput.name = 'pptx_slide_notes'
    notesInput.rows = 5
    notesInput.value = slideMeta.notes || ''
    notesInput.placeholder = 'Speaker notes / spoken script for this slide (Cmd/Ctrl+Enter to save)…'
    notesInput.style.cssText = 'width:100%;min-height:92px;padding:8px 10px;border:1px solid rgba(15,23,42,0.16);border-radius:6px;font-size:12.5px;line-height:1.55;font-family:inherit;resize:vertical;'
    const syncNotesMeta = () => {
      const len = notesInput.value.trim().length
      const sec = Math.max(0, Math.round((len / 220) * 60))
      notesTitle.textContent = `Speaker Script · Slide ${idx + 1}`
      notesMeta.textContent = len > 0 ? `${len} chars · ~${sec}s` : 'Empty'
    }
    syncNotesMeta()
    notesInput.addEventListener('input', syncNotesMeta)
    const doSaveNotes = async () => {
      status.textContent = 'Saving notes…'
      try {
        await savePptxOps(workspaceId, path, data.baseline, [{
          op: 'set_notes',
          slide: idx,
          text: notesInput.value,
        }])
        host.dataset.pptxRenderedKey = ''
        status.textContent = 'Notes saved'
        await enhancePptxHost(host)
      } catch (e) {
        status.textContent = String(e?.message || e)
      }
    }
    notesInput.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault()
        void doSaveNotes()
      }
    })
    const saveNotesBtn = makeBtn('Save notes', 'Save multi-line speaker notes to PPTX', () => void doSaveNotes(), true)
    const notesLeft = document.createElement('div')
    notesLeft.style.cssText = 'display:flex;align-items:center;gap:8px;'
    notesLeft.append(notesTitle, notesMeta)
    notesHeader.append(notesLeft, saveNotesBtn)
    notesBox.append(notesHeader, notesInput)

    panel.append(bar, shapeEditor, notesBox)
    host.appendChild(panel)
    host.dataset.pptxRenderedKey = renderKey
  } finally {
    host.dataset.pptxRendering = 'false'
  }
}

export function installWikiPptxRuntime() {
  const run = () => {
    for (const host of document.querySelectorAll('[data-testid="office-pptx-preview"]')) {
      void enhancePptxHost(host)
    }
  }
  const observer = new MutationObserver(run)
  observer.observe(document.getElementById('app') || document.body, { childList: true, subtree: true })
  run()
}
