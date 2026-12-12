// Stable run, conversation and file identities are separate. Only the executor
// or a unique legacy match may associate them.
export function resultTimestamp(value) {
  if (/^\d+$/.test(String(value || ''))) {
    const number = Number(value)
    return number < 100_000_000_000 ? number * 1000 : number
  }
  return Date.parse(value || '') || 0
}

export function hasConversation(bundle, threads = []) {
  return !!bundle.conversation_id && (bundle.conversation_kind === 'code' ||
    threads.some(thread => thread.id === bundle.conversation_id))
}

function add(index, key, value) {
  if (!index.has(key)) index.set(key, new Set())
  index.get(key).add(value)
}
function unique(set) {
  return set?.size === 1 ? set.values().next().value : ''
}
function fileAt(path, title) {
  return { path, title: title || path.split('/').pop() }
}
const needsAction = status => /fail|error|review|blocked|needs.input|rejected/i.test(status || '')
export const runtimeFile = file => /(?:^|\/)moonclaw\/jobs\/[^/]+\/(?:result\.json|events\.jsonl|run\.json)$/.test(file.path)

export function resultBundles(state = {}, threads = [], background = [], codeSchedules = []) {
  const work = Array.isArray(state.work) ? state.work : []
  const bundles = new Map(), runFiles = new Map(), runPaths = new Map(), owners = new Map()
  const references = [], threadPaths = new Map(), results = [...background]
  const inBook = value => !value.workspace_id || !state.workspace_id || value.workspace_id === state.workspace_id
  for (const item of work) {
    if (item.type !== 'artifact' || !item.path) continue
    if (!runFiles.has(item.run_id)) runFiles.set(item.run_id, new Map())
    runFiles.get(item.run_id).set(item.path, fileAt(item.path, item.title))
    add(runPaths, item.path, item.run_id)
  }
  for (const run of work) {
    if (run.type !== 'run' || !run.run_id) continue
    const id = 'run:' + run.run_id
    const artifacts = [...(runFiles.get(run.run_id)?.values() || [])]
    bundles.set(id, {
      id, run_id: run.run_id, title: run.title || artifacts.find(file => !runtimeFile(file))?.title || run.run_id,
      workspace_id: run.workspace_id || state.workspace_id || '', goal_id: run.goal_id,
      summary: run.detail || '', status: run.status || 'unknown', phase: run.phase || '',
      artifacts, conversation_id: '', created_at: run.created_at || '', attention: needsAction(run.status),
    })
  }
  for (const thread of threads.filter(inBook)) {
    for (const entry of thread.chat || []) {
      if (!['background_result', 'artifact_ref'].includes(entry.role)) continue
      let value
      try { value = JSON.parse(entry.content) } catch { continue }
      if (!value || !inBook(value)) continue
      if (entry.role === 'background_result') {
        results.push({ ...value, conversation_id: thread.id })
        continue
      }
      const path = value.workspace_path || value.path
      const paths = new Set([path, ...(Array.isArray(value.output_paths) ? value.output_paths : [])])
      for (const item of paths) {
        if (typeof item !== 'string' || !item) continue
        add(threadPaths, item, thread.id)
        references.push({ thread, file: fileAt(item, item === path && (value.label || value.title)), run: value.run_id || entry.run_id })
      }
    }
  }
  for (const { thread, file, run } of references) {
    const linked = run || (unique(threadPaths.get(file.path)) && unique(runPaths.get(file.path)))
    const key = linked ? 'run:' + linked : 'task:' + thread.id
    let bundle = bundles.get(key)
    if (!bundle) {
      bundle = { id: key, run_id: linked || '', title: thread.title || file.title, summary: '',
        artifacts: [], created_at: thread.updated_at, status: 'Ready', attention: false }
      bundles.set(key, bundle)
    }
    if (!bundle.artifacts.some(item => item.path === file.path)) bundle.artifacts.push(file)
    add(owners, key, thread.id)
  }
  for (const result of results.filter(inBook).sort((a,b) => resultTimestamp(a.created_at) - resultTimestamp(b.created_at))) {
    const key = result.run_id ? 'run:' + result.run_id : 'background:' + result.id
    const previous = bundles.get(key)
    const paths = new Map((previous?.artifacts || []).map(item => [item.path, item]))
    for (const path of [result.path, ...(result.output_paths || [])]) {
      if (path && !paths.has(path)) paths.set(path, fileAt(path))
    }
    if (result.conversation_id) add(owners, key, result.conversation_id)
    const status = result.decision || previous?.status || 'Completed'
    bundles.set(key, {
      ...previous, id: key, run_id: result.run_id || '', goal_id: result.goal_id || previous?.goal_id,
      title: previous?.title || result.title || result.summary || 'Scheduled work',
      summary: result.summary || previous?.summary || '', status,
      code_session_id: result.code_session_id || previous?.code_session_id || '',
      conversation_kind: result.conversation_kind || previous?.conversation_kind || '',
      versions: result.versions || previous?.versions || [],
      source_paths: result.source_paths || previous?.source_paths || [],
      time_kind: result.time_kind || previous?.time_kind,
      document_path: result.document_path || previous?.document_path || '', artifacts: [...paths.values()],
      created_at: result.created_at || previous?.created_at || '',
      attention: Boolean(result.warning || needsAction(status)),
    })
  }
  for (const [key, ids] of owners) bundles.get(key).conversation_id = unique(ids)
  for (const schedule of codeSchedules) {
    if (!['done','failed','cancelled'].includes(schedule.last_status) || !Number(schedule.last_finished_at) || (state.workspace_id && schedule.book_id !== state.workspace_id)) continue
    if (results.some(result => result.goal_id === schedule.id && result.run_id === schedule.last_command_id)) continue
    const key = 'code:' + schedule.id + ':' + schedule.last_command_id
    bundles.set(key, {
      id: key, run_id: schedule.last_command_id, goal_id: schedule.id, title: schedule.title || schedule.id,
      summary: schedule.prompt, status: schedule.last_status, artifacts: [],
      conversation_id: schedule.session_id, conversation_kind: 'code',
      created_at: new Date(Number(schedule.last_finished_at) * 1000).toISOString(),
      attention: needsAction(schedule.last_status),
    })
  }
  const byGoal = new Map()
  for (const item of bundles.values()) {
    if (!item.goal_id) continue
    if (!byGoal.has(item.goal_id)) byGoal.set(item.goal_id, [])
    byGoal.get(item.goal_id).push(item)
  }
  for (const history of byGoal.values()) {
    history.sort((a,b) => resultTimestamp(b.created_at) - resultTimestamp(a.created_at))
    const latest = history[0]
    latest.previous_output = history.find(item => item !== latest && !item.attention && item.artifacts.some(file => !runtimeFile(file)) && /done|complete|success|ready/i.test(item.status))
    latest.attempts = history.length
    const schedule = codeSchedules.find(s => s.id === latest.goal_id && s.book_id === state.workspace_id)
    const failed = schedule?.last_status === 'failed' && schedule.last_command_id === latest.run_id
    latest.retry_queued = failed && !!(schedule.pending_command_id ||
      (schedule.enabled && Number(schedule.next_due_at) > 0 && Number(schedule.next_due_at) * 1000 <= Date.now()))
    latest.can_retry = failed && !latest.retry_queued
    latest.retry_resumes = latest.can_retry && schedule.enabled === false
  }
  return [...bundles.values()].map(bundle => ({
    ...bundle, revision: JSON.stringify([bundle.status, bundle.summary, bundle.artifacts, bundle.created_at]),
  })).sort((a, b) => resultTimestamp(b.created_at) - resultTimestamp(a.created_at))
}

// Retain every receipt in history while one recurring task occupies one row in
// the attention queue. A more recent success clears the old failure.
export function pendingResults(bundles) {
  const latest = new Map()
  for (const item of bundles) {
    const key = item.goal_id ? 'goal:' + item.goal_id : item.id
    if (!latest.has(key) || resultTimestamp(item.created_at) > resultTimestamp(latest.get(key).created_at)) latest.set(key, item)
  }
  return [...latest.values()].filter(item => item.attention)
}

export function filterResultBundles(bundles, filter, query, receipts = {}) {
  const needle = query.toLocaleLowerCase().trim()
  return (filter === 'attention' ? pendingResults(bundles) : bundles).filter(bundle =>
    (filter !== 'unread' || receipts[bundle.id] !== bundle.revision) &&
    (!needle || [bundle.title, bundle.summary, bundle.workspace_id, ...bundle.artifacts.map(item => item.path)].join(' ').toLocaleLowerCase().includes(needle)))
}
