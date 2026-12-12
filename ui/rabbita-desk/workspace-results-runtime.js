import { hasConversation, resultBundles, filterResultBundles, resultTimestamp, runtimeFile } from './work-results.js'
import { taskScheduleBindings, linkedScheduleResults } from './task-schedule-runtime.js'
import { setIconButton } from './ui-icons.js'
import { uiText, uiLocale, userContent } from './ui-locale.js'
// A result keeps its output files and conversation together after work finishes.
const views = new Map()
const receiptsKey = 'moondesk.result-inbox.read.v1'

function runFileAction(row, file, bundle, options, mark) {
  const line = el('div', 'result-file')
  const retained = bundle.versions?.find(v => v.path === file.path)
  const open = userContent(action(file.title || file.path, () => {
    mark(bundle)
    if (retained && options.openVersions) options.openVersions(file,bundle)
    else options.openFile(file.path, bundle)
  }))
  open.title = file.path
  line.append(open)
  if (!retained && options.openVersions && /\.(md|markdown|csv|tsv|tex)$/i.test(file.path)) line.append(setIconButton(action('Versions and sources', () => options.openVersions(file,bundle)), 'history', uiText('Versions and sources')))
  if (options.revise && !runtimeFile(file)) line.append(setIconButton(action('Revise', () => options.revise(bundle, file)), 'edit', uiText('Revise')))
  if (retained && options.downloadVersion) line.append(setIconButton(action('Export selected version', () => options.downloadVersion(file,retained)), 'download', uiText('Export selected version')))
  else if (options.downloadFile) line.append(setIconButton(action('Download output', () => options.downloadFile(file)), 'download', uiText('Download output')))
  row.append(line)
}

function libraryHistory() {
  const section = el('details', 'result-library')
  section.append(el('summary', '', 'Library history'))
  const host = el('div')
  section.append(host)
  section.addEventListener('toggle', async () => {
    if (!section.open || host.childElementCount) return
    host.textContent = uiText('Loading results…')
    try {
      const res = await fetch('/api/moonclaw/runs?history=all')
      if (!res.ok) throw Error()
      const runs = await res.json()
      host.textContent = runs.length ? '' : uiText('No results match this view.')
      for (const run of runs) {
        const item = el('details')
        const heading = el('summary')
        heading.append(userContent(el('strong', '', run.summary || run.run_id)), el('small', '', run.book_id || uiText('Unassigned')))
        item.append(heading, userContent(el('small', '', run.run_id)))
        for (const file of run.artifacts || []) {
          const link = userContent(el('a', '', file.title || file.path))
          link.download = file.path.split('/').pop()
          link.href = '/api/moonclaw/runs/' + encodeURIComponent(run.run_id) + '/artifacts?path=' + encodeURIComponent(file.path)
          item.append(link)
        }
        host.append(item)
      }
    } catch { host.textContent = uiText('Could not load library history. Reopen to retry.') }
  })
  return section
}

function el(tag, className = '', text = '') {
  const node = document.createElement(tag)
  node.className = className
  node.textContent = text
  return node
}

function action(label, onClick) {
  const button = el('button', 'secondary-button', label)
  button.type = 'button'
  button.addEventListener('click', onClick)
  return button
}

