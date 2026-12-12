import { pendingResults, resultBundles, resultTimestamp, runtimeFile } from './work-results.js'
import { iconMarkup } from './ui-icons.js'
import { uiText, userContent } from './ui-locale.js'

export function workVisit(state, visits, now = Date.now()) {
  const file = state.workspace_mode === 'Wiki' ? state.opened_document : state.workspace_mode === 'Code' ? state.opened_source : ''
  const task = state.workspace_mode === 'Code' && state.code_tasks?.find(t => t.id === state.code_session_id)
  if (!task && !file) return visits
  const key = task ? 'code:' + task.id : 'file:' + file
  if (visits[0]?.key === key && visits[0].title === task?.title) return visits
  return [{ key, file: task ? '' : file, task: task?.id, title: task?.title, date: now }, ...visits.filter(v => v.key !== key)].slice(0, 24)
}

export function currentWork(state, threads, receipts = [], schedules = []) {
  const rows = new Map()
  const covered = new Set(state.recent_directories || [])
  const time = item => resultTimestamp(item.position?.updated_at || item.updated_at || item.created_at)
  const remember = item => { if (!rows.has(item.key)) rows.set(item.key, item) }
  const bundles = resultBundles(state, threads, receipts, schedules)
  const pending = new Set(pendingResults(bundles))
  const taskKey = item => (item.conversation_kind === 'code' ? 'code:' : 'thread:') + item.conversation_id
  for (const item of bundles) {
    if (!pending.has(item)) continue
    const key = item.conversation_id ? taskKey(item) : item.id
    remember({ key, kind: 'result', item, icon: 'review', title: item.title, pending: true, date: time(item) })
    item.artifacts.forEach(file => covered.add(file.path))
  }
  for (const thread of threads) {
    const path = thread.position?.document || thread.document
    if (path) covered.add(path)
    if (thread.archived) continue
    remember({ key: 'thread:' + thread.id, kind: 'thread', icon: 'chat', item: thread, title: thread.title || path || uiText('Document conversation'), date: time(thread) })
  }
  for (const visit of state.visits || []) {
    if (visit.file && !covered.has(visit.file)) remember({ ...visit, kind: 'file', icon: 'files', item: visit.file, title: visit.file.split('/').pop() })
    if (visit.task) {
      const task = state.code_tasks?.find(t => t.id === visit.task)
      if (task || !state.code_listed) remember({ ...visit, kind: 'code', icon: 'code', item: task || {id: visit.task}, title: task?.title || visit.title || uiText('Coding task') })
    }
  }
  for (const task of state.code_tasks || []) remember({ key: 'code:' + task.id, kind: 'code', icon: 'code', item: task, title: task.title || uiText('Coding task'), date: time(task) })
  for (const entry of state.saved_work || []) remember({ key: 'saved:' + entry.query, kind: 'saved', icon: 'history', item: entry, title: entry.title, date: 0 })
  for (const path of state.recent_paths || []) {
    if (!covered.has(path)) remember({ key: 'file:' + path, kind: 'file', icon: 'files', item: path, title: path.split('/').pop(), date: 0 })
  }
  for (const item of bundles) {
    if (item.attention || (!item.conversation_id && item.goal_id && [...pending].some(p => p.goal_id === item.goal_id)) || !item.artifacts.some(file => !runtimeFile(file))) continue
    const thread = threads.find(t => t.id === item.conversation_id)
    if (thread?.archived) continue
    if (item.artifacts.some(file => rows.has('file:' + file.path))) continue
    const key = item.conversation_id ? taskKey(item) : item.goal_id ? 'goal:' + item.goal_id : item.id
    remember({ key, kind: 'result', icon: 'complete', item, title: item.title, date: time(item) })
  }
  return [...rows.values()].sort((a,b) => Number(!!b.pending) - Number(!!a.pending) || b.date - a.date)
}

export function renderCurrentWork(host, rows, open, { compact = false } = {}) {
  const signature = JSON.stringify(rows.map(row => [row.key, row.title, row.pending, row.item?.revision, row.date]))
  // Action closures are refreshed even when only the scroll position changed.
  host.openWork = open
  host.workRows = rows
  if (host.workSignature === signature) return
  host.workSignature = signature
  const doc = host.ownerDocument
  const fragment = doc.createDocumentFragment()
  for (const pending of [true, false]) {
    const group = rows.filter(row => !!row.pending === pending)
    if (!group.length) continue
    const heading = doc.createElement('h3')
    heading.textContent = uiText(pending ? 'Needs attention' : 'Recent work')
    fragment.append(heading)
    for (const row of compact ? group.slice(0, pending ? 3 : 5) : group) {
      const button = doc.createElement(row.kind === 'saved' ? 'a' : 'button')
      button.className = 'current-work-row' + (pending ? ' needs-attention' : '')
      button.innerHTML = iconMarkup(row.icon)
      const title = userContent(doc.createElement('span'))
      title.textContent = row.title
      button.title = row.kind === 'file' ? row.item : row.title
      button.append(title)
      if (row.kind === 'saved') button.href = row.item.query
      else {
        button.type = 'button'
        button.onclick = () => host.openWork(host.workRows.find(r => r.key === row.key))
      }
      fragment.append(button)
    }
    if (compact && group.length > (pending ? 3 : 5)) {
      const more = doc.createElement('button')
      more.className = 'current-work-more'
      more.textContent = uiText('Show all')
      more.onclick = () => host.openWork({kind:'all'})
      fragment.append(more)
    }
  }
  host.replaceChildren(fragment)
}