function renderResultInbox(state, options = {}) {
  const key = state.workspace_id || ''
  const scope = JSON.stringify([state.library_scope || '', key])
  let view = views.get(scope)
  if (!view) {
    view = { filter: 'all', query: '', background: [], codeSchedules: [], loaded: false, loading: false, error: '' }
    views.set(scope, view)
  }
  if (options.scheduled) {
    view.background = options.scheduled.receipts
    view.codeSchedules = options.scheduled.schedules
    view.loaded = true
  }
  const root = el('div', 'document-tool-content result-inbox')
  root.dataset.testid = 'result-inbox'
  let receipts = {}
  try { receipts = JSON.parse(localStorage.getItem(receiptsKey) || '{}')[scope] || {} } catch {}
  const mark = bundle => {
    receipts[bundle.id] = bundle.revision
    try {
      const all = JSON.parse(localStorage.getItem(receiptsKey) || '{}')
      all[scope] = receipts
      localStorage.setItem(receiptsKey, JSON.stringify(all))
    } catch {}
  }
  const load = async () => {
    if (!key || view.loading) return
    view.loading = true
    view.error = ''
    view.draw()
    try {
      const [documents, code] = await Promise.allSettled([
        fetch(`/api/document-automation-results?workspace_id=${encodeURIComponent(key)}`),
        fetch('/api/mooncode/schedules'),
      ])
      if (code.status === 'fulfilled' && code.value.ok) {
        const payload = await code.value.json()
        view.codeSchedules = (payload.schedules || []).filter(schedule => schedule.book_id === key)
      }
      if (documents.status !== 'fulfilled') throw new Error('load failed')
      const response = documents.value
      if (!response.ok) throw new Error('load failed')
      const payload = await response.json()
      view.background = Array.isArray(payload.results) ? payload.results : []
      options.onRefresh?.(view.background,view.codeSchedules)
      view.loaded = true
    } catch { view.error = 'Scheduled results could not be loaded. Your existing work is still available.' }
    view.loading = false
    view.draw()
  }
  const draw = () => {
    root.replaceChildren()
    const bundles = resultBundles(state, options.threads, [...view.background, ...linkedScheduleResults(view.codeSchedules, taskScheduleBindings(), key)], view.codeSchedules)
    const controls = el('div', 'result-inbox-controls')
    const refresh = setIconButton(action('Refresh', load), 'refresh', 'Refresh')
    refresh.disabled = view.loading
    if (bundles.length) for (const [id, label] of [['all', 'All results'], ['unread', 'Unread'], ['attention', 'Needs attention']]) {
      const button = action(label, () => { view.filter = id; draw() })
      button.setAttribute('aria-pressed', String(view.filter === id))
      controls.append(button)
    }
    const search = el('input')
    search.type = 'search'
    search.placeholder = 'Find a result or file'
    search.setAttribute('aria-label', 'Find a result or file')
    search.value = view.query
    search.addEventListener('change', () => { view.query = search.value; draw() })
    if (bundles.length) controls.append(search)
    controls.append(refresh)
    root.append(controls)
    const status = el('p', 'status-line', view.error || (view.loading ? 'Loading scheduled results…' : ''))
    status.setAttribute('role', 'status')
    if (status.textContent) root.append(status)
    const visible = filterResultBundles(bundles, view.filter, view.query, receipts)
    if (!visible.length && !view.loading && !view.error) root.append(el('p', 'document-tool-empty', bundles.length ? 'No results match this view.' : 'Completed work and scheduled results will appear here with their output files.'))
    for (const bundle of visible) {
      const row = el('article', `result-bundle${bundle.attention ? ' needs-attention' : ''}`)
      const heading = el('div', 'result-bundle-heading')
      heading.append(userContent(el('h4', '', bundle.title)), el('span', '', `${receipts[bundle.id] !== bundle.revision ? uiText('Unread') + ' · ' : ''}${uiText(bundle.status)}`))
      row.append(heading)
      if (bundle.workspace_id && bundle.workspace_id !== key) {
        const source = el('small', 'result-source', uiText('Shared from') + ' ')
        source.append(userContent(el('span', '', bundle.workspace_id)))
        row.append(source)
      }
      if (bundle.summary && bundle.summary !== bundle.title && bundle.summary !== bundle.status) {
        const preview = el('details', 'result-bundle-summary')
        const toggle = el('summary')
        toggle.append(userContent(el('span', 'result-bundle-excerpt', bundle.summary)), el('span', 'result-bundle-details-label', 'Details'))
        preview.append(toggle, userContent(el('p', '', bundle.summary)))
        row.append(preview)
      }
      if (resultTimestamp(bundle.created_at)) row.append(el('small', '', new Date(resultTimestamp(bundle.created_at)).toLocaleString(uiLocale())))
      const internal = el('details', 'result-runtime')
      internal.append(el('summary', '', 'Run details'))
      for (const file of bundle.artifacts) runFileAction(runtimeFile(file) ? internal : row, file, bundle, options, mark)
      if (internal.childElementCount > 1) row.append(internal)
      const actions = el('div', 'result-bundle-actions')
      const linked = hasConversation(bundle,options.threads)
      if (options.schedule && linked) actions.append(action('Schedule…', () => options.schedule(bundle)))
      if (linked) actions.append(action('Open conversation', () => {
        mark(bundle)
        if (bundle.conversation_kind === 'code') {
          options.openCodeSession?.(bundle.conversation_id)
        } else options.openConversation?.(bundle.conversation_id)
      }))
      if (options.openWork && (bundle.attention || bundle.artifacts.length)) actions.prepend(action('View work', () => { mark(bundle); options.openWork(bundle) }))
      if (bundle.code_session_id) actions.append(action('Open run', () => options.openCodeSession?.(bundle.code_session_id)))
      actions.append(action('Add to task', () => globalThis.dispatchEvent(new CustomEvent('moondesk:add-context', { detail: {
        kind: 'result', label: bundle.title, workspaceId: key,
        text: [bundle.summary, ...bundle.artifacts.map(file => file.path)].join('\n'),
      } }))))
      actions.append(action('Export result', () => options.exportBundle?.(bundle)))
      if (receipts[bundle.id] !== bundle.revision) actions.append(action('Mark read', () => { mark(bundle); draw() }))
      // File names and the main action stay visible; repeated utilities share
      // the accessible glyphs used by workspace toolbars.
      const actionIcons = { 'Revise': 'edit', 'Download output': 'download', 'Schedule…': 'calendar',
        'Open conversation': 'chat', 'Open run': 'play', 'Add to task': 'attach', 'Export result': 'package', 'Mark read': 'check' }
      for (const button of actions.children) {
        const label = button.textContent
        if (actionIcons[label]) setIconButton(button, actionIcons[label], label)
      }
      row.append(actions)
      root.append(row)
    }
    root.append(libraryHistory())
  }
  view.draw = draw
  draw()
  if (!view.loaded && !view.loading && !view.error) void load()
  return root
}

export { resultTimestamp, resultBundles, filterResultBundles, renderResultInbox }
