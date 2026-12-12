import { workPanelItems, renderTaskDraft, installPackWorkspace, mergeTaskThreads, taskPosition, taskResultPackage, taskArtifacts, taskSources, downloadTaskFile } from './work-journey-runtime.js'
import { hasConversation, resultBundles, resultTimestamp } from './work-results.js'
import { currentWork, renderCurrentWork, workVisit } from './current-work.js'
import { renderResearchTab } from './wiki-research-runtime.js'
import { uiText, uiLocale, userContent } from './ui-locale.js'
import { iconMarkup, setIconButton } from './ui-icons.js'
let specialistBuilderPromise = null
const rootSelector = '[data-testid="workspace-feature-overlays"]'
const taskDrafts = new Map()
const recipeDrafts = new Map()
const bookPanels = new Map()
const preferenceDrafts = new Map()
const learningDrafts = new Map()
const bookWorkOrigins = new Map()
const seenTaskOutputs = new Map()
let resultInboxRuntime = null
let resultInboxPromise = null
let taskScheduleRuntime = null
let taskSchedulePromise = null
let workspaceRoomRuntime = null
let workspaceRoomPromise = null
let bookCalendarRuntime = null
let bookCalendarPromise = null
let localToolView = null
let versionTarget = null
let versionFocus = null

function openVersions(target = {}) {
  const from = featureState.toolbox_open && ['results','preferences'].includes(featureState.toolbox_tab) ? featureState.toolbox_tab : ''
  versionTarget = {...target,from}
  versionFocus = document.activeElement?.shadowRoot?.activeElement || document.activeElement
  localToolView = null
  featureState.selection_toolbar = null
  emit('toolbox-tab', 'versions')
}

function renderVersions(state) {
  const target = versionTarget || {}
  const path = target.path || (state.workspace_mode === 'Code' ? state.opened_source : state.selected_document)
  return renderLocalTool({...state, selected_document:path}, 'versions', () => {
    const host = element('div', 'document-tool-content work-versions')
    host.textContent = uiText('Loading…')
    const thread = currentThreads().find(t => t.id === (target.task || state.task_id))
    import('./work-version-runtime.js').then(runtime => {
      if (!host.isConnected) return
      runtime.renderVersions(host, {
        ...target, path, workspace: state.workspace_id, task: target.task || state.task_id,
        editable: state.workspace_mode === 'Wiki' && !state.editing_document && !target.run && path === state.selected_document,
        sources: [...taskSources(thread).map(s => s.path), ...(state.task_files || []), ...(state.recent_paths || [])],
        refresh: () => forward('refresh-work-version',state.workspace_id,path),
        preferencesChanged: () => { featureState.preferences_loaded_for = '' },
      })
    }).catch(() => { host.textContent = uiText('Could not load versions. Reopen to retry.') })
    return host
  })
}

function renderLocalTool(state, tab, create) {
  const key = JSON.stringify([state.workspace_id, tab, state.selected_document || ''])
  if (localToolView?.key !== key) localToolView = { key, body: create() }
  return localToolView.body
}

function localToolPosition() {
  const body = localToolView?.body
  return body?.isConnected ? { body, top: body.scrollTop, focused: body.contains(document.activeElement) ? document.activeElement : null } : null
}

function restoreLocalToolPosition(position) {
  if (!position || !position.body.isConnected || position.body !== localToolView?.body) return
  if (position.focused?.isConnected) position.focused.focus({ preventScroll: true })
  position.body.scrollTop = position.top
}
let documentTableRuntime = null
let documentTablePromise = null
let serverState = {}
let learningRequestGeneration = 0
// Captured work owns an ephemeral, explicitly bound Learning Review. It never
// borrows the ordinary document toolbox's draft or ambient workspace.
let capturedLearning = null
let lastThreadPersistenceFingerprint = ''
let draftTaskId = ''
let pendingTaskScroll = null
let pendingTaskTransition = null
let lastHistoryPersistenceFingerprint = ''
const restoredDocumentKeys = new Set()
const serverThreadsByWorkspace = new Map()
const serverThreadLoads = new Set()
const pendingConversationWrites = new Map()
const writingConversations = new Set()
const conversationConflicts = new Map()
let pendingConversationWriteTimer = 0
const chatEnhancementSignatures = new WeakMap()
let livingArtifactRuntime = null
let livingArtifactRuntimePromise = null
let disposeLivingArtifactBridge = null
const featureState = {
  search_open: false,
  purpose: 'open',
  mode: 'files',
  query: '',
  synthesis_open: false,
  synthesis_title: uiText('New synthesis'),
  synthesis_status: '',
  synthesis: [],
  export_status: '',
  toolbox_open: false,
  toolbox_tab: 'review',
  active_anchor: null,
  selection_toolbar: null,
  thread_status: '',
  queued_followups: [],
  followup_identity: '',
  followup_loaded_for: '',
  followup_revision: 0,
  followup_save_timer: 0,
  followup_save_inflight: false,
  followup_save_dirty: false,
  last_task_busy: null,
  suppress_followup_auto_once: false,
  background_results_identity: '',
  background_results_timer: 0,
  background_result_ids: new Set(),
  preferences: [],
  preferences_loaded_for: '',
  preferences_status: '',
  preference_draft: null,
  learning_proposals: [],
  learning_loaded_for: '',
  learning_status: '',
  learning_draft: null,
  task_recipes: [],
  task_recipes_loaded: false,
  task_recipe_selected: '',
  task_recipe_status: '',
  source_subscriptions: [],
  source_subscriptions_loaded_for: '',
  source_subscription_status: '',
  source_subscription_draft: null,
  living_artifacts: [],
  living_artifacts_loaded_for: '',
  living_artifact_status: '',
  living_artifact_draft: null,
  review_threads: [],
  review_counts: { open: 0, unread: 0, required: 0, pinned: 0 },
  review_participants: [],
  review_threads_loaded_for: '',
  review_thread_status: '',
  review_drafts: new Map(),
  review_filter: 'all',
  dismissed_fragments: new Set(),
  pending_source_location: null,
  history_status: '',
  compare_left: '',
  compare_right: '',
  compare_filter: 'all',
  reviewed_markers: new Set(),
}

const storageKeys = {
  threads: 'moondesk.document-threads.v1',
  history: 'moondesk.document-history.v1',
  packs: 'moondesk.check-packs.v1',
  reviewed: 'moondesk.reviewed-markers.v1',
  followups: 'moondesk.queued-followups.v1',
  reviewViewer: 'moondesk.review-viewer.v1',
}

const checkPacks = [
  {
    id: 'document-quality',
    title: 'Document quality',
    description: 'Check clarity, contradictions, missing context, and unsupported claims.',
    reads: 'The selected document and explicitly attached sources',
    warns: 'Only when a material issue needs your decision',
    prompt: 'Check this document for clarity, contradictions, missing context, and unsupported claims. Suggest focused improvements and interrupt me only for material warnings.',
  },
  {
    id: 'spreadsheet-consistency',
    title: 'Spreadsheet consistency',
    description: 'Check formulas, outliers, inconsistent labels, and incomplete ranges.',
    reads: 'The selected spreadsheet and its formulas',
    warns: 'Broken formulas, material outliers, or ambiguous assumptions',
    prompt: 'Check this spreadsheet for formula consistency, outliers, inconsistent labels, and incomplete ranges. Preserve valid formulas and report only actionable warnings.',
  },
  {
    id: 'citation-audit',
    title: 'Citation audit',
    description: 'Trace important claims to workspace or web evidence.',
    reads: 'The selected document, attached workspace sources, and approved web search',
    warns: 'Important claims without adequate support',
    prompt: 'Audit the important claims in this document. Trace each material claim to workspace or web evidence, distinguish fact from inference, and return a concise citation report.',
  },
  {
    id: 'presentation-polish',
    title: 'Presentation polish',
    description: 'Check narrative flow, slide density, repetition, and executive readability.',
    reads: 'The selected presentation and its visible slide content',
    warns: 'Only structural problems that weaken the presentation',
    prompt: 'Review this presentation for narrative flow, slide density, repetition, and executive readability. Propose a concise improvement plan and only surface material warnings.',
  },
]

const ReviewPackageMaxConversationEntries = 80
const ReviewPackageEntryMaxChars = 48_000

function isLivingArtifactPath(path) {
  return /^book\/site\/generated\/living\/[^/]+\/index\.html$/.test(String(path || ''))
}

function ensureLivingArtifactRuntime() {
  if (livingArtifactRuntimePromise) return livingArtifactRuntimePromise
  livingArtifactRuntimePromise = import('./living-artifacts-runtime.js')
    .then(module => {
      livingArtifactRuntime = module
      disposeLivingArtifactBridge?.()
      disposeLivingArtifactBridge = module.installLivingArtifactBridge({
        getState: () => ({
          workspaceId: String(serverState.workspace_id || ''),
          selectedPath: String(serverState.selected_document || ''),
        }),
        onSaved: artifact => {
          featureState.living_artifacts = module.livingArtifactTransition(
            featureState.living_artifacts,
            artifact,
          )
          featureState.living_artifact_status = 'Saved in this MoonBook'
          render()
        },
        onError: () => {
          featureState.living_artifact_status = 'This artifact could not be synchronized'
          render()
        },
      })
      render()
      return module
    })
    .catch(error => {
      livingArtifactRuntimePromise = null
      featureState.living_artifact_status = 'Living artifacts could not be loaded'
      console.error(error)
      render()
      throw error
    })
  return livingArtifactRuntimePromise
}

function readStored(key, fallback) {
  try {
    const value = JSON.parse(globalThis.localStorage?.getItem(key) || 'null')
    return value ?? fallback
  } catch {
    return fallback
  }
}

function writeStored(key, value) {
  try {
    globalThis.localStorage?.setItem(key, JSON.stringify(value))
  } catch {
    // Persistence is an enhancement. The live document workflow remains usable.
  }
}

function reviewViewerId() {
  const existing = String(readStored(storageKeys.reviewViewer, '') || '').trim()
  if (existing) return existing
  const value = `viewer-${globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`}`
  writeStored(storageKeys.reviewViewer, value)
  return value
}

function boundedText(value, limit = 2400) {
  const text = String(value || '').replace(/\s+/g, ' ').trim()
  return text.length <= limit ? text : `${text.slice(0, limit - 1)}…`
}

function learningProposalTransition(records, updated) {
  if (!updated?.id) return records
  return [updated, ...records.filter(item => item.id !== updated.id)]
}

function learningProposalCounts(records) {
  return records.reduce((counts, item) => ({
    ...counts,
    [item.status]: (counts[item.status] || 0) + 1,
  }), { proposed: 0, accepted: 0, rejected: 0 })
}

function learningBookState(record) {
  if (record?.status !== 'accepted') return { label: record?.status === 'proposed' ? 'Review' : record?.status, action: '', message: record?.status === 'rejected' ? 'Proposal dismissed' : 'Waiting for your review' }
  const persistence = record.book_learning
  if (persistence?.status === 'unsupported') return { label: 'Desk only', action: '', message: 'Accepted for Desk guidance, but not saved to a Book. Select a MoonBook workspace to teach portable lessons.' }
  if (persistence?.status === 'persisted') return { label: 'Saved to book', action: '', message: 'Saved to this book’s portable learning' }
  if (!persistence) return { label: 'Desk only', action: 'Save to book', message: 'Accepted in Desk. Save this lesson to the book to make it portable.' }
  return {
    label: 'Book save incomplete',
    action: 'Retry book save',
    message: persistence.error === 'learning_book_content_conflict'
      ? 'Accepted in Desk, but the book contains different content for this lesson. Nothing was overwritten.'
      : 'Accepted in Desk, but not yet saved to the book. Retry the book save.',
  }
}

function learningRequestMatches(request, workspaceId, generation) {
  return request.workspaceId === String(workspaceId || '').trim() && request.generation === generation
}

function currentCapturedWork() {
  try {
    const root = document.querySelector(rootSelector)
    const binding = JSON.parse(root?.dataset.state || '{}').captured_work
    if (binding?.active !== true || binding.phase !== 'ready' ||
      !Number.isSafeInteger(binding.generation) || binding.generation < 0) return null
    for (const key of ['binding_key', 'workspace_id', 'book_root', 'session_id',
      'original_command_id', 'task_id', 'run_id', 'target_query']) {
      if (typeof binding[key] !== 'string' || !binding[key].trim()) return null
    }
    if (!globalThis.location) return null
    const actual = new URLSearchParams(globalThis.location.search)
    const expected = new URLSearchParams(binding.target_query)
    if (!['work_task', 'work_run', 'session', 'command', 'book_root', 'return_to']
      .every(key => (actual.get(key) || '') === (expected.get(key) || ''))) return null
    if (![['work_output_command', 'command_id'], ['work_output_path', 'path'],
      ['work_output_evidence', 'evidence_id']].every(([key, field]) =>
      (actual.get(key) || '') === (binding.output_hint?.[field] || ''))) return null
    return binding
  } catch {
    return null
  }
}

function sameCapturedBinding(left, right) {
  return Boolean(left && right &&
    ['binding_key', 'generation', 'workspace_id', 'book_root', 'session_id',
      'original_command_id', 'task_id', 'run_id', 'target_query'].every(key =>
      left[key] === right[key]) &&
    ['command_id', 'path', 'evidence_id'].every(key =>
      (left.output_hint?.[key] || '') === (right.output_hint?.[key] || '')))
}

function capturedLearningIsCurrent(context) {
  return context === capturedLearning && sameCapturedBinding(context?.binding, currentCapturedWork())
}

function capturedLearningSource(binding, source) {
  if (!source || typeof source.command_id !== 'string' || !source.command_id.trim() ||
    typeof source.turn_id !== 'string' || !source.turn_id.trim() ||
    typeof source.content !== 'string' || !source.content.trim()) return null
  const identities = [
    ['Workspace', binding.workspace_id], ['Book root', binding.book_root],
    ['Session', binding.session_id], ['Original command', binding.original_command_id],
    ['Source command', source.command_id], ['Turn', source.turn_id],
    ['Item', source.item_id], ['Client turn', source.client_turn_id],
    ['Conversation revision', source.conversation_revision], ['Continuation', source.continuation_id],
  ]
  if (identities.some(([, value]) => value != null && !['string', 'number'].includes(typeof value))) return null
  const header = 'Captured work learning source\n' + identities
    .filter(([, value]) => value != null && value !== '')
    .map(([label, value]) => `${label}: ${JSON.stringify(value)}`).join('\n') + '\n\nAnswer excerpt:\n'
  const marker = '\n[Answer excerpt truncated; source identity retained]'
  const available = 8000 - header.length
  if (available < marker.length) return null
  let excerpt = source.content
  if (excerpt.length > available) {
    excerpt = excerpt.slice(0, available - marker.length).replace(/[\uD800-\uDBFF]$/, '') + marker
  }
  return header + excerpt
}

function openCapturedLearning(action, value) {
  let payload
  try { payload = JSON.parse(value) } catch { return }
  const binding = currentCapturedWork()
  if (!sameCapturedBinding(payload?.binding, binding)) return
  const source = action === 'teach-captured-work' ? capturedLearningSource(binding, payload.source) : ''
  if (source === null) return
  if (!capturedLearningIsCurrent(capturedLearning)) {
    capturedLearning = {
      binding, open: false, drafts: new Map(), learning_draft: null,
      learning_proposals: [], learning_loaded_for: '', learning_status: '',
      request_generation: 0, load_inflight: false, save_inflight: false, save_uncertain: false,
    }
  }
  const context = capturedLearning
  if (source && !context.save_inflight && !context.save_uncertain) {
    if (!context.drafts.has(source)) {
      context.drafts.set(source, { kind: 'knowledge', detail: '', source })
    }
    context.learning_draft = context.drafts.get(source)
  }
  context.open = true
  featureState.search_open = false
  featureState.synthesis_open = false
  featureState.toolbox_open = false
  loadCapturedLearningProposals(context)
  render()
}

function loadCapturedLearningProposals(context, reload = false) {
  if (!capturedLearningIsCurrent(context) || context.save_inflight || context.load_inflight ||
    (!reload && context.learning_loaded_for === context.binding.binding_key)) return
  const workspaceId = context.binding.workspace_id
  const generation = ++context.request_generation
  context.load_inflight = true
  context.learning_loaded_for = context.binding.binding_key
  context.learning_status = 'Loading learning…'
  fetch(`/api/learning-proposals?workspace_id=${encodeURIComponent(workspaceId)}`)
    .then(response => response.ok ? response.json() : Promise.reject(new Error('load failed')))
    .then(payload => {
      if (!capturedLearningIsCurrent(context) || generation !== context.request_generation) return
      if (payload?.workspace_id !== workspaceId || !Array.isArray(payload.proposals)) throw new Error('invalid learning response')
      context.load_inflight = false
      context.learning_proposals = payload.proposals.filter(item =>
        item?.workspace_id === workspaceId && typeof item.id === 'string' && item.id)
      context.learning_status = ''
      if (context.save_uncertain) {
        const draft = context.learning_draft
        const found = draft && context.learning_proposals.some(item =>
          item.kind === draft.kind && item.detail === draft.detail.trim() && item.source === draft.source.trim())
        if (found) {
          context.drafts.delete(draft.source)
          context.learning_draft = null
        }
        context.learning_status = found
          ? 'The previously submitted proposal is saved. Review it below.'
          : 'Learning reloaded. Check the saved proposals before retrying any unconfirmed save.'
        context.save_uncertain = false
      }
      render()
    })
    .catch(() => {
      if (!capturedLearningIsCurrent(context) || generation !== context.request_generation) return
      context.load_inflight = false
      context.learning_status = context.save_uncertain
        ? 'Save is still unconfirmed. Learning Review could not be loaded. Use Reload before retrying.'
        : 'Learning Review could not be loaded. Use Reload to try again.'
      render()
    })
}

function saveCapturedLearningProposal(context, record, draft = null) {
  if (!capturedLearningIsCurrent(context) || context.load_inflight || context.save_inflight || context.save_uncertain) return
  if (record.action === 'propose') {
    if (!draft || context.learning_draft !== draft || !record.detail.trim()) return
  } else if (!context.learning_proposals.some(item => item.id === record.id)) return
  const workspaceId = context.binding.workspace_id
  const generation = ++context.request_generation
  context.save_inflight = true
  context.learning_status = record.action === 'propose' ? 'Saving proposal…' : 'Saving decision…'
  fetch('/api/learning-proposals', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ ...record, workspace_id: workspaceId }),
  })
    .then(response => response.ok ? response.json() : Promise.reject(new Error('save failed')))
    .then(saved => {
      if (!capturedLearningIsCurrent(context) || generation !== context.request_generation) return
      const expectedStatus = record.action === 'propose' ? 'proposed'
        : record.action === 'reject' ? 'rejected' : 'accepted'
      const matchesSubmitted = record.action === 'propose'
        ? saved?.kind === record.kind && saved?.detail === record.detail.trim() &&
          saved?.source === String(record.source || '').trim()
        : saved?.id === record.id
      if (typeof saved?.id !== 'string' || !saved.id.trim() ||
        saved.workspace_id !== workspaceId || saved.status !== expectedStatus ||
        !matchesSubmitted) throw new Error('invalid learning response')
      context.save_inflight = false
      context.learning_proposals = learningProposalTransition(context.learning_proposals, saved)
      if (draft && context.learning_draft === draft) {
        context.drafts.delete(draft.source)
        context.learning_draft = null
      }
      context.learning_status = learningBookState(saved).message
      render()
    })
    .catch(() => {
      if (!capturedLearningIsCurrent(context) || generation !== context.request_generation) return
      context.save_inflight = false
      context.save_uncertain = true
      context.learning_status = 'Save could not be confirmed. Your draft is kept. Use Reload to check saved proposals before retrying; nothing is automatically resubmitted.'
      render()
    })
  render()
}

function emitCapturedLearning(action, bindingKey, id) {
  const context = capturedLearning
  if (!capturedLearningIsCurrent(context) || context.binding.binding_key !== bindingKey) return
  if (action === 'captured-learning-close') {
    context.open = false
  } else if (context.save_inflight) {
    return
  } else if (action === 'captured-learning-cancel') {
    if (context.learning_draft) context.drafts.delete(context.learning_draft.source)
    context.learning_draft = null
  } else if (action === 'captured-learning-reload') {
    loadCapturedLearningProposals(context, true)
  } else if (action === 'captured-learning-new' && !context.save_uncertain) {
    if (!context.drafts.has('')) context.drafts.set('', { kind: 'preference', detail: '', source: '' })
    context.learning_draft = context.drafts.get('')
  } else if (['captured-learning-accept', 'captured-learning-reject', 'captured-learning-persist'].includes(action)) {
    saveCapturedLearningProposal(context, { action: action.replace('captured-learning-', ''), id })
    return
  }
  render()
}

function taskRecipeMissingFields(recipe, inputs) {
  return (recipe?.fields || [])
    .filter(field => field.required === true && !String(inputs?.[field.key] || '').trim())
    .map(field => field.key)
}

function sourceSubscriptionTransition(records, updated) {
  if (!updated?.id) return records
  return [updated, ...records.filter(item => item.id !== updated.id)]
}

function sourceSubscriptionCounts(records) {
  return records.reduce((counts, item) => ({
    ...counts,
    [item.status]: (counts[item.status] || 0) + 1,
  }), { active: 0, needs_setup: 0 })
}

function shouldRestoreDocumentThread(taskId, chatCount, alreadyHandled, draftPrompt = '', hasDraftContext = false) {
  return !String(taskId || '').trim() && Number(chatCount) === 0 && alreadyHandled !== true &&
    !String(draftPrompt || '').trim() && hasDraftContext !== true
}

function reviewRoomProjection(records, suppliedParticipants = []) {
  const threads = records.filter(item => item.kind === 'thread')
  const participants = []
  for (const value of [
    ...suppliedParticipants,
    ...records.flatMap(item => [item.author, item.assigned_to]),
  ]) {
    const participant = String(value || '').trim()
    if (participant && !participants.includes(participant)) participants.push(participant)
  }
  return {
    participants,
    threads: [
      ...threads.filter(item => item.pinned === true),
      ...threads.filter(item => item.pinned !== true),
    ],
  }
}

function reviewPackageFromState(state, records, evidence, preparedAt) {
  const room = reviewRoomProjection(records)
  const replies = records.filter(item => item.kind === 'reply')
  return {
    contract: 'moondesk.review-package.v1',
    title: `${state.workspace || 'MoonDesk workspace'} — Review Package`,
    workspace: state.workspace || 'MoonDesk workspace',
    document: state.selected_document || '',
    prepared_at: preparedAt,
    conversation: (state.chat || [])
      .filter(entry => entry.role === 'user' || entry.role === 'assistant')
      .slice(-ReviewPackageMaxConversationEntries)
      .map(entry => ({
        role: entry.role,
        content: String(entry.content || '').slice(0, ReviewPackageEntryMaxChars),
      })),
    discussions: room.threads.map(thread => ({
      id: thread.id,
      anchor: thread.anchor_label || 'Document',
      detail: boundedText(thread.detail, ReviewPackageEntryMaxChars),
      assigned_to: thread.assigned_to || '',
      status: thread.status || 'open',
      pinned: thread.pinned === true,
      replies: replies
        .filter(reply => reply.thread_id === thread.id)
        .map(reply => ({
          author: reply.author || 'Reply',
          detail: boundedText(reply.detail, ReviewPackageEntryMaxChars),
        })),
    })),
    evidence: (evidence || []).map(item => ({
      label: boundedText(item.label, 240),
      type: item.type || 'source',
      value: boundedText(item.value, 4_096),
    })),
  }
}

function htmlEscape(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character])
}

function reviewPackageHtml(data) {
  const discussion = item => `<article class="discussion${item.pinned ? ' pinned' : ''}"><div class="discussion-heading"><strong>${htmlEscape(item.anchor)}</strong><span>${item.pinned ? 'Pinned decision' : htmlEscape(item.status)}</span></div><p>${htmlEscape(item.detail)}</p><div class="meta">${item.assigned_to ? `Assigned to ${htmlEscape(item.assigned_to)} · ` : ''}${htmlEscape(item.status)}</div>${(item.replies || []).map(reply => `<blockquote><strong>${htmlEscape(reply.author)}</strong><br>${htmlEscape(reply.detail)}</blockquote>`).join('')}</article>`
  const section = (title, rows, renderRow) => rows?.length
    ? `<section><h2>${htmlEscape(title)}</h2>${rows.map(renderRow).join('')}</section>`
    : ''
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${htmlEscape(data.title)}</title><style>
body{font:15px/1.55 Inter,system-ui,sans-serif;max-width:900px;margin:0 auto;padding:46px 26px;color:#1f2937;background:#fff}header{border-bottom:2px solid #dbe4ee;padding-bottom:20px;margin-bottom:28px}h1{font-size:28px;margin:0 0 8px}h2{font-size:18px;margin-top:32px}.meta{color:#667085;font-size:12px}.discussion,.message,.evidence{padding:12px;border:1px solid #e0e7ef;border-radius:9px;margin:8px 0}.discussion.pinned{border-color:#8baacb;background:#f5f9fe}.discussion-heading{display:flex;justify-content:space-between;gap:12px}.discussion-heading span{color:#58708a;font-size:11px;font-weight:700}blockquote{margin:10px 0 0 18px;padding-left:10px;border-left:2px solid #cbd8e6}.user{background:#f3f7fd}@media print{body{padding:18px}}</style></head><body>
<header><div class="meta">MoonDesk Review Package · ${htmlEscape(data.contract)} · ${htmlEscape(data.prepared_at)}</div><h1>${htmlEscape(data.title)}</h1><div class="meta">Document: ${htmlEscape(data.document || 'Workspace')}</div><p>Review the pinned decisions and open discussions. Return comments with the document anchor and discussion wording so they can be resolved in the MoonDesk Review Room.</p></header>
${section('Pinned decisions', data.discussions?.filter(item => item.pinned), discussion)}
${section('Open discussions', data.discussions?.filter(item => !item.pinned), discussion)}
${section('Conversation excerpt', data.conversation, item => `<article class="message ${item.role === 'user' ? 'user' : ''}"><strong>${item.role === 'user' ? 'You' : 'MoonDesk'}</strong><p>${htmlEscape(item.content).replace(/\n/g, '<br>')}</p></article>`)}
${section('Evidence', data.evidence, item => `<div class="evidence"><strong>${htmlEscape(item.label)}</strong><div class="meta">${htmlEscape(item.type)} · ${htmlEscape(item.value)}</div></div>`)}
</body></html>`
}

function downloadReviewPackage() {
  const data = reviewPackageFromState(
    serverState,
    featureState.review_threads,
    sourceEntries(serverState),
    new Date().toISOString(),
  )
  const blob = new Blob([reviewPackageHtml(data)], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  const stem = String(data.workspace || 'moondesk-review').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'moondesk-review'
  link.href = url
  link.download = `${stem}-review-package.html`
  document.body.append(link)
  link.click()
  setTimeout(() => {
    link.remove()
    URL.revokeObjectURL(url)
  }, 1000)
}

function conversationPersistenceFingerprint(taskId, documentPath, status, chat) {
  const last = chat[chat.length - 1] || {}
  const content = String(last.content || '')
  return [
    taskId,
    documentPath,
    status,
    chat.length,
    last.role || '',
    content.length,
    content.slice(0, 32),
    content.slice(-64),
  ].join('|')
}

function chatProjectionFingerprint(state) {
  return [
    state.task_id || '',
    Number(state.chat_count) || 0,
    state.chat_revision || '',
    state.chat_tail_role || '',
    Number(state.chat_tail_bytes) || 0,
  ].join('|')
}

function hasNonWhitespaceText(content) {
  // A leading printable ASCII character proves the text is nonblank. Lexical
  // comparisons can inspect a concatenated stream without flattening the whole
  // string; indexing, slicing, regexes, and trim can materialize every byte.
  // Keep trim as the exact Unicode-whitespace fallback and preserve the original
  // content in the projection, including all leading/trailing whitespace.
  return (content >= '!' && content < '\x7f') || content.trim().length > 0
}

// State and message nodes can arrive in separate renders. A gap is never
// an edit, even when the same book already has a local conversation cache.
function chatProjectionReady(state, thread) {
  if (state.workspace_mode !== 'Wiki') return true
  if (!thread) return !state.chat_count && !state.task_id
  if (thread.dataset.chatProjection !== state.chat_projection_key) return false
  if (!state.chat_count) return !thread.children.length
  return thread.children.length > 0 || (state.chat_count === 1 && !state.chat_tail_bytes)
}

function chatEntryFromNode(node) {
  if (!(node instanceof HTMLElement)) return null
  if (node.classList.contains('wiki-chat-fragment') || node.dataset.kind && node.dataset.payload) {
    const role = String(node.dataset.kind || '').trim()
    const content = String(node.dataset.payload || '')
    return role && content ? { role, content } : null
  }
  if (!node.classList.contains('wiki-chat-message')) return null
  const role = String(node.dataset.chatRole || '').trim()
  const content = node.dataset.markdownRaw || node.querySelector(':scope > .wiki-chat-markdown')?.textContent || node.querySelector(':scope > p')?.textContent || ''
  return role && hasNonWhitespaceText(content) ? { role, content } : null
}

function projectChatFromDom(state, previousChat = [], previousFingerprint = '') {
  const fingerprint = chatProjectionFingerprint(state)
  if (fingerprint === previousFingerprint) return previousChat
  const thread = document.querySelector('[data-testid="wiki-chat-thread"]')
  if (!(thread instanceof HTMLElement)) return previousChat
  const nodes = Array.from(thread.children).filter(node =>
    node.classList?.contains('wiki-chat-message') ||
    node.classList?.contains('wiki-chat-fragment') || node.dataset?.kind && node.dataset?.payload)
  const expectedCount = Math.max(0, Number(state.chat_count) || 0)
  if (expectedCount === previousChat.length && nodes.length === expectedCount && expectedCount > 0) {
    const tail = chatEntryFromNode(nodes.at(-1))
    return tail ? [...previousChat.slice(0, -1), tail] : previousChat
  }
  return nodes.map(chatEntryFromNode).filter(Boolean)
}

function typedSourceEntries(chat) {
  const sources = []
  for (const [messageIndex, entry] of (chat || []).entries()) {
    if (entry.role !== 'source_ref' && entry.role !== 'artifact_ref') continue
    try {
      const value = JSON.parse(String(entry.content || ''))
      const path = String(value.workspace_path || value.path || '')
      if (!path) continue
      sources.push({
        type: entry.role === 'artifact_ref' ? 'artifact' : 'workspace',
        label: String(value.label || path.split('/').pop() || 'Source'),
        value: path,
        location: entry.role === 'source_ref' ? value : null,
        message_index: messageIndex,
      })
    } catch {}
  }
  return sources
}

function typedLocationLabel(value) {
  const details = []
  if (Number(value?.page) > 0) details.push(`page ${Number(value.page)}`)
  if (Number(value?.slide) > 0) details.push(`slide ${Number(value.slide)}`)
  if (value?.sheet) details.push(String(value.sheet))
  if (value?.cell_range) details.push(String(value.cell_range))
  if (value?.section) details.push(String(value.section))
  return details.join(' · ')
}

function documentKey(state = serverState) {
  return `${state.workspace_id || 'workspace'}::${state.selected_document || 'workspace'}`
}

function currentThreads() {
  const workspaceId = serverState.workspace_id || 'workspace'
  const all = readStored(storageKeys.threads, {})
  const local = Array.isArray(all[workspaceId]) ? all[workspaceId] : []
  if (serverThreadsByWorkspace.has(workspaceId)) {
    return mergeTaskThreads(serverThreadsByWorkspace.get(workspaceId), local)
  }
  return local
}

function normalizeDocumentPaths(...sources) {
  const seen = new Set()
  const out = []
  const add = value => {
    const clean = String(value || '').trim()
    if (clean && !seen.has(clean)) {
      seen.add(clean)
      out.push(clean)
    }
  }
  for (const source of sources) {
    if (Array.isArray(source)) {
      for (const item of source) add(item)
    } else if (source) {
      add(source)
    }
  }
  return out
}

function artifactPathsFromChat(chat) {
  const out = []
  for (const entry of Array.isArray(chat) ? chat : []) {
    if (entry?.role !== 'artifact_ref') continue
    try {
      const parsed = JSON.parse(String(entry.content || '{}'))
      if (parsed?.path) out.push(String(parsed.path))
    } catch {}
  }
  return out
}

function threadMatchesDocument(thread, documentPath) {
  const target = String(documentPath || '').trim()
  if (!target) return (thread?.document || '') === ''
  if ((thread?.document || '') === target) return true
  if (Array.isArray(thread?.documents) && thread.documents.includes(target)) return true
  if (Array.isArray(thread?.position?.files) && thread.position.files.includes(target)) return true
  return false
}

function normalizeServerThread(record) {
  return {
    id: String(record.conversation_id || record.id || ''),
    title: String(record.title || 'Document conversation'),
    document: String(record.document_path || ''),
    documents: normalizeDocumentPaths(record.document_path, record.document_paths),
    baseline: String(record.document_baseline || ''),
    updated_at: Date.parse(record.updated_at || '') || Number(record.updated_at) || Date.now(),
    status: String(record.status || 'ready'),
    archived: Boolean(record.archived),
    revision: Number(record.revision) || 0,
    chat: Array.isArray(record.entries) ? record.entries : [],
  }
}

function loadServerThreads() {
  const workspaceId = String(serverState.workspace_id || '').trim()
  if (!workspaceId || serverThreadLoads.has(workspaceId)) return
  serverThreadLoads.add(workspaceId)
  fetch(`/api/document-conversations?workspace_id=${encodeURIComponent(workspaceId)}`)
    .then(response => response.ok ? response.json() : Promise.reject(new Error('conversation load failed')))
    .then(payload => {
      const records = Array.isArray(payload.conversations)
        ? payload.conversations.map(normalizeServerThread).filter(thread => thread.id)
        : []
      serverThreadsByWorkspace.set(workspaceId, records)
      if (serverState.workspace_id === workspaceId) {
        restoredDocumentKeys.delete(documentKey())
        render()
      }
    })
    .catch(() => {
      // Keep the bounded browser cache as an offline recovery copy.
      serverThreadLoads.delete(workspaceId)
    })
}

function queueServerConversationWrite(record) {
  const key = `${record.workspace_id}::${record.conversation_id}`
  if (conversationConflicts.has(key)) return
  pendingConversationWrites.set(key, record)
  globalThis.clearTimeout(pendingConversationWriteTimer)
  pendingConversationWriteTimer = globalThis.setTimeout(() => {
    for (const pending of pendingConversationWrites.keys()) void flushConversation(pending)
  }, 500)
}

async function flushConversation(key) {
  const next = pendingConversationWrites.get(key)
  if (!next || writingConversations.has(key)) return
  writingConversations.add(key)
  pendingConversationWrites.delete(key)
  const workspace = next.workspace_id
  try {
    const response = await fetch('/api/document-conversations', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(next),
    })
    if (!response.ok && response.status !== 409) return
    const payload = await response.json()
    const all = readStored(storageKeys.threads, {})
    const local = all[workspace] || []
    const threads = serverThreadsByWorkspace.get(workspace) || []
    const current = threads.find(thread => thread.id === next.conversation_id)
    const others = threads.filter(thread => thread.id !== next.conversation_id)
    if (response.status === 409) {
      // A concurrent editor won. Never retry an old draft against their revision.
      pendingConversationWrites.delete(key)
      const remote = payload.conversation && normalizeServerThread(payload.conversation)
      if (current) {
        const copy = { ...current, id: 'draft-' + globalThis.crypto.randomUUID(), draft: true,
          archived: false, revision: 0, title: current.title + ' · ' + uiText('Local copy') }
        all[workspace] = [copy, ...local.filter(thread => thread.id !== current.id)].slice(0, 24)
        writeStored(storageKeys.threads, all)
        conversationConflicts.set(key, copy)
        serverThreadsByWorkspace.set(workspace, [...(remote ? [remote] : []), copy, ...others])
        if (workspace === serverState.workspace_id) render()
      }
      return
    }
    const saved = normalizeServerThread(payload)
    if (saved.id !== next.conversation_id) return
    const queued = pendingConversationWrites.get(key)
    if (queued) queued.expected_revision = saved.revision
    const latest = queued && current ? { ...current, revision: saved.revision } : saved
    serverThreadsByWorkspace.set(workspace, [latest, ...others])
    const cached = local.find(thread => thread.id === saved.id)
    if (cached) {
      cached.revision = saved.revision
      writeStored(storageKeys.threads, all)
    }
  } catch {
    // Keep the bounded browser cache available when the server is offline.
  } finally {
    writingConversations.delete(key)
    if (pendingConversationWrites.has(key)) void flushConversation(key)
  }
}

function serverConversationRecord(thread, action = 'upsert') {
  const documentPaths = normalizeDocumentPaths(
    thread.document,
    thread.documents,
    thread.position?.document,
    thread.position?.files,
    artifactPathsFromChat(thread.chat),
  )
  return {
    action,
    workspace_id: serverState.workspace_id || '',
    conversation_id: thread.id,
    document_path: thread.document || documentPaths[0] || '',
    document_paths: documentPaths,
    document_baseline: thread.baseline || serverState.office?.baseline || '',
    title: thread.title || 'Document conversation',
    status: thread.status || 'ready',
    archived: Boolean(thread.archived),
    expected_revision: Number(thread.revision) || 0,
    entries: (thread.chat || []).slice(-240).map(entry => ({
      role: String(entry.role || ''),
      content: String(entry.content || '').slice(0, 240000),
    })),
  }
}

function enabledPackIds() {
  const stored = readStored(storageKeys.packs, {})
  if (Array.isArray(stored)) return new Set(stored)
  return new Set(stored[serverState.workspace_id || 'workspace'] || [])
}

function queuedFollowupKey() {
  return `${serverState.workspace_id || 'workspace'}::${serverState.task_id || 'new'}`
}

function loadQueuedFollowups() {
  const stored = readStored(storageKeys.followups, {})
  featureState.queued_followups = Array.isArray(stored[queuedFollowupKey()])
    ? stored[queuedFollowupKey()]
    : []
  featureState.followup_revision = 0
  const workspaceId = String(serverState.workspace_id || '').trim()
  const conversationId = String(serverState.task_id || '').trim()
  const identity = `${workspaceId}::${conversationId}`
  if (!workspaceId || !conversationId || featureState.followup_loaded_for === identity) return
  featureState.followup_loaded_for = identity
  fetch(`/api/document-followups?workspace_id=${encodeURIComponent(workspaceId)}&conversation_id=${encodeURIComponent(conversationId)}`)
    .then(response => response.ok ? response.json() : Promise.reject(new Error('follow-up load failed')))
    .then(queue => {
      if (`${serverState.workspace_id || ''}::${serverState.task_id || ''}` !== identity) return
      const remote = Array.isArray(queue.items) ? queue.items.map(item => ({
        id: String(item.id || ''),
        text: String(item.text || ''),
        state: String(item.state || 'draft'),
        created_at: String(item.created_at || ''),
      })).filter(item => item.id && item.text) : []
      featureState.followup_revision = Number(queue.revision) || 0
      if (remote.length) {
        featureState.queued_followups = remote
        const all = readStored(storageKeys.followups, {})
        all[queuedFollowupKey()] = remote
        writeStored(storageKeys.followups, all)
      } else if (featureState.queued_followups.length) {
        scheduleServerFollowupSave()
      }
      render()
    })
    .catch(() => {
      featureState.followup_loaded_for = ''
      featureState.thread_status = 'Follow-ups are available offline; sync will retry.'
      render()
    })
}

let scheduledWork = null
let scheduleGeneration = 0
function scheduleScope() {
  return JSON.stringify([serverState.library_scope,serverState.workspace_id,serverState.workspace_path])
}

function scheduledReceipts() {
  if (scheduledWork?.scope !== scheduleScope()) return []
  return [...scheduledWork.receipts,...(taskScheduleRuntime?.linkedScheduleResults(
    scheduledWork.schedules, taskScheduleRuntime.taskScheduleBindings(scheduledWork.schedules), serverState.workspace_id) || [])]
}

async function loadDocumentAutomationResults() {
  const workspaceId = serverState.workspace_id
  const scope = scheduleScope()
  const generation = ++scheduleGeneration
  globalThis.clearTimeout(featureState.background_results_timer)
  if (!workspaceId || (!serverState.task_id && !draftTaskId && serverState.workspace_mode !== 'Desk' && !featureState.toolbox_open)) return
  const previous = scheduledWork?.scope === scope ? scheduledWork : null
  const [documents, scheduled] = await Promise.allSettled([
    fetch('/api/document-automation-results?workspace_id=' + encodeURIComponent(workspaceId)).then(r=>r.ok ? r.json() : null),
    import('./task-schedule-runtime.js').then(async runtime => {
      taskScheduleRuntime = runtime
      const response = await fetch('/api/mooncode/schedules')
      return response.ok ? response.json() : null
    }),
  ])
  if (scope !== scheduleScope() || generation !== scheduleGeneration || !globalThis.document?.querySelector(rootSelector)) return
  const schedules = scheduled.value?.schedules?.filter(s=>s.book_id===workspaceId) || []
  const receipts = documents.value?.results || previous?.receipts || []
  if (scheduled.value) taskScheduleRuntime.rememberTaskSchedules(workspaceId,schedules)
  scheduledWork = {scope,receipts,schedules}
  const conversationId = serverState.task_id || draftTaskId
  const recent = new Map()
  for (const result of scheduledReceipts()) {
    if (!conversationId || result.conversation_id !== conversationId || !result.id || result.conversation_kind === 'code') continue
    const key = result.goal_id || result.id
    const last = recent.get(key)
    if (!last || resultTimestamp(result.created_at) >= resultTimestamp(last.created_at)) recent.set(key,result)
  }
  const unseen = [...recent.values()].filter(result => {
    if (featureState.background_result_ids.has(result.id)) return false
    featureState.background_result_ids.add(result.id)
    if (result.warning && result.goal_id) {
      const last = (serverState.chat || []).filter(entry=>entry.role==='background_result').map(entry=>{
        try { return JSON.parse(entry.content) } catch { return {} }
      }).reverse().find(item=>item.goal_id===result.goal_id)
      if (last?.warning && last.decision===result.decision) return false
    }
    return true
  })
  if (unseen.length) forward('append-background-results', JSON.stringify(unseen))
  if (JSON.stringify(previous) !== JSON.stringify(scheduledWork)) {
    const current = featureState.result_run
    if (current?.goal_id) {
      const latest = resultBundles(serverState,currentThreads(),scheduledReceipts(),schedules).find(b=>b.goal_id===current.goal_id)
      if (latest) featureState.result_run = latest
    }
    render()
  }
  if (generation === scheduleGeneration && (schedules.length || conversationId || serverState.workspace_mode === 'Desk')) {
    featureState.background_results_timer = globalThis.setTimeout(loadDocumentAutomationResults, 30000)
    featureState.background_results_timer?.unref?.()
  }
}

function saveQueuedFollowups() {
  const stored = readStored(storageKeys.followups, {})
  stored[queuedFollowupKey()] = featureState.queued_followups
  writeStored(storageKeys.followups, stored)
  scheduleServerFollowupSave()
}

function scheduleServerFollowupSave() {
  const workspaceId = String(serverState.workspace_id || '').trim()
  const conversationId = String(serverState.task_id || '').trim()
  if (!workspaceId || !conversationId) return
  featureState.followup_save_dirty = true
  globalThis.clearTimeout(featureState.followup_save_timer)
  featureState.followup_save_timer = globalThis.setTimeout(flushServerFollowupSave, 120)
}

function mergeFollowupQueues(remote, local) {
  const localById = new Map(local.map(item => [item.id, item]))
  const merged = remote.map(item => localById.get(item.id) || item)
  const remoteIds = new Set(remote.map(item => item.id))
  merged.push(...local.filter(item => !remoteIds.has(item.id)))
  return merged.slice(0, 64)
}

function flushServerFollowupSave() {
  if (featureState.followup_save_inflight || !featureState.followup_save_dirty) return
  const workspaceId = String(serverState.workspace_id || '').trim()
  const conversationId = String(serverState.task_id || '').trim()
  if (!workspaceId || !conversationId) return
  const identity = `${workspaceId}::${conversationId}`
  featureState.followup_save_dirty = false
  featureState.followup_save_inflight = true
  const items = featureState.queued_followups.map(item => ({
    id: item.id,
    text: item.text,
    state: item.state || 'draft',
    created_at: item.created_at || '',
  }))
  fetch('/api/document-followups', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      workspace_id: workspaceId,
      conversation_id: conversationId,
      task_id: conversationId,
      expected_revision: featureState.followup_revision,
      items,
    }),
  }).then(async response => {
    const payload = await response.json().catch(() => ({}))
    if (response.status === 409 && payload.queue) {
      if (`${serverState.workspace_id || ''}::${serverState.task_id || ''}` === identity) {
        const remote = Array.isArray(payload.queue.items) ? payload.queue.items : []
        featureState.queued_followups = mergeFollowupQueues(remote, featureState.queued_followups)
        featureState.followup_revision = Number(payload.queue.revision) || 0
        featureState.followup_save_dirty = true
        featureState.thread_status = 'Follow-ups changed elsewhere; MoonDesk merged the independent drafts.'
      }
      return
    }
    if (!response.ok) throw new Error('follow-up save failed')
    if (`${serverState.workspace_id || ''}::${serverState.task_id || ''}` === identity) {
      featureState.followup_revision = Number(payload.revision) || featureState.followup_revision
    }
  }).catch(() => {
    featureState.followup_save_dirty = true
    featureState.thread_status = 'Follow-up sync will retry.'
  }).finally(() => {
    featureState.followup_save_inflight = false
    if (featureState.followup_save_dirty) {
      featureState.followup_save_timer = globalThis.setTimeout(flushServerFollowupSave, 250)
    }
    render()
  })
}

function loadAgentPreferences() {
  const workspaceId = String(serverState.workspace_id || '').trim()
  if (!workspaceId || featureState.preferences_loaded_for === workspaceId) return
  const scope = scheduleScope()
  featureState.preferences = []
  featureState.preference_draft = preferenceDrafts.get(workspaceId) || null
  featureState.preferences_loaded_for = workspaceId
  featureState.preferences_status = 'Loading preferences…'
  fetch(`/api/preferences/agent-memory?workspace_id=${encodeURIComponent(workspaceId)}`)
    .then(response => response.ok ? response.json() : Promise.reject(new Error('load failed')))
    .then(payload => {
      if (scope !== scheduleScope() || featureState.preferences_loaded_for !== workspaceId) return
      featureState.preferences = Array.isArray(payload.preferences) ? payload.preferences : []
      featureState.preferences_status = ''
      render()
    })
    .catch(() => {
      if (scope !== scheduleScope()) return
      featureState.preferences_status = 'Preferences could not be loaded'
      render()
    })
}

function saveAgentPreference(record) {
  const workspaceId = serverState.workspace_id
  featureState.preferences_status = 'Saving…'
  const existing = featureState.preferences.find(item => item.id && item.id === record.id)
  fetch('/api/preferences/agent-memory', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      workspace_id: serverState.workspace_id || '',
      expected_revision: Number(existing?.revision) || 0,
      ...record,
    }),
  })
    .then(async response => {
      const payload = await response.json().catch(() => ({}))
      if (serverState.workspace_id !== workspaceId) return null
      if (response.status === 409 && payload.preference) {
        featureState.preferences = [
          payload.preference,
          ...featureState.preferences.filter(item => item.id !== payload.preference.id),
        ]
        featureState.preference_draft = { ...payload.preference }
        featureState.preferences_status = 'This preference changed elsewhere. Review the latest version before saving.'
        render()
        return null
      }
      if (!response.ok) throw new Error('save failed')
      return payload
    })
    .then(saved => {
      if (!saved) return
      preferenceDrafts.delete(workspaceId)
      if (serverState.workspace_id !== workspaceId) return
      if (saved.forgotten) {
        featureState.preferences = featureState.preferences.filter(item => item.id !== saved.id)
      } else {
        featureState.preferences = [saved, ...featureState.preferences.filter(item => item.id !== saved.id)]
      }
      featureState.preferences_status = 'Saved'
      featureState.preference_draft = null
      render()
    })
    .catch(() => {
      if (serverState.workspace_id !== workspaceId) return
      featureState.preferences_status = 'Preference could not be saved'
      render()
    })
}

function loadLearningProposals() {
  const workspaceId = String(serverState.workspace_id || '').trim()
  if (!workspaceId) {
    learningRequestGeneration += 1
    featureState.learning_proposals = []
    featureState.learning_loaded_for = ''
    return
  }
  if (featureState.learning_loaded_for === workspaceId) return
  featureState.learning_draft = learningDrafts.get(workspaceId) || null
  featureState.learning_proposals = []
  featureState.learning_loaded_for = workspaceId
  featureState.learning_status = 'Loading learning…'
  const request = { workspaceId, generation: ++learningRequestGeneration }
  fetch(`/api/learning-proposals?workspace_id=${encodeURIComponent(workspaceId)}`)
    .then(response => response.ok ? response.json() : Promise.reject(new Error('load failed')))
    .then(payload => {
      if (!learningRequestMatches(request, serverState.workspace_id, learningRequestGeneration)) return
      featureState.learning_proposals = Array.isArray(payload.proposals) ? payload.proposals : []
      featureState.learning_status = ''
      render()
    })
    .catch(() => {
      if (!learningRequestMatches(request, serverState.workspace_id, learningRequestGeneration)) return
      featureState.learning_status = 'Learning Review could not be loaded. Use Reload to try again.'
      render()
    })
}

function saveLearningProposal(record) {
  const workspaceId = String(serverState.workspace_id || '').trim()
  const request = { workspaceId, generation: ++learningRequestGeneration }
  featureState.learning_status = record.action === 'propose' ? 'Saving proposal…' : 'Saving decision…'
  fetch('/api/learning-proposals', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ ...record, workspace_id: workspaceId }),
  })
    .then(response => response.ok ? response.json() : Promise.reject(new Error('save failed')))
    .then(saved => {
      if (!learningRequestMatches(request, serverState.workspace_id, learningRequestGeneration)) return
      featureState.learning_proposals = learningProposalTransition(featureState.learning_proposals, saved)
      learningDrafts.delete(workspaceId)
      featureState.learning_draft = null
      featureState.learning_status = learningBookState(saved).message
      featureState.learning_loaded_for = ''
      render()
    })
    .catch(() => {
      if (!learningRequestMatches(request, serverState.workspace_id, learningRequestGeneration)) return
      featureState.learning_loaded_for = ''
      featureState.learning_status = 'Save could not be confirmed. Reload the lesson and retry if needed.'
      render()
    })
}

function loadTaskRecipes() {
  if (featureState.task_recipes_loaded) return
  featureState.task_recipes_loaded = true
  featureState.task_recipe_status = 'Loading tasks…'
  fetch('/api/task-recipes')
    .then(response => response.ok ? response.json() : Promise.reject(new Error('load failed')))
    .then(payload => {
      featureState.task_recipes = Array.isArray(payload.recipes) ? payload.recipes : []
      featureState.task_recipe_status = ''
      render()
    })
    .catch(() => {
      featureState.task_recipes_loaded = false
      featureState.task_recipe_status = 'Task recipes could not be loaded'
      render()
    })
}

function startTaskRecipe(recipeId, inputs) {
  const workspaceId = serverState.workspace_id || ''
  const recipe = featureState.task_recipes.find(item => item.recipe_id === recipeId)
  const missing = taskRecipeMissingFields(recipe, inputs)
  if (missing.length) {
    featureState.task_recipe_status = 'Complete the required fields'
    render()
    return
  }
  featureState.task_recipe_status = 'Preparing your task…'
  fetch('/api/task-recipes', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      workspace_id: serverState.workspace_id || '',
      recipe_id: recipeId,
      inputs,
    }),
  })
    .then(response => response.ok ? response.json() : Promise.reject(new Error('start failed')))
    .then(instance => {
      if (workspaceId !== serverState.workspace_id) return
      featureState.task_recipe_status = 'Starting in chat…'
      featureState.toolbox_open = false
      featureState.task_recipe_selected = ''
      persistCurrentThread()
      forward('start-recipe', instance.prompt || '', '', recipe.title || '')
      render()
    })
    .catch(() => {
      featureState.task_recipe_status = 'This task could not be prepared'
      render()
    })
}

function loadSourceSubscriptions() {
  const workspaceId = String(serverState.workspace_id || '').trim()
  if (!workspaceId) {
    featureState.source_subscriptions = []
    featureState.source_subscriptions_loaded_for = ''
    return
  }
  if (featureState.source_subscriptions_loaded_for === workspaceId) return
  featureState.source_subscriptions = []
  featureState.source_subscriptions_loaded_for = workspaceId
  fetch(`/api/source-subscriptions?workspace_id=${encodeURIComponent(workspaceId)}`)
    .then(response => response.ok ? response.json() : Promise.reject(new Error('load failed')))
    .then(payload => {
      featureState.source_subscriptions = Array.isArray(payload.subscriptions)
        ? payload.subscriptions
        : []
      featureState.source_subscription_status = ''
      render()
    })
    .catch(() => {
      featureState.source_subscriptions_loaded_for = ''
      featureState.source_subscription_status = 'Subscriptions could not be loaded'
      render()
    })
}

function saveSourceSubscription(record) {
  featureState.source_subscription_status = 'Saving source…'
  fetch('/api/source-subscriptions', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ workspace_id: serverState.workspace_id || '', ...record }),
  })
    .then(response => response.ok ? response.json() : Promise.reject(new Error('save failed')))
    .then(saved => {
      featureState.source_subscriptions = sourceSubscriptionTransition(
        featureState.source_subscriptions,
        saved,
      )
      featureState.source_subscription_draft = null
      featureState.source_subscription_status = 'Source saved. Setting up background work…'
      render()
      setupSourceSubscription(saved)
    })
    .catch(() => {
      featureState.source_subscription_status = 'This source could not be saved'
      render()
    })
}

function setupSourceSubscription(record) {
  featureState.source_subscription_status = 'Setting up background work…'
  fetch('/api/town/standing-goals', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      title: record.title || 'Keep source current',
      prompt: record.prompt || '',
      target_book_id: serverState.workspace_id || '',
      cadence_ticks: Number(record.cadence_ticks) || 10080,
      source_policy: record.source_kind === 'folder' ? 'workspace-first' : 'web-first',
      review_policy: 'bookkeeper_review',
      enabled: true,
    }),
  })
    .then(response => response.ok ? response.json() : Promise.reject(new Error('setup failed')))
    .then(goal => {
      const standingGoalId = String(goal.id || goal.standing_goal_id || '').trim()
      if (!standingGoalId) throw new Error('missing standing work identity')
      return fetch('/api/source-subscriptions', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          action: 'activate',
          workspace_id: serverState.workspace_id || '',
          id: record.id,
          standing_goal_id: standingGoalId,
        }),
      })
    })
    .then(response => response.ok ? response.json() : Promise.reject(new Error('link failed')))
    .then(active => {
      featureState.source_subscriptions = sourceSubscriptionTransition(
        featureState.source_subscriptions,
        active,
      )
      featureState.source_subscription_status = 'This source will now be checked in the background'
      render()
    })
    .catch(() => {
      featureState.source_subscription_status = 'Source saved. Background setup needs MoonTown; you can retry here.'
      render()
    })
}

function loadLivingArtifacts() {
  const workspaceId = String(serverState.workspace_id || '').trim()
  if (!workspaceId) {
    featureState.living_artifacts = []
    featureState.living_artifacts_loaded_for = ''
    return
  }
  ensureLivingArtifactRuntime().catch(() => {})
  if (featureState.living_artifacts_loaded_for === workspaceId) return
  featureState.living_artifacts = []
  featureState.living_artifacts_loaded_for = workspaceId
  featureState.living_artifact_status = 'Loading artifacts…'
  fetch(`/api/living-artifacts?workspace_id=${encodeURIComponent(workspaceId)}`)
    .then(response => response.ok ? response.json() : Promise.reject(new Error('load failed')))
    .then(payload => {
      featureState.living_artifacts = Array.isArray(payload.artifacts)
        ? payload.artifacts
        : []
      featureState.living_artifact_status = ''
      render()
    })
    .catch(() => {
      featureState.living_artifacts_loaded_for = ''
      featureState.living_artifact_status = 'Living artifacts could not be loaded'
      render()
    })
}

function createLivingArtifact(record) {
  featureState.living_artifact_status = 'Creating artifact…'
  fetch('/api/living-artifacts', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      action: 'create',
      workspace_id: serverState.workspace_id || '',
      ...record,
    }),
  })
    .then(response => response.ok ? response.json() : Promise.reject(new Error('create failed')))
    .then(artifact => {
      featureState.living_artifacts = livingArtifactRuntime
        ? livingArtifactRuntime.livingArtifactTransition(featureState.living_artifacts, artifact)
        : [artifact, ...featureState.living_artifacts.filter(item => item.id !== artifact.id)]
      featureState.living_artifact_draft = null
      featureState.living_artifact_status = 'Artifact created'
      featureState.toolbox_open = false
      forward('open-path', artifact.path || '')
      render()
    })
    .catch(() => {
      featureState.living_artifact_status = 'This artifact could not be created'
      render()
    })
}

function loadDocumentReviewThreads() {
  const workspaceId = String(serverState.workspace_id || '').trim()
  const documentPath = String(serverState.selected_document || '').trim()
  if (!workspaceId || !documentPath) return
  const baseline = String(serverState.office?.baseline || '')
  const key = `${workspaceId}:${documentPath}:${baseline}`
  if (featureState.review_threads_loaded_for === key) return
  featureState.review_threads_loaded_for = key
  fetch(`/api/document-review-threads?workspace_id=${encodeURIComponent(workspaceId)}&document_path=${encodeURIComponent(documentPath)}&baseline=${encodeURIComponent(baseline)}&viewer_id=${encodeURIComponent(reviewViewerId())}`)
    .then(response => response.ok ? response.json() : Promise.reject(new Error('load failed')))
    .then(payload => {
      if (key !== `${serverState.workspace_id}:${serverState.selected_document}:${serverState.office?.baseline || ''}`) return
      featureState.review_threads = Array.isArray(payload.threads) ? payload.threads : []
      featureState.review_counts = {
        open: Number(payload.open_count) || 0,
        unread: Number(payload.unread_count) || 0,
        required: Number(payload.required_action_count) || 0,
        pinned: Number(payload.pinned_count) || 0,
      }
      featureState.review_participants = Array.isArray(payload.participants)
        ? payload.participants
        : []
      featureState.review_thread_status = ''
      render()
    })
    .catch(() => {
      if (key !== `${serverState.workspace_id}:${serverState.selected_document}:${serverState.office?.baseline || ''}`) return
      featureState.review_thread_status = 'Review discussions could not be loaded'
      render()
    })
}

function saveDocumentReviewThread(record) {
  const context = documentKey()
  featureState.review_thread_status = 'Saving…'
  const parent = featureState.review_threads.find(item => item.kind === 'thread' && item.id === record.thread_id)
  fetch('/api/document-review-threads', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      workspace_id: serverState.workspace_id || '',
      document_path: serverState.selected_document || '',
      document_baseline: serverState.office?.baseline || '',
      author_id: reviewViewerId(),
      author: readStored('moondesk.room-profile.v1', {}).name || 'You',
      expected_revision: Number(parent?.revision) || 0,
      ...record,
    }),
  })
    .then(async response => {
      const payload = await response.json().catch(() => ({}))
      if (response.status === 409) {
        featureState.review_threads_loaded_for = ''
        featureState.review_thread_status = 'This discussion changed elsewhere. MoonDesk loaded the latest version.'
        loadDocumentReviewThreads()
        return null
      }
      if (!response.ok) throw new Error('save failed')
      return payload
    })
    .then(saved => {
      if (!saved) return
      const draftKey = `${context}:${record.action === 'reply' ? record.thread_id : 'new'}`
      if (['create', 'reply'].includes(record.action) && featureState.review_drafts.get(draftKey)?.detail.trim() === record.detail) featureState.review_drafts.delete(draftKey)
      if (context !== documentKey()) return
      featureState.review_threads_loaded_for = ''
      featureState.review_thread_status = 'Saved'
      loadDocumentReviewThreads()
    })
    .catch(() => {
      if (context !== documentKey()) return
      featureState.review_thread_status = 'Review discussion could not be saved'
      render()
    })
}

function markDocumentReviewsRead() {
  if (!serverState.workspace_id || !serverState.selected_document) return
  saveDocumentReviewThread({ action: 'mark-read', viewer_id: reviewViewerId() })
}

function queueFollowup(text) {
  const value = String(text || '').trim()
  if (!value) return
  featureState.queued_followups.push({
    id: `followup-${Date.now()}-${featureState.queued_followups.length}`,
    text: value,
    state: 'draft',
    created_at: new Date().toISOString(),
  })
  saveQueuedFollowups()
  forward('set-chat-prompt', '')
  featureState.thread_status = 'Follow-up queued. You can still edit or reorder it.'
  render()
}

function taskIsBusy() {
  const status = String(serverState.request_status || '').toLowerCase()
  return ['sending', 'working', 'generating', 'queued'].some(value => status.includes(value))
}

function shouldAutoSendFollowup(previousBusy, currentBusy, suppressed) {
  return previousBusy === true && currentBusy === false && !suppressed
}

function maybeSendNextFollowup() {
  if (taskIsBusy() || !featureState.queued_followups.length) return
  const next = featureState.queued_followups.find(item => item.state !== 'sending')
  if (!next) return
  next.state = 'sending'
  saveQueuedFollowups()
  globalThis.setTimeout(() => forward('submit-chat-prompt', next.text), 0)
}

function persistEnabledPackIds(enabled) {
  const stored = readStored(storageKeys.packs, {})
  const all = Array.isArray(stored) ? {} : stored
  all[serverState.workspace_id || 'workspace'] = Array.from(enabled)
  writeStored(storageKeys.packs, all)
}

function persistCurrentThread() {
  if (pendingTaskTransition || serverState.chat_projection_pending) return
  if (serverState.workspace_mode !== 'Wiki') return
  const activeTaskId = String(serverState.task_id || '').trim()
  const chat = Array.isArray(serverState.chat) ? serverState.chat : []
  if (!activeTaskId && !chat.length && !serverState.request_prompt) return
  const workspaceId = serverState.workspace_id || 'workspace'
  const taskId = activeTaskId || (draftTaskId ||= `draft-${globalThis.crypto.randomUUID()}`)
  if (conversationConflicts.has(`${workspaceId}::${taskId}`)) return
  const previous = currentThreads().find(thread => thread.id === taskId)
  const previousPosition = previous?.position || {}
  const localPanel = !['threads', 'tasks'].includes(featureState.toolbox_tab)
    ? { open: featureState.toolbox_open, tab: featureState.toolbox_tab } : previousPosition.panel
  const position = taskPosition(serverState, { chat_scroll: previousPosition.chat_scroll || 0, panel: localPanel })
  const persistenceFingerprint = workspaceId + JSON.stringify(position) + conversationPersistenceFingerprint(
    taskId,
    serverState.selected_document || '',
    serverState.request_status || '',
    chat,
  )
  if (persistenceFingerprint === lastThreadPersistenceFingerprint) return
  const all = readStored(storageKeys.threads, {})
  const threads = Array.isArray(all[workspaceId]) ? all[workspaceId] : []
  const firstUser = serverState.work_title || chat.find(entry => entry.role === 'user')?.content || serverState.request_prompt || 'Task'
  const record = {
    id: taskId,
    title: previous?.title && previous.title !== 'Document conversation' ? previous.title : boundedText(firstUser, 72),
    document: serverState.selected_document || previous?.document || '',
    documents: normalizeDocumentPaths(
      serverState.selected_document,
      previous?.document,
      previous?.documents,
      previousPosition?.files,
      position?.files,
      artifactPathsFromChat(chat),
    ),
    baseline: serverState.office?.baseline || previous?.baseline || '',
    updated_at: Date.now(),
    status: serverState.request_status || 'ready',
    archived: !!previous?.archived,
    revision: Number(previous?.revision) || 0,
    draft: !activeTaskId,
    position: { ...position, updated_at: Date.now() },
    chat: chat.slice(-240).map(entry => ({
      role: String(entry.role || ''),
      content: String(entry.content || '').slice(0, 240000),
    })),
  }
  all[workspaceId] = [record, ...threads.filter(item => item.id !== taskId && (!activeTaskId || item.id !== draftTaskId))]
    .sort((left, right) => right.updated_at - left.updated_at)
    .slice(0, 24)
  writeStored(storageKeys.threads, all)
  const serverThreads = currentThreads().filter(item => item.id !== taskId && (!activeTaskId || item.id !== draftTaskId))
  serverThreadsByWorkspace.set(workspaceId, [record, ...serverThreads].slice(0, 256))
  if (activeTaskId) {
    if (draftTaskId) {
      const bindings = readStored('moondesk.task-schedules.v1', {})
      let changed = false
      for (const [id,binding] of Object.entries(bindings)) {
        if (binding.workspaceId === workspaceId && binding.conversationId === draftTaskId) {
          binding.previousDraft = draftTaskId
          binding.conversationId = activeTaskId
          changed = true
          import('./task-schedule-runtime.js').then(runtime => runtime.bindExistingSchedule(id,binding)).catch(()=>{})
        }
      }
      if (changed) writeStored('moondesk.task-schedules.v1', bindings)
    }
    // Opening files, moving panels and recovering a cursor are local navigation.
    const next = serverConversationRecord(record)
    if (!previous || JSON.stringify(next.entries) !== JSON.stringify(serverConversationRecord(previous).entries)) {
      queueServerConversationWrite(next)
    }
    draftTaskId = ''
  }
  lastThreadPersistenceFingerprint = persistenceFingerprint
}

function updateThread(threadId, update) {
  const all = readStored(storageKeys.threads, {})
  const workspaceId = serverState.workspace_id || 'workspace'
  const threads = Array.isArray(all[workspaceId]) ? all[workspaceId] : []
  all[workspaceId] = threads.map(thread => thread.id === threadId
    ? { ...thread, ...update, updated_at: Date.now() }
    : thread)
  writeStored(storageKeys.threads, all)
  const next = currentThreads().map(thread => thread.id === threadId
    ? { ...thread, ...update, updated_at: Date.now() }
    : thread)
  serverThreadsByWorkspace.set(workspaceId, next)
  const changed = next.find(thread => thread.id === threadId)
  if (changed && !changed.draft) queueServerConversationWrite(serverConversationRecord(changed))
}

function maybeRestoreCurrentThread() {
  if (serverState.workspace_mode !== 'Wiki' || serverState.request_prompt || serverState.chat_projection_pending) return
  const key = documentKey()
  if (!shouldRestoreDocumentThread(
    serverState.task_id,
    (serverState.chat || []).length,
    restoredDocumentKeys.has(key),
    serverState.request_prompt,
    serverState.chat_draft_has_context,
  )) return
  if (!globalThis.__moondeskWorkspaceFeaturesDispatch) return
  restoredDocumentKeys.add(key)
  const thread = currentThreads().find(item =>
    !item.archived && threadMatchesDocument(item, serverState.selected_document || ''))
  if (thread) {
    restoreTask(thread, undefined, true)
  }
}

function restoreTask(thread, documentPath = thread.position?.document ?? thread.document ?? '', automaticRestore = false) {
  conversationConflicts.delete(`${serverState.workspace_id}::${thread.id}`)
  if (!thread.position) thread = { ...thread, position: { files: taskSources(thread).filter(source => source.kind === 'workspace').map(source => source.path) } }
  pendingTaskTransition = { taskId: thread.draft ? '' : thread.id, draftId: thread.draft ? thread.id : '', prompt: thread.position?.prompt || '', document: documentPath, automaticRestore, panel: thread.position?.panel }
  if (!automaticRestore) {
    featureState.toolbox_open = thread.position?.panel?.open === true
    if (thread.position?.panel?.tab) featureState.toolbox_tab = thread.position.panel.tab
  }
  pendingTaskScroll = { workspaceId: serverState.workspace_id, taskId: thread.draft ? '' : thread.id, top: Number(thread.position?.chat_scroll) || 0 }
  forward('restore-thread', thread.draft ? '' : thread.id, documentPath, JSON.stringify(thread.chat || []), JSON.stringify({ ...thread.position, title: thread.title, restore_kind: automaticRestore ? 'automatic' : 'explicit' }))
}

function forward(action, first = '', second = '', third = '', fourth = '') {
  if (action === 'draft-task' && second !== 'code') pendingTaskTransition = { taskId: '', draftId: '', prompt: first }
  if (action === 'new-thread') pendingTaskTransition = { taskId: '', draftId: '', prompt: '' }
  globalThis.__moondeskWorkspaceFeaturesDispatch?.(
    String(action),
    String(first),
    String(second),
    String(third),
    String(fourth),
  )
}

async function importCapturedFiles(files) {
  const workspaceId = String(serverState.workspace_id || '').trim()
  if (!workspaceId || !Array.isArray(files) || !files.length) return
  for (const file of files) {
    const content = String(file?.content || '')
    const isDataUrl = content.startsWith('data:')
    try {
      const response = await fetch(`/api/workspaces/${encodeURIComponent(workspaceId)}/import`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          kind: file?.source === 'paste' ? 'paste' : 'file',
          title: String(file?.name || 'Captured media'),
          filename: String(file?.name || 'captured-media'),
          browser_import_id: String(file?.id || ''),
          content_type: String(file?.media_type || 'application/octet-stream'),
          content: isDataUrl ? '' : content,
          data_url: isDataUrl ? content : '',
        }),
      })
      if (!response.ok) throw new Error(`capture import failed: ${response.status}`)
      const imported = await response.json()
      forward('attach-captured', imported.path || '', imported.data_path || '')
    } catch (error) {
      console.error('Captured media could not be added', error)
    }
  }
}

function pin(workspaceId, path, title, kind) {
  if (featureState.synthesis.some(item =>
    item.workspace_id === workspaceId && item.path === path)) {
    featureState.synthesis_status = 'Already pinned'
  } else {
    featureState.synthesis.push({
      workspace_id: workspaceId,
      path,
      title,
      kind,
    })
    featureState.synthesis_status = `Pinned ${title}`
  }
  featureState.search_open = false
  featureState.synthesis_open = true
  render()
}

function emit(action, first = '', second = '', third = '', fourth = '') {
  if (action.startsWith('captured-learning-')) {
    emitCapturedLearning(action, first, second)
    return
  }
  switch (action) {
    case 'close-toolbox':
      featureState.used_rule_ids = []
      if (featureState.toolbox_tab === 'versions') {
        localToolView = null
        const from = versionTarget?.from
        versionTarget = null
        versionFocus?.focus?.({preventScroll:true})
        versionFocus = null
        if (from && first === 'back') return emit('toolbox-tab',from)
      }
      featureState.toolbox_open = false
      render()
      return
    case 'toolbox-tab':
      featureState.toolbox_tab = first
      featureState.toolbox_open = true
      if (first === 'preferences') loadAgentPreferences()
      if (first === 'learning') loadLearningProposals()
      if (first === 'tasks') loadTaskRecipes()
      if (first === 'sources') loadSourceSubscriptions()
      if (first === 'artifacts') loadLivingArtifacts()
      if (first === 'review') loadDocumentReviewThreads()
      render()
      return
    case 'new-thread':
      persistCurrentThread()
      draftTaskId = ''
      restoredDocumentKeys.add(documentKey())
      featureState.thread_status = 'Started a new document conversation'
      forward('new-thread')
      render()
      return
    case 'restore-thread': {
      const thread = currentThreads().find(item => item.id === first)
      if (!thread) {
        featureState.thread_status = 'That conversation is no longer available'
      } else {
        featureState.thread_status = `Restored ${thread.title}`
        featureState.toolbox_open = false
        restoreTask(thread)
      }
      render()
      return
    }
    case 'archive-thread':
      updateThread(first, { archived: second !== 'restore' })
      featureState.thread_status = second === 'restore'
        ? 'Conversation restored to the active list'
        : 'Conversation archived'
      render()
      return
    case 'rename-thread':
      updateThread(first, { title: boundedText(second, 72) || 'Document conversation' })
      featureState.thread_status = 'Conversation renamed'
      render()
      return
    case 'followup-edit': {
      const item = featureState.queued_followups.find(entry => entry.id === first)
      if (item) item.text = second
      saveQueuedFollowups()
      return
    }
    case 'followup-delete':
      featureState.queued_followups = featureState.queued_followups.filter(entry => entry.id !== first)
      saveQueuedFollowups()
      render()
      return
    case 'followup-move': {
      const index = featureState.queued_followups.findIndex(entry => entry.id === first)
      const offset = second === 'up' ? -1 : 1
      const target = index + offset
      if (index >= 0 && target >= 0 && target < featureState.queued_followups.length) {
        const [item] = featureState.queued_followups.splice(index, 1)
        featureState.queued_followups.splice(target, 0, item)
        saveQueuedFollowups()
        render()
      }
      return
    }
    case 'followup-send-now': {
      const index = featureState.queued_followups.findIndex(entry => entry.id === first)
      if (index < 0) return
      const item = featureState.queued_followups[index]
      item.state = 'sending'
      saveQueuedFollowups()
      forward('submit-chat-prompt', item.text)
      render()
      return
    }
    case 'followup-submitted': {
      const index = featureState.queued_followups.findIndex(entry =>
        entry.state === 'sending' && entry.text === first)
      if (index >= 0) featureState.queued_followups.splice(index, 1)
      saveQueuedFollowups()
      featureState.thread_status = 'Follow-up sent as its own turn.'
      render()
      return
    }
    case 'followup-failed': {
      const item = featureState.queued_followups.find(entry =>
        entry.state === 'sending' && entry.text === first)
      if (item) item.state = 'draft'
      saveQueuedFollowups()
      featureState.suppress_followup_auto_once = true
      featureState.thread_status = 'Follow-up was kept because it could not be sent.'
      render()
      return
    }
    case 'preference-toggle': {
      const item = featureState.preferences.find(entry => entry.id === first)
      if (item) saveAgentPreference({ ...item, enabled: !item.enabled })
      return
    }
    case 'preferences-reload':
      featureState.preferences_loaded_for = ''
      loadAgentPreferences()
      render()
      return
    case 'preference-edit': {
      const item = featureState.preferences.find(entry => entry.id === first)
      if (item) featureState.preference_draft = { ...item }
      render()
      return
    }
    case 'preference-cancel':
      featureState.preference_draft = null
      preferenceDrafts.delete(serverState.workspace_id)
      render()
      return
    case 'preference-forget':
      saveAgentPreference({ action: 'forget', id: first })
      return
    case 'teach-answer':
      featureState.learning_draft = {
        kind: 'knowledge',
        detail: '',
        source: boundedText(decodeURIComponent(first), 8000),
      }
      learningDrafts.set(serverState.workspace_id, featureState.learning_draft)
      featureState.toolbox_open = true
      featureState.toolbox_tab = 'learning'
      loadLearningProposals()
      render()
      return
    case 'learning-new':
      featureState.learning_draft = { kind: 'preference', detail: '', source: '' }
      learningDrafts.set(serverState.workspace_id, featureState.learning_draft)
      render()
      return
    case 'learning-cancel':
      featureState.learning_draft = null
      learningDrafts.delete(serverState.workspace_id)
      render()
      return
    case 'learning-accept':
      saveLearningProposal({ action: 'accept', id: first })
      return
    case 'learning-reject':
      saveLearningProposal({ action: 'reject', id: first })
      return
    case 'learning-persist':
      saveLearningProposal({ action: 'persist', id: first })
      return
    case 'learning-reload':
      featureState.learning_loaded_for = ''
      loadLearningProposals()
      render()
      return
    case 'recipe-select':
      featureState.task_recipe_selected = first
      featureState.task_recipe_status = ''
      render()
      return
    case 'recipe-back':
      featureState.task_recipe_selected = ''
      featureState.task_recipe_status = ''
      render()
      return
    case 'source-subscription-new':
      featureState.source_subscription_draft = {
        source_kind: 'website',
        source: '',
        title: '',
        cadence: 'weekly',
        change_rule: '',
      }
      featureState.source_subscription_status = ''
      render()
      return
    case 'source-subscription-cancel':
      featureState.source_subscription_draft = null
      featureState.source_subscription_status = ''
      render()
      return
    case 'source-subscription-retry': {
      const subscription = featureState.source_subscriptions.find(item => item.id === first)
      if (subscription) setupSourceSubscription(subscription)
      return
    }
    case 'source-subscription-run': {
      const subscription = featureState.source_subscriptions.find(item => item.id === first)
      if (!subscription) return
      featureState.toolbox_open = false
      forward('start-recipe', subscription.prompt || '')
      render()
      return
    }
    case 'living-artifact-new':
      featureState.living_artifact_draft = {
        kind: 'checklist',
        title: '',
        purpose: '',
        items: '',
      }
      featureState.living_artifact_status = ''
      render()
      return
    case 'living-artifact-cancel':
      featureState.living_artifact_draft = null
      featureState.living_artifact_status = ''
      render()
      return
    case 'living-artifact-open':
      featureState.toolbox_open = false
      forward('open-path', first)
      render()
      return
    case 'living-artifact-duplicate': {
      const artifact = featureState.living_artifacts.find(item => item.id === first)
      if (artifact) createLivingArtifact({ action: 'duplicate', id: artifact.id, title: `${artifact.title || 'Artifact'} copy` })
      return
    }
    case 'living-artifact-export': {
      const artifact = featureState.living_artifacts.find(item => item.id === first)
      if (!artifact) return
      import('./workspace-artifact-export.js').then(runtime => runtime.downloadArtifact(artifact))
      return
    }
    case 'review-thread-resolve':
      saveDocumentReviewThread({ action: 'resolve', thread_id: first })
      return
    case 'review-thread-reopen':
      saveDocumentReviewThread({ action: 'reopen', thread_id: first })
      return
    case 'review-filter':
      featureState.review_filter = first
      render()
      return
    case 'review-refresh':
      featureState.review_threads_loaded_for = ''
      loadDocumentReviewThreads()
      return
    case 'review-thread-pin':
      saveDocumentReviewThread({
        action: second === 'unpin' ? 'unpin' : 'pin',
        thread_id: first,
      })
      return
    case 'review-thread-ask': {
      const thread = featureState.review_threads.find(item =>
        item.kind === 'thread' && item.id === first)
      if (!thread) return
      featureState.toolbox_open = false
      forward(
        'submit-chat-prompt',
        `Join the review discussion for ${thread.anchor_label || 'the current document'}. ` +
        `Discussion: ${thread.detail || ''}. ` +
        `${thread.assigned_to ? `It is assigned to ${thread.assigned_to}. ` : ''}` +
        'Respond in the normal chat with a concise recommendation. Keep any document change reviewable before saving.',
      )
      render()
      return
    }
    case 'review-package':
      downloadReviewPackage()
      featureState.review_thread_status = 'Review package download started'
      render()
      return
    case 'review-mark-read':
      markDocumentReviewsRead()
      return
    case 'typed-source': {
      let value
      try { value = JSON.parse(first) } catch { return }
      featureState.pending_source_location = value
      if (!trySelectTypedLocation(value)) forward('open-path', String(value.workspace_path || ''), 'document')
      render()
      return
    }
    case 'typed-artifact': {
      let value
      try { value = JSON.parse(first) } catch { return }
      const path = String(value.path || value.workspace_path || '')
      if (path) forward('open-path', path)
      return
    }
    case 'typed-automation-dismiss':
      featureState.dismissed_fragments.add(first)
      render()
      return
    case 'typed-automation-confirm': {
      let value
      try { value = JSON.parse(first) } catch { return }
      fetch('/api/town/standing-goals', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          title: value.title || 'Standing watch',
          prompt: value.prompt || 'Repeat the confirmed document check.',
          target_book_id: serverState.workspace_id || '',
          cadence_ticks: Number(value.cadence_ticks) || 60,
          source_policy: value.source_policy || 'workspace-only',
          review_policy: value.review_policy || 'bookkeeper_review',
          conversation_id: serverState.task_id || '',
          document_path: serverState.selected_document || '',
          enabled: true,
        }),
      }).then(response => {
        if (!response.ok) throw new Error('create failed')
        featureState.dismissed_fragments.add(first)
        featureState.thread_status = 'Background work confirmed'
        render()
      }).catch(() => {
        featureState.thread_status = 'Background work could not be created'
        render()
      })
      return
    }
    case 'selection-action': {
      const anchor = featureState.active_anchor
      if (!anchor) return
      const intent = first || 'ask'
      if (intent === 'comment') {
        featureState.selection_toolbar = null
        featureState.toolbox_open = true
        featureState.toolbox_tab = 'review'
        loadDocumentReviewThreads()
        render()
        return
      }
      const verbs = {
        ask: 'Help me with this selection.',
        explain: 'Explain this selection clearly and note any important context.',
        check: 'Check this selection for correctness, consistency, and material risks.',
        improve: 'Improve this selection while preserving its intent and factual meaning.',
        source: 'Use this selection as a source for my next request.',
      }
      const prompt = `${verbs[intent] || verbs.ask}\n\nDocument: ${anchor.path || 'current document'}\nLocation: ${anchor.section || ''}${anchor.reference ? ` · ${anchor.reference}` : ''}\nSelected content:\n“${anchor.text}”`
      featureState.selection_toolbar = null
      forward(
        'add-context',
        JSON.stringify({
          id: `selection:${anchor.path}:${anchor.index || anchor.reference || anchor.section}`,
          kind: 'selection',
          label: `${anchor.path || 'Current document'}${anchor.reference ? ` · ${anchor.reference}` : anchor.section ? ` · ${anchor.section}` : ''}`,
          value: anchor.path || '',
          detail: anchor.text,
        }),
        intent === 'source' ? '' : verbs[intent] || verbs.ask,
        intent === 'ask' || intent === 'source' ? 'draft' : 'send',
      )
      render()
      return
    }
    case 'context-conversation': {
      const thread = currentThreads().find(item => item.id === first)
      if (!thread) return
      featureState.search_open = false
      forward(
        'add-context',
        JSON.stringify({
          id: `conversation:${thread.id}`,
          kind: 'conversation',
          label: thread.title,
          value: thread.id,
          detail: '',
        }),
        '',
        'draft',
      )
      render()
      return
    }
    case 'context-artifact':
    case 'context-inbox': {
      const kind = action === 'context-artifact' ? 'artifact' : 'inbox'
      const path = String(second || '').trim()
      if (!path) return
      featureState.search_open = false
      forward(
        'add-context',
        JSON.stringify({
          id: `${kind}:${first || serverState.workspace_id || ''}:${path}`,
          kind,
          label: third || path.split('/').pop() || path,
          value: path,
          detail: fourth || '',
        }),
        '',
        'draft',
      )
      render()
      return
    }
    case 'context-url': {
      let url
      try { url = new URL(first) } catch { return }
      if (!['http:', 'https:'].includes(url.protocol)) return
      featureState.search_open = false
      forward('add-context', JSON.stringify({
        id: `url:${url.href}`,
        kind: 'url',
        label: url.hostname,
        value: url.href,
        detail: '',
      }), '', 'draft')
      render()
      return
    }
    case 'copy-answer': {
      const text = decodeURIComponent(first)
      globalThis.navigator?.clipboard?.writeText(text).catch(() => {})
      featureState.thread_status = 'Answer copied'
      render()
      return
    }
    case 'use-answer': {
      const text = decodeURIComponent(first)
      const docxHost = document.querySelector('[data-testid="wiki-docx-document"]')
      const cursor = globalThis.__moondeskDocxCursor
      if (docxHost && typeof globalThis.__moondeskApplyDocxOps === 'function' && cursor && Number.isFinite(cursor.paragraph_index)) {
        const cleanLines = text.split('\n').map(line => line.trim()).filter(Boolean)
        if (cursor.end > cursor.start && cursor.selected_text) {
          const singleLine = cleanLines.join(' ')
          if (singleLine) {
            void globalThis.__moondeskApplyDocxOps([{
              op: 'replace_range',
              target: { paragraph_index: cursor.paragraph_index },
              range: { start: cursor.start, end: cursor.end },
              selected_text: cursor.selected_text,
              text: singleLine,
            }], { author: 'MoonDesk AI' })
            return
          }
        } else if (cleanLines.length) {
          void globalThis.__moondeskApplyDocxOps([{
            op: 'insert_after',
            target: { paragraph_index: cursor.paragraph_index },
            paragraphs: cleanLines,
          }], { author: 'MoonDesk AI' })
          return
        }
      }
      const prompt = `Use the following answer in the selected document. Choose the most appropriate location, preserve document style, and show the proposed change for review before saving.\n\n${text}`
      forward('ask-selection', prompt, 'send')
      return
    }
    case 'apply-docx-ops': {
      if (typeof globalThis.__moondeskApplyDocxOps === 'function') {
        try {
          const ops = JSON.parse(decodeURIComponent(first))
          if (Array.isArray(ops) && ops.length) {
            void globalThis.__moondeskApplyDocxOps(ops, { author: 'MoonDesk AI' })
          }
        } catch {}
      }
      return
    }
    case 'apply-pptx-ops': {
      void (async () => {
        try {
          const spec = JSON.parse(decodeURIComponent(first))
          const ws = serverState.workspace_id || ''
          if (!ws || !spec || !Array.isArray(spec.ops) || !spec.ops.length) return
          const targetPath = String(spec.output_path || serverState.selected_document || '').trim()
          if (!targetPath) return
          let baseline = ''
          if (spec.template_path) {
            // Creating or updating from a template `.pptx` in the workspace
            const res = await fetch(`/api/workspaces/${encodeURIComponent(ws)}/office/save`, {
              method: 'POST',
              credentials: 'same-origin',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                path: targetPath,
                baseline: '',
                operation: 'pptx-from-template',
                template_path: spec.template_path,
                ops: spec.ops,
              }),
            })
            const data = await res.json().catch(() => ({}))
            if (!res.ok || !data?.ok) {
              featureState.thread_status = data?.error || `Presentation save failed (${res.status})`
              render()
              return
            }
            featureState.thread_status = `Created ${targetPath}`
            render()
            const nextUrl = new URL(globalThis.location.href)
            nextUrl.searchParams.set('workspace', ws)
            nextUrl.searchParams.set('path', targetPath)
            nextUrl.searchParams.set('activity', 'pages')
            globalThis.location.href = nextUrl.toString()
            return
          }
          const openRes = await fetch(`/api/workspaces/${encodeURIComponent(ws)}/office?path=${encodeURIComponent(targetPath)}`, {
            credentials: 'same-origin',
            cache: 'no-store',
          })
          const openData = await openRes.json().catch(() => ({}))
          baseline = openData?.baseline || ''
          if (!baseline) {
            featureState.thread_status = 'Presentation baseline unavailable'
            render()
            return
          }
          const res = await fetch(`/api/workspaces/${encodeURIComponent(ws)}/office/save`, {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              path: targetPath,
              baseline,
              operation: 'pptx-ops',
              ops: spec.ops,
            }),
          })
          const data = await res.json().catch(() => ({}))
          if (!res.ok || !data?.ok) {
            featureState.thread_status = data?.error || `Presentation update failed (${res.status})`
            render()
            return
          }
          featureState.thread_status = `Updated ${targetPath}`
          render()
          globalThis.location.reload()
        } catch (err) {
          featureState.thread_status = String(err?.message || err || 'Presentation update failed')
          render()
        }
      })()
      return
    }
    case 'pin-answer': {
      const text = decodeURIComponent(first)
      featureState.synthesis.push({
        workspace_id: serverState.workspace_id || '',
        path: '',
        title: boundedText(text, 56),
        kind: 'MoonDesk answer',
        text,
      })
      featureState.synthesis_status = 'Answer pinned'
      featureState.synthesis_open = true
      render()
      return
    }
    case 'mark-reviewed': {
      const reviewed = new Set(readStored(storageKeys.reviewed, []))
      reviewed.add(first)
      writeStored(storageKeys.reviewed, Array.from(reviewed).slice(-500))
      featureState.reviewed_markers = reviewed
      render()
      return
    }
    case 'jump-marker':
      jumpToMarker(first)
      return
    case 'history-select':
      if (second === 'left') featureState.compare_left = first
      else featureState.compare_right = first
      render()
      return
    case 'history-filter':
      featureState.compare_filter = first
      render()
      return
    case 'toggle-pack': {
      const enabled = enabledPackIds()
      if (enabled.has(first)) enabled.delete(first)
      else enabled.add(first)
      persistEnabledPackIds(enabled)
      render()
      return
    }
    case 'run-pack': {
      const pack = checkPacks.find(item => item.id === first)
      if (pack) {
        featureState.toolbox_open = false
        forward('ask-selection', pack.prompt, 'send')
      }
      render()
      return
    }
    case 'reveal-inbox':
      forward('reveal-inbox')
      return
    case 'close-search':
      featureState.search_open = false
      render()
      return
    case 'mode':
      featureState.mode = first
      render()
      return
    case 'query':
      featureState.query = first
      forward('query', first)
      return
    case 'search':
      forward('search', featureState.mode, featureState.purpose)
      return
    case 'choose': {
      if (featureState.purpose === 'pin') {
        const hit = (serverState.hits || []).find(item =>
          item.workspace_id === first && item.path === second)
        if (hit) pin(first, second, hit.title, hit.kind)
      } else {
        featureState.search_open = false
        forward('choose', first, second, featureState.purpose)
        render()
      }
      return
    }
    case 'open-path':
      featureState.search_open = false
      forward('open-path', first, featureState.purpose)
      render()
      return
    case 'pin':
      pin(first, second, third, fourth)
      return
    case 'open-synthesis':
      featureState.search_open = false
      featureState.synthesis_open = true
      render()
      return
    case 'close-synthesis':
      featureState.synthesis_open = false
      render()
      return
    case 'synthesis-search':
      featureState.synthesis_open = false
      featureState.search_open = true
      featureState.purpose = 'pin'
      featureState.mode = 'files'
      featureState.query = serverState.query || ''
      render()
      return
    case 'synthesis-title':
      featureState.synthesis_title = first
      return
    case 'remove-pin':
      featureState.synthesis = featureState.synthesis.filter(item =>
        item.workspace_id !== first || item.path !== second)
      featureState.synthesis_status = 'Removed source'
      render()
      return
    case 'clear-synthesis':
      featureState.synthesis = []
      featureState.synthesis_status = 'Board cleared'
      render()
      return
    case 'start-synthesis':
      forward(
        'start-synthesis',
        first,
        featureState.synthesis_title,
        featureState.synthesis.map(item => item.path
          ? item.path
          : `note:${boundedText(item.text || item.title, 4000)}`).join('\n'),
      )
      featureState.synthesis_open = false
      render()
      return
    default:
      forward(action, first, second, third, fourth)
  }
}

function element(tag, className = '', text = '') {
  const value = document.createElement(tag)
  if (className) value.className = className
  if (text) value.textContent = text
  return value
}

function button(className, text, action, args = [], options = {}) {
  const value = element('button', className, text)
  value.type = 'button'
  value.disabled = options.disabled === true
  if (options.title) value.title = options.title
  if (options.label) value.setAttribute('aria-label', options.label)
  if (typeof options.pressed === 'boolean') {
    value.setAttribute('aria-pressed', String(options.pressed))
  }
  value.addEventListener('click', event => {
    event.stopPropagation()
    emit(action, ...args)
  })
  return value
}

function utilityButton(icon, label, action, args = []) {
  const control = button('moon-icon-button', '', action, args, { label, title: label })
  control.innerHTML = iconMarkup(icon)
  return control
}

function heading(eyebrow, title) {
  const copy = element('div')
  copy.append(element('p', 'eyebrow', eyebrow), element('h2', '', title))
  return copy
}

function purposeTitle(purpose) {
  if (purpose === 'workflow') return 'Choose a workflow file'
  if (purpose === 'document') return 'Choose a document'
  if (purpose === 'attach') return 'Add context'
  if (purpose === 'pin') return 'Add to synthesis'
  return 'Search everything'
}

function modeLabel(mode) {
  return {
    files: 'Exact', semantic: 'Meaning', structure: 'Structure',
    code: 'Code', issues: 'Issues', work: 'Work',
  }[mode] || 'Exact'
}

function renderEmpty(state) {
  const empty = element('div', 'universal-search-empty')
  const stateKey = state.search_state || (state.searching ? 'loading' : state.query ? 'legitimate-zero' : 'idle')
  const copy = {
    'first-use-empty': ['Start with a name, phrase, or symbol', 'Search files, knowledge, code, and work in this MoonBook.'],
    loading: ['Working on it', 'Searching your books.'],
    'legitimate-zero': ['No results', 'No matching pages, notes, or sources were found.'],
    stale: ['This may be out of date', 'Refresh to see the latest information.'],
    disconnected: ['You’re offline', 'Check your connection and try again.'],
    'capability-limited': ['This action isn’t available', 'Your current setup doesn’t support this action.'],
    'recoverable-error': ['Something went wrong', 'Try the search again.'],
    'terminal-error': ['This can’t continue', 'Return to Pages and choose another action.'],
  }[stateKey] || [state.query ? 'No matching work found' : 'Start with a name, phrase, or symbol', state.search_status || '']
  empty.dataset.testid = 'pages-search-state'
  empty.dataset.state = stateKey
  const announcement = element('div')
  announcement.dataset.testid = 'pages-search-state-announcement'
  announcement.setAttribute('role', 'status')
  announcement.setAttribute('aria-live', 'polite')
  announcement.setAttribute('aria-atomic', 'true')
  announcement.append(element('strong', '', copy[0]))
  if (!['idle', 'first-use-empty', 'loading', 'legitimate-zero'].includes(stateKey) && copy[1]) announcement.append(element('p', '', copy[1]))
  empty.append(announcement)
  if (['stale', 'disconnected', 'capability-limited', 'recoverable-error', 'terminal-error'].includes(stateKey)) {
    const technical = element('details', 'technical-details')
    technical.append(
      element('summary', '', 'Technical details'),
      element('p', '', state.search_status || 'The request did not complete.'),
    )
    empty.append(technical)
  }
  if (!state.query && state.recent_paths?.length) {
    const recent = element('div', 'universal-recent-paths')
    for (const path of state.recent_paths) {
      recent.append(userContent(button('universal-recent-path', path, 'open-path', [path])))
    }
    empty.append(recent)
  }
  return empty
}

function renderFileResults(state) {
  const fragment = document.createDocumentFragment()
  if (!state.hits?.length) {
    fragment.append(renderEmpty(state))
    return fragment
  }
  for (const hit of state.hits) {
    const row = element('div', 'universal-result')
    const action = state.purpose === 'attach' && hit.layer === 'inbox'
      ? 'context-inbox'
      : 'choose'
    const main = button(
      'universal-result-main',
      '',
      action,
      action === 'context-inbox'
        ? [hit.workspace_id, hit.path, hit.title, hit.snippet || '']
        : [hit.workspace_id, hit.path],
    )
    main.append(
      userContent(element('strong', '', hit.title)),
      userContent(element('small', '', `${hit.path} · ${hit.kind} · ${hit.workspace_name}`)),
    )
    if (hit.snippet) main.append(userContent(element('p', '', hit.snippet)))
    row.append(main)
    if (!['document', 'workflow', 'pin'].includes(state.purpose)) {
      row.append(button(
        'universal-result-pin',
        'Pin',
        'pin',
        [hit.workspace_id, hit.path, hit.title, hit.kind],
        { label: `Pin ${hit.title}`, title: 'Pin to synthesis board' },
      ))
    }
    fragment.append(row)
  }
  return fragment
}

function renderWorkResults(state) {
  const fragment = document.createDocumentFragment()
  const needle = String(state.query || '').trim().toLowerCase()
  const conversationRows = state.purpose === 'attach'
    ? currentThreads().filter(thread => !thread.archived).map(thread => ({
      type: 'conversation',
      title: thread.title,
      detail: `${thread.document || 'Workspace'} · earlier conversation`,
      conversation_id: thread.id,
    }))
    : []
  const rows = [...conversationRows, ...(state.work || [])].filter(row => !needle ||
    `${row.title} ${row.detail} ${row.path || ''}`.toLowerCase().includes(needle))
  if (!rows.length) {
    const empty = element('div', 'universal-search-empty')
    empty.append(
      element('strong', '', 'No matching work'),
      element('p', '', 'Tasks, runs, reviews, warnings, and artifacts will appear here.'),
    )
    fragment.append(empty)
    return fragment
  }
  for (const item of rows) {
    const row = element('div', 'universal-work-result with-actions')
    const action = item.type === 'conversation'
      ? 'context-conversation'
      : state.purpose === 'attach' && item.type === 'artifact' && item.path
        ? 'context-artifact'
      : item.path ? 'choose' : 'destination'
    const args = item.path
      ? [item.workspace_id || '', item.path, item.title || '', item.detail || '']
      : item.type === 'conversation'
        ? [item.conversation_id]
        : [item.destination || 'runs']
    const main = button('universal-work-main', '', action, args)
    main.append(element('strong', '', item.title), element('small', '', item.detail || ''))
    row.append(main)
    if (item.type === 'artifact' && item.path) {
      row.append(button(
        'universal-result-pin',
        'Pin',
        'pin',
        [item.workspace_id || '', item.path, item.title, 'Run artifact'],
      ))
    }
    fragment.append(row)
  }
  return fragment
}

function renderSearch(state) {
  const backdrop = element('div', 'universal-search-backdrop')
  backdrop.addEventListener('click', () => emit('close-search'))
  const panel = element('section', 'universal-search-panel')
  panel.setAttribute('role', 'dialog')
  panel.setAttribute('aria-modal', 'true')
  panel.setAttribute('aria-label', purposeTitle(state.purpose))
  panel.dataset.testid = 'universal-search'
  panel.addEventListener('click', event => event.stopPropagation())

  const header = element('header', 'universal-search-header')
  header.append(
    element('h2', '', purposeTitle(state.purpose)),
    utilityButton('close', 'Close Find and Add', 'close-search'),
  )
  panel.append(header)

  const focusedPicker = ['document', 'workflow'].includes(state.purpose)
  if (!focusedPicker) {
    const modes = element('div', 'universal-search-modes')
    for (const mode of ['files', 'semantic', 'structure', 'code', 'issues', 'work']) {
      modes.append(button(
        `universal-search-mode${state.mode === mode ? ' active' : ''}`,
        modeLabel(mode),
        'mode',
        [mode],
        { pressed: state.mode === mode },
      ))
    }
    panel.append(modes)
  }

  const queryRow = element('div', 'universal-search-query-row')
  const input = element('input', 'universal-search-input')
  input.type = 'search'
  input.value = state.query || ''
  input.dataset.testid = 'universal-search-input'
  input.setAttribute('aria-label', 'Search workspace')
  input.placeholder = state.mode === 'work'
    ? 'Filter tasks, runs, warnings, and artifacts…'
    : state.mode === 'semantic'
      ? 'Describe the idea or subject you need…'
      : state.mode === 'structure'
        ? 'Find a heading, table, formula, slide, or declaration…'
        : state.mode === 'issues'
          ? 'Find warnings, open questions, and review items…'
    : state.mode === 'code'
      ? 'Find a symbol, declaration, or code pattern…'
      : 'Search names and contents…'
  input.addEventListener('input', () => emit('query', input.value))
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && state.mode !== 'work' && input.value.trim()) emit('search')
    if (event.key === 'Escape') emit('close-search')
  })
  queryRow.append(input)
  if (state.mode !== 'work') {
    const search = utilityButton('search', 'Search', 'search')
    search.disabled = !String(state.query || '').trim()
    search.dataset.testid = 'pages-search-state-action'
    queryRow.append(search)
  }
  panel.append(queryRow)

  if (state.purpose === 'attach') {
    const urlRow = element('div', 'universal-context-url')
    const urlInput = element('input')
    urlInput.type = 'url'
    urlInput.placeholder = 'https://…'
    urlInput.setAttribute('aria-label', 'Add an explicit web URL')
    const addUrl = element('button', 'secondary-button', 'Add URL')
    addUrl.type = 'button'
    addUrl.addEventListener('click', event => {
      event.preventDefault()
      emit('context-url', urlInput.value)
    })
    urlRow.append(urlInput, addUrl)
    panel.append(urlRow)

    const media = element('div', 'universal-media-intake')
    const copy = element('div')
    copy.append(
      element('strong', '', 'Add a screenshot, recording, or file'),
      element('small', '', 'Paste an image, drop local media, or choose a file. MoonDesk keeps the captured source with this book.'),
    )
    media.append(copy, button(
      'secondary-button', 'Choose media…', 'import-files', [],
      { label: 'Choose image, audio, video, or document files' },
    ))
    panel.append(media)
  }

  const results = element('div', 'universal-search-results')
  results.setAttribute('aria-live', 'polite')
  results.append(state.mode === 'work' ? renderWorkResults(state) : renderFileResults(state))
  panel.append(results)

  const drop = panel
  drop.addEventListener('dragover', event => {
    event.preventDefault()
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy'
  })
  drop.addEventListener('drop', event => {
    event.preventDefault()
    const path = event.dataTransfer?.getData('application/x-moondesk-workspace-path')
      || event.dataTransfer?.getData('text/plain') || ''
    if (path) emit('open-path', path)
  })
  const footer = element('div', 'universal-search-footer')
  footer.append(button(
    'secondary-button universal-open-path', 'Open path', 'open-path', [state.query || ''],
    { disabled: !String(state.query || '').trim(), title: 'Or paste a workspace-relative path above and choose Open path.' },
  ))
  const actions = element('div', 'universal-search-secondary-actions')
  actions.append(
    ...(state.purpose === 'attach'
      ? []
      : [button('secondary-button', 'Import copies…', 'import-files')]),
    button('secondary-button', 'Import folder…', 'import-folder'),
    button('secondary-button', 'Organize files in Desk…', 'desk-intake'),
    ...(!focusedPicker ? [button('secondary-button', 'Synthesis board', 'open-synthesis')] : []),
  )
  const more = element('details', 'universal-search-more')
  const moreToggle = element('summary', 'moon-icon-button')
  moreToggle.setAttribute('aria-label', 'More file actions')
  moreToggle.title = 'More file actions'
  moreToggle.innerHTML = iconMarkup('more')
  more.append(moreToggle, actions)
  footer.append(more)
  panel.append(footer)
  backdrop.append(panel)
  return backdrop
}

function renderSynthesis(state) {
  const backdrop = element('div', 'synthesis-backdrop')
  const board = element('aside', 'synthesis-board')
  board.setAttribute('role', 'dialog')
  board.setAttribute('aria-modal', 'true')
  board.setAttribute('aria-label', 'Synthesis board')
  board.dataset.testid = 'synthesis-board'
  const header = element('header', 'synthesis-header')
  header.append(
    heading('Pinned sources', 'Synthesis board'),
    button('icon-button', '×', 'close-synthesis', [], { label: 'Close synthesis board' }),
  )
  const content = element('div', 'synthesis-content')
  const label = element('label')
  label.append(element('span', '', 'Deliverable title'))
  const title = element('input')
  title.value = state.synthesis_title || ''
  title.addEventListener('input', () => emit('synthesis-title', title.value))
  label.append(title)
  content.append(label)
  if (!state.synthesis?.length) {
    const empty = element('div', 'synthesis-empty')
    empty.append(
      element('strong', '', 'Pin useful material from anywhere'),
      element('p', '', 'Files, evidence, and run artifacts keep their source paths.'),
      button('primary-button', 'Find sources', 'synthesis-search'),
    )
    content.append(empty)
  } else {
    const list = element('div', 'synthesis-list')
    for (const item of state.synthesis) {
      const row = element('div', 'synthesis-item')
      const copy = element('div')
      copy.append(
        element('strong', '', item.title),
        element('small', '', `${item.kind} · ${item.path}`),
      )
      row.append(
        copy,
        button(
          'icon-button', '×', 'remove-pin', [item.workspace_id, item.path],
          { label: `Remove ${item.title}` },
        ),
      )
      list.append(row)
    }
    content.append(list)
  }
  content.append(
    button('secondary-button', 'Add another source', 'synthesis-search'),
    element('p', 'status-line', state.synthesis_status || ''),
  )
  const actions = element('div', 'synthesis-actions')
  const disabled = !state.synthesis?.length
  actions.append(button('secondary-button', 'Clear', 'clear-synthesis', [], { disabled }))
  const outcomes = element('div')
  outcomes.append(
    button('secondary-button', 'Create brief', 'start-synthesis', ['brief'], { disabled }),
    button('secondary-button', 'Create report', 'start-synthesis', ['report'], { disabled }),
    button(
      'primary-button', 'Turn into…', 'start-synthesis',
      ['presentation or spreadsheet, whichever best fits the evidence'], { disabled },
    ),
  )
  actions.append(outcomes)
  board.append(header, content, actions)
  backdrop.append(board)
  return backdrop
}

function sourceEntries(state = serverState) {
  const sources = []
  const seen = new Set()
  const add = source => {
    const key = `${source.type}:${source.value}:${source.location ? JSON.stringify(source.location) : ''}`
    if (!source.value || seen.has(key)) return
    seen.add(key)
    sources.push({ ...source, key })
  }
  for (const source of typedSourceEntries(state.chat)) add(source)
  for (const [messageIndex, entry] of (state.chat || []).entries()) {
    if (entry.role === 'user') continue
    const content = String(entry.content || '')
    if (entry.role === 'source_ref' || entry.role === 'artifact_ref') continue
    for (const match of content.matchAll(/https?:\/\/[^\s<>"')\]]+/g)) {
      add({ type: 'web', label: (() => {
        try { return new URL(match[0]).hostname }
        catch { return 'Web source' }
      })(), value: match[0], message_index: messageIndex })
    }
    for (const match of content.matchAll(/(?:^|[\s(`])@?((?:wiki|raw|inbox|reviews|documents|book\/site)\/[\w./ -]+)/g)) {
      add({ type: 'workspace', label: match[1].split('/').pop(), value: match[1].trim(), message_index: messageIndex })
    }
  }
  for (const item of featureState.synthesis) {
    add({
      type: item.path ? 'workspace' : 'conversation',
      label: item.title,
      value: item.path || boundedText(item.text, 180),
      message_index: -1,
    })
  }
  return sources
}

function reviewMarkers(state = serverState) {
  const reviewed = new Set(readStored(storageKeys.reviewed, []))
  const markers = []
  for (const [index, warning] of (state.office?.warnings || []).entries()) {
    markers.push({
      id: `warning:${state.selected_document}:${index}:${warning}`,
      type: 'warning',
      title: warning,
      detail: 'Document warning',
      anchor: '',
    })
  }
  const saved = state.office?.saved_items || []
  const draft = state.office?.draft_items || []
  for (let index = 0; index < Math.min(saved.length, draft.length); index += 1) {
    if (JSON.stringify(saved[index]) === JSON.stringify(draft[index])) continue
    const item = draft[index]
    markers.push({
      id: `change:${state.selected_document}:${index}`,
      type: 'change',
      title: `${item.section || 'Document'} · ${item.reference || `Item ${index + 1}`}`,
      detail: officeReviewChanges({ before: saved[index], after: item, kind: state.office.kind }).join(', '),
      anchor: String(index),
    })
  }
  for (const source of sourceEntries(state)) {
    markers.push({
      id: `source:${source.key}`,
      type: 'source',
      title: source.label,
      detail: source.type === 'web' ? 'Web evidence' : 'Workspace evidence',
      anchor: source.message_index >= 0 ? `message:${source.message_index}` : '',
    })
  }
  for (const item of (state.work || []).filter(item =>
    item.type === 'review' && (!item.path || item.path === state.selected_document))) {
    markers.push({
      id: `review:${item.path}:${item.title}`,
      type: 'review',
      title: item.title.replace(/^Review · /, ''),
      detail: item.detail || item.status,
      anchor: '',
    })
  }
  return markers.map(marker => ({ ...marker, reviewed: reviewed.has(marker.id) }))
}

function jumpToMarker(anchor) {
  let target = null
  if (String(anchor).startsWith('message:')) {
    const index = Number(String(anchor).slice('message:'.length))
    target = document.querySelectorAll('.wiki-chat-message')[index]
  } else if (anchor !== '') {
    target = document.querySelector(`[data-document-anchor="${CSS.escape(String(anchor))}"]`)
  }
  target?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  if (target instanceof HTMLElement) {
    target.classList.add('document-anchor-flash')
    setTimeout(() => target.classList.remove('document-anchor-flash'), 1400)
  }
}

function snapshotFingerprint(snapshot) {
  return JSON.stringify({ baseline: snapshot.baseline, items: snapshot.items })
}

function persistOfficeHistory() {
  const office = serverState.office
  if (!office?.open || !office.path) return
  const persistenceFingerprint = JSON.stringify({
    path: office.path,
    baseline: office.baseline,
    saved: office.saved_items,
    draft: office.draft_items,
  })
  if (persistenceFingerprint === lastHistoryPersistenceFingerprint) return
  const all = readStored(storageKeys.history, {})
  const key = documentKey({
    workspace_id: serverState.workspace_id,
    selected_document: office.path,
  })
  const versions = Array.isArray(all[key]) ? all[key] : []
  const candidates = [
    {
      id: `saved:${office.baseline}`,
      kind: 'saved',
      label: 'Saved version',
      created_at: Date.now(),
      baseline: office.baseline || '',
      items: office.saved_items || [],
    },
  ]
  if (JSON.stringify(office.saved_items || []) !== JSON.stringify(office.draft_items || [])) {
    candidates.unshift({
      id: `draft:${office.baseline}:${boundedText(JSON.stringify(office.draft_items || []), 96)}`,
      kind: 'proposed',
      label: 'Current proposal',
      created_at: Date.now(),
      baseline: office.baseline || '',
      items: office.draft_items || [],
    })
  }
  for (const candidate of candidates) {
    const fingerprint = snapshotFingerprint(candidate)
    if (versions.some(version => snapshotFingerprint(version) === fingerprint)) continue
    versions.unshift(candidate)
  }
  all[key] = versions.slice(0, 30)
  writeStored(storageKeys.history, all)
  lastHistoryPersistenceFingerprint = persistenceFingerprint
}

function currentHistory() {
  const all = readStored(storageKeys.history, {})
  return Array.isArray(all[documentKey()]) ? all[documentKey()] : []
}

function changeCategory(before = {}, after = {}) {
  if (before.formula !== after.formula) return 'formula'
  if (before.text !== after.text) return 'content'
  if (before.bold !== after.bold || before.italic !== after.italic || before.underline !== after.underline) {
    return 'formatting'
  }
  return 'layout'
}

function historyChanges(left, right, filter = 'all') {
  if (!left || !right) return []
  const rows = []
  const length = Math.max(left.items?.length || 0, right.items?.length || 0)
  for (let index = 0; index < length; index += 1) {
    const before = left.items?.[index] || {}
    const after = right.items?.[index] || {}
    if (JSON.stringify(before) === JSON.stringify(after)) continue
    const category = changeCategory(before, after)
    if (filter !== 'all' && filter !== category) continue
    rows.push({ index, before, after, category })
  }
  return rows
}

function renderReviewTab(state) {
  const content = element('div', 'document-tool-content')
  loadDocumentReviewThreads()
  const markers = reviewMarkers(state)
  const open = markers.filter(marker => !marker.reviewed)
  const intro = element('div', 'document-tool-intro with-action')
  const introCopy = element('div')
  if (featureState.review_counts.open || open.length) introCopy.append(
    element('p', '', featureState.review_counts.open
      ? [uiText(`${featureState.review_counts.open} open discussions`), featureState.review_counts.required && uiText(`${featureState.review_counts.required} assigned`), featureState.review_counts.pinned && uiText(`${featureState.review_counts.pinned} pinned`), featureState.review_counts.unread && uiText(`${featureState.review_counts.unread} unread`)].filter(Boolean).join(' · ')
      : `${open.length} open items across this document.`),
  )
  const introActions = element('div', 'review-room-header-actions')
  if (featureState.review_counts.unread) {
    introActions.append(utilityButton('check', 'Mark read', 'review-mark-read'))
  }
  introActions.append(utilityButton('download', 'Prepare review package', 'review-package'))
  introActions.append(utilityButton('refresh', 'Refresh discussions', 'review-refresh'))
  intro.append(introCopy, introActions)
  content.append(intro)
  const room = reviewRoomProjection(
    featureState.review_threads,
    featureState.review_participants,
  )
  if (room.participants.length) {
    const participants = element('div', 'review-room-participants')
    participants.append(element('span', 'review-room-label', 'In this room'))
    for (const participant of room.participants) {
      participants.append(element('span', 'review-room-participant', participant))
    }
    content.append(participants)
  }
  if (state.selected_document) {
    const form = element('form', 'document-review-thread-form')
    const anchor = featureState.active_anchor
    const anchorLabel = anchor
      ? `${anchor.section || 'Selection'}${anchor.reference ? ` · ${anchor.reference}` : ''}`
      : 'Whole document'
    introCopy.append(element('small', '', `Comment on ${anchorLabel}`))
    const detail = element('textarea')
    const draftKey = `${documentKey()}:new`
    const draft = featureState.review_drafts.get(draftKey) || {}
    detail.value = draft.detail || ''
    detail.setAttribute('aria-label', 'Discussion')
    detail.required = true
    detail.placeholder = 'Add a question, decision, or requested change'
    const assignee = element('input')
    assignee.value = draft.assigned_to || ''
    assignee.setAttribute('aria-label', 'Assign discussion')
    const preserveDraft = () => featureState.review_drafts.set(draftKey, { detail: detail.value, assigned_to: assignee.value })
    detail.addEventListener('input', preserveDraft)
    assignee.addEventListener('input', preserveDraft)
    assignee.placeholder = 'Assign to a person or agent (optional)'
    const submit = element('button', 'primary-button', 'Start discussion')
    submit.type = 'submit'
    const actions = element('div', 'document-review-compose-actions')
    actions.append(assignee, submit)
    form.append(detail, actions)
    form.addEventListener('submit', event => {
      event.preventDefault()
      if (!detail.value.trim()) return
      saveDocumentReviewThread({
        action: 'create',
        detail: detail.value.trim(),
        assigned_to: assignee.value.trim(),
        anchor: anchor?.index || '',
        anchor_kind: anchor?.kind || 'document',
        anchor_label: anchorLabel,
      })
    })
    content.append(form)
  }
  if (markers.length) {
    const list = element('div', 'document-review-list')
    for (const marker of markers) {
      const row = element('article', `document-review-row ${marker.type}${marker.reviewed ? ' reviewed' : ''}`)
      const main = button('document-review-main', '', 'jump-marker', [marker.anchor])
      main.append(
        element('span', `document-review-dot ${marker.type}`, ''),
        element('strong', '', marker.title),
        element('small', '', marker.detail),
      )
      row.append(main)
      if (!marker.reviewed) {
        row.append(button('document-review-done', 'Mark reviewed', 'mark-reviewed', [marker.id]))
      } else {
        row.append(element('span', 'document-review-state', 'Reviewed'))
      }
      list.append(row)
    }
    content.append(list)
  }
  const filters = element('div', 'review-room-thread-actions')
  for (const [id, label] of [['all', 'All'], ['open', 'Open discussions'], ['resolved', 'Resolved'], ['assigned', 'Assigned']]) {
    filters.append(button('secondary-button', label, 'review-filter', [id], { pressed: featureState.review_filter === id }))
  }
  if (room.threads.length) content.append(filters)
  const threadRecords = room.threads.filter(thread =>
    featureState.review_filter === 'all' ||
    (featureState.review_filter === 'assigned' ? Boolean(thread.assigned_to) && thread.status !== 'resolved' :
      featureState.review_filter === 'open' ? thread.status !== 'resolved' : thread.status === 'resolved'))
  if (threadRecords.length) {
    const discussions = element('div', 'document-review-thread-list')
    for (const thread of threadRecords) {
      const row = element('article', `document-review-thread ${thread.status}${thread.pinned ? ' pinned' : ''}${thread.anchor_status === 'stale' ? ' stale' : ''}`)
      const threadHeading = element('div', 'review-room-thread-heading')
      threadHeading.append(
        element('strong', '', thread.anchor_label || 'Document'),
        element('span', 'review-room-thread-state', thread.pinned ? 'Pinned decision' : thread.status),
      )
      row.append(
        threadHeading,
        element('p', '', thread.detail),
        element('small', '', `${thread.assigned_to ? `Assigned to ${thread.assigned_to} · ` : ''}${thread.anchor_status === 'stale' ? 'Anchor needs revalidation' : thread.status}`),
      )
      const replies = featureState.review_threads.filter(item => item.kind === 'reply' && item.thread_id === thread.id)
      for (const reply of replies) {
        row.append(element('p', 'document-review-reply', `${reply.author || 'Reply'}: ${reply.detail}`))
      }
      const replyForm = element('form', 'document-review-reply-form')
      const reply = element('input')
      reply.placeholder = 'Reply…'
      reply.setAttribute('aria-label', `Reply to ${thread.anchor_label || 'discussion'}`)
      const replyKey = `${documentKey()}:${thread.id}`
      reply.value = featureState.review_drafts.get(replyKey)?.detail || ''
      reply.addEventListener('input', () => featureState.review_drafts.set(replyKey, { detail: reply.value }))
      const send = element('button', 'secondary-button', 'Reply')
      send.type = 'submit'
      replyForm.append(reply, send)
      replyForm.addEventListener('submit', event => {
        event.preventDefault()
        if (!reply.value.trim()) return
        saveDocumentReviewThread({ action: 'reply', thread_id: thread.id, detail: reply.value.trim() })
      })
      row.append(replyForm)
      const actions = element('div', 'review-room-thread-actions')
      actions.append(
        button('secondary-button', thread.pinned ? 'Unpin' : 'Pin decision', 'review-thread-pin', [thread.id, thread.pinned ? 'unpin' : 'pin']),
        button('secondary-button', 'Ask agent', 'review-thread-ask', [thread.id]),
      )
      if (thread.status !== 'resolved') {
        actions.append(button('secondary-button', 'Resolve', 'review-thread-resolve', [thread.id]))
      } else {
        actions.append(button('secondary-button', 'Reopen', 'review-thread-reopen', [thread.id]))
      }
      const assignment = element('form', 'document-review-reply-form')
      const assignee = element('input')
      assignee.value = thread.assigned_to || ''
      assignee.placeholder = 'Person or agent'
      assignee.setAttribute('aria-label', 'Change discussion assignee')
      const assign = element('button', 'secondary-button', 'Assign')
      assign.type = 'submit'
      assignment.append(assignee, assign)
      assignment.addEventListener('submit', event => {
        event.preventDefault()
        saveDocumentReviewThread({ action: 'assign', thread_id: thread.id, assigned_to: assignee.value.trim() })
      })
      row.append(assignment)
      row.append(actions)
      discussions.append(row)
    }
    content.append(discussions)
  } else if (!markers.length && !featureState.review_thread_status) {
    content.append(element('p', 'document-tool-empty', room.threads.length ? 'No discussions match this filter.' : 'No discussions yet.'))
  }
  content.append(element('p', 'status-line', featureState.review_thread_status))
  return content
}

function openCurrentWork(row) {
  if (!row) return
  featureState.toolbox_open = false
  if (row.kind === 'thread') return emit('restore-thread', row.item.id)
  if (row.kind === 'code') forward('resume-code-task', row.item.id)
  if (row.kind === 'file') forward('open-work-file', row.item)
  if (row.kind === 'result') {
    if (!row.pending && row.item.versions?.length === 1 && row.item.artifacts.length === 1) return openVersions({path:row.item.versions[0].path,run:row.item.run_id})
    const files = row.item.artifacts.filter(file => !file.path.endsWith('/result.json'))
    if (!row.pending && files.length === 1) return openTaskResult(files[0].path, row.item)
    featureState.result_run = row.item
    featureState.toolbox_open = true
    featureState.toolbox_tab = 'results'
  }
  if (row.kind === 'all') forward('open-toolbox', 'threads')
  render()
}

let visitScope = ''
let visits = []
function rememberVisit(state) {
  if (!state.workspace_id) return
  const scope = 'moondesk.visits.v1:' + JSON.stringify([state.library_scope, state.workspace_id, state.workspace_path])
  if (visitScope !== scope) {
    visitScope = scope
    const stored = readStored(scope, [])
    visits = Array.isArray(stored) ? stored.filter(v => v?.key) : []
  }
  const next = workVisit(state, visits)
  if (next !== visits) writeStored(scope, visits = next)
}

function currentWorkRows() {
  return currentWork({...serverState, visits}, currentThreads(),scheduledReceipts(),scheduledWork?.scope === scheduleScope() ? scheduledWork.schedules : [])
}

function renderThreadsTab() {
  const content = element('div', 'document-tool-content')
  const header = element('div', 'document-tool-intro with-action')
  header.append(button('secondary-button', 'New task', 'new-thread'))
  content.append(header)
  const threads = currentThreads()
  const work = element('section', 'current-work')
  const rows = currentWorkRows()
  renderCurrentWork(work, rows, openCurrentWork)
  content.append(work)
  if (!rows.length && !threads.length) {
    content.append(element('div', 'document-tool-empty', 'Your first conversation will be saved with this workspace.'))
    return content
  }
  if (!threads.length) return content
  const management = element('details', 'thread-management')
  management.append(element('summary', '', 'Manage conversations'))
  const list = element('div', 'document-thread-list')
  for (const thread of threads) {
    const row = element('article', `document-thread-row${thread.archived ? ' archived' : ''}`)
    const title = element('input', 'document-thread-title')
    title.value = thread.title || 'Document conversation'
    title.setAttribute('aria-label', 'Conversation title')
    title.addEventListener('change', () => emit('rename-thread', thread.id, title.value))
    const meta = userContent(element('small', '', `${thread.draft ? `${uiText('Draft')} · ` : ''}${thread.position?.document || thread.document || uiText('Book')} · ${new Date(thread.position?.updated_at || thread.updated_at).toLocaleString(uiLocale())}`))
    const actions = element('div', 'document-thread-actions')
    actions.append(
      button('primary-button', 'Resume', 'restore-thread', [thread.id]),
      button(
        'secondary-button', thread.archived ? 'Restore' : 'Archive', 'archive-thread',
        [thread.id, thread.archived ? 'restore' : 'archive'],
      ),
    )
    row.append(title, meta, actions)
    list.append(row)
  }
  management.append(list)
  content.append(management, element('p', 'status-line', featureState.thread_status))
  return content
}

function renderSourcesTab(state) {
  const content = element('div', 'document-tool-content')
  loadSourceSubscriptions()
  content.append(element('div', 'document-tool-intro with-action'))
  const sourceIntro = element('div')
  sourceIntro.append(element('h3', '', 'Keep sources current'))
  content.firstChild.append(
    sourceIntro,
    utilityButton('plus', 'Keep a source current', 'source-subscription-new'),
  )
  if (featureState.source_subscription_draft) {
    const form = element('form', 'source-subscription-form')
    const kind = element('select')
    for (const [value, label] of [
      ['website', 'Website'], ['feed', 'Feed'], ['folder', 'Workspace folder'], ['repository', 'Repository'],
    ]) {
      const option = element('option', '', label)
      option.value = value
      kind.append(option)
    }
    const title = element('input')
    title.required = true
    title.maxLength = 160
    title.placeholder = 'Name this source'
    const source = element('input')
    source.required = true
    source.maxLength = 4096
    source.placeholder = 'URL, feed, repository, or workspace folder'
    const cadence = element('select')
    for (const value of ['daily', 'weekly', 'monthly']) {
      const option = element('option', '', value[0].toUpperCase() + value.slice(1))
      option.value = value
      cadence.append(option)
    }
    cadence.value = 'weekly'
    const changeRule = element('textarea')
    changeRule.maxLength = 2000
    changeRule.placeholder = 'What change is important enough to report?'
    const actions = element('div', 'source-subscription-actions')
    const submit = element('button', 'primary-button', 'Save and set up')
    submit.type = 'submit'
    actions.append(
      button('secondary-button', 'Cancel', 'source-subscription-cancel'),
      submit,
    )
    form.append(
      element('label', '', 'Source type'), kind,
      element('label', '', 'Name'), title,
      element('label', '', 'Source'), source,
      element('label', '', 'Check'), cadence,
      element('label', '', 'Meaningful change'), changeRule,
      actions,
    )
    form.addEventListener('submit', event => {
      event.preventDefault()
      saveSourceSubscription({
        action: 'create',
        source_kind: kind.value,
        source: source.value.trim(),
        title: title.value.trim(),
        cadence: cadence.value,
        change_rule: changeRule.value.trim(),
      })
    })
    content.append(form)
  }
  const counts = sourceSubscriptionCounts(featureState.source_subscriptions)
  if (featureState.source_subscriptions.length) {
    const summary = element('div', 'source-subscription-summary')
    summary.append(
      element('span', '', `${counts.active} active`),
      element('span', '', `${counts.needs_setup} need setup`),
    )
    const subscriptions = element('div', 'source-subscription-list')
    for (const item of featureState.source_subscriptions) {
      const row = element('article', `source-subscription-row ${item.status || 'needs_setup'}`)
      const heading = element('div', 'source-subscription-heading')
      heading.append(
        item.title ? userContent(element('strong', '', item.title)) : element('strong', '', 'Saved source'),
        element('span', 'source-subscription-state', item.status === 'active' ? 'Active' : 'Needs setup'),
      )
      const actions = element('div', 'source-subscription-actions')
      actions.append(button('secondary-button', 'Check now', 'source-subscription-run', [item.id]))
      if (item.status !== 'active') {
        actions.append(button('primary-button', 'Retry setup', 'source-subscription-retry', [item.id]))
      }
      row.append(
        heading,
        element('small', '', `${uiText(({ website: 'Website', feed: 'Feed', folder: 'Workspace folder', repository: 'Repository' })[item.source_kind] || 'Source')} · ${uiText(({ daily: 'Daily', weekly: 'Weekly', monthly: 'Monthly' })[item.cadence] || 'Weekly')}`),
        userContent(element('p', '', item.source || '')),
        item.change_rule ? userContent(element('p', 'source-subscription-rule', item.change_rule)) : element('p', 'source-subscription-rule', 'Report only a material change that affects this book.'),
        actions,
      )
      subscriptions.append(row)
    }
    content.append(summary, subscriptions)
  }
  if (featureState.source_subscription_status) {
    content.append(element('p', 'status-line', featureState.source_subscription_status))
  }
  const evidenceIntro = element('div', 'document-tool-intro source-evidence-intro')
  evidenceIntro.append(element('h3', '', 'Evidence'))
  content.append(evidenceIntro)
  const sources = sourceEntries(state)
  if (!sources.length) {
    content.append(element('p', 'document-tool-empty', 'No cited sources yet.'))
    return content
  }
  const list = element('div', 'evidence-list')
  for (const source of sources) {
    const row = element('article', 'evidence-row')
    const copy = element('div')
    copy.append(userContent(element('strong', '', source.label)), userContent(element('small', '', source.value)))
    row.append(copy)
    if (source.type === 'web') {
      const link = element('a', 'secondary-button', 'Open source')
      link.href = source.value
      link.target = '_blank'
      link.rel = 'noreferrer'
      row.append(link)
    } else if (source.type === 'workspace' || source.type === 'artifact') {
      row.append(button(
        'secondary-button',
        source.location ? 'Open exact location' : 'Open',
        source.location ? 'open-source-location' : 'open-path',
        [source.location ? JSON.stringify(source.location) : source.value],
      ))
    }
    list.append(row)
  }
  content.append(list)
  return content
}

function renderHistoryTab() {
  const content = element('div', 'document-tool-content')
  const versions = currentHistory()
  if (versions.length < 2) {
    content.append(element('div', 'document-tool-empty', 'A second version will appear after the document changes or is saved.'))
    return content
  }
  const controls = element('div', 'history-controls')
  const select = (side, current) => {
    const label = element('label')
    label.append(element('span', '', side === 'left' ? 'Earlier' : 'Later'))
    const input = element('select')
    for (const version of versions) {
      const option = element('option', '', `${version.label} · ${new Date(version.created_at).toLocaleTimeString()}`)
      option.value = version.id
      input.append(option)
    }
    input.value = current || (side === 'left' ? versions.at(-1).id : versions[0].id)
    input.addEventListener('change', () => emit('history-select', input.value, side))
    label.append(input)
    return label
  }
  const leftId = featureState.compare_left || versions.at(-1).id
  const rightId = featureState.compare_right || versions[0].id
  controls.append(select('left', leftId), select('right', rightId))
  content.append(controls)
  const filters = element('div', 'history-filters')
  for (const filter of ['all', 'content', 'formatting', 'formula', 'layout']) {
    filters.append(button(
      `history-filter${featureState.compare_filter === filter ? ' active' : ''}`,
      filter[0].toUpperCase() + filter.slice(1), 'history-filter', [filter],
      { pressed: featureState.compare_filter === filter },
    ))
  }
  content.append(filters)
  const changes = historyChanges(
    versions.find(version => version.id === leftId),
    versions.find(version => version.id === rightId),
    featureState.compare_filter,
  )
  if (!changes.length) {
    content.append(element('div', 'document-tool-empty', 'No changes match this comparison.'))
  } else {
    const list = element('div', 'history-change-list')
    for (const change of changes) {
      const row = element('article', 'history-change-row')
      row.append(
        element('span', 'history-change-kind', change.category),
        element('strong', '', change.after.reference || change.before.reference || `Item ${change.index + 1}`),
        element('del', '', boundedText(change.before.text || change.before.formula || 'Empty', 180)),
        element('ins', '', boundedText(change.after.text || change.after.formula || 'Empty', 180)),
      )
      list.append(row)
    }
    content.append(list)
  }
  return content
}

function renderPacksTab() {
  const content = element('div', 'document-tool-content')
  const enabled = enabledPackIds()
  const list = element('div', 'check-pack-list')
  for (const pack of checkPacks) {
    const card = element('article', `check-pack-card${enabled.has(pack.id) ? ' enabled' : ''}`)
    const details = element('details', 'check-pack-details')
    const title = element('summary')
    title.append(element('strong', '', pack.title))
    details.append(title, element('p', '', pack.description))
    const facts = element('dl')
    facts.append(
      element('dt', '', 'Reads'), element('dd', '', pack.reads),
      element('dt', '', 'Warns'), element('dd', '', pack.warns),
    )
    details.append(facts)
    const actions = element('div', 'check-pack-actions')
    const toggle = utilityButton(enabled.has(pack.id) ? 'plug' : 'unplug', enabled.has(pack.id) ? 'Disable' : 'Enable', 'toggle-pack', [pack.id])
    toggle.setAttribute('aria-pressed', String(enabled.has(pack.id)))
    const run = utilityButton('play', 'Run now', 'run-pack', [pack.id])
    run.disabled = !serverState.selected_document
    actions.append(toggle, run)
    card.append(details, actions)
    list.append(card)
  }
  content.append(list)
  return content
}

function renderInboxTab(state) {
  const content = element('div', 'document-tool-content')
  const path = state.workspace_path && state.workspace_path !== 'not connected'
    ? `${state.workspace_path.replace(/\/$/, '')}/inbox`
    : 'Select a MoonBook to see its Inbox'
  const pathBox = element('div', 'inbox-path')
  pathBox.append(element(state.workspace_id ? 'code' : 'p', '', path))
  const actions = element('div', 'inbox-actions')
  actions.append(
    utilityButton('folder', 'Open Inbox in Finder', 'reveal-inbox'),
    button('secondary-button', 'Import files…', 'import-files', [], { disabled: !state.workspace_id }),
    button('secondary-button', 'Import a folder…', 'import-folder', [], { disabled: !state.workspace_id }),
  )
  actions.firstChild.disabled = !state.workspace_id
  const note = element('details', 'inbox-behavior')
  note.append(
    element('summary', '', 'What happens after you add work'),
    element('p', '', 'MoonDesk indexes it with the book, makes it available to Find & Add, and keeps checks in the background. Only actionable warnings interrupt you.'),
  )
  content.append(pathBox, actions, note)
  return content
}

function renderPreferencesTab() {
  loadAgentPreferences()
  const content = element('div', 'document-tool-content')
  const intro = element('div', 'document-tool-intro secondary-tools')
  intro.append(utilityButton('refresh', 'Refresh', 'preferences-reload'))
  const form = element('form', 'agent-preference-form')
  const draft = featureState.preference_draft
  const kind = element('select')
  for (const [value, label] of [['preference', 'Preference'], ['glossary', 'Glossary'], ['name', 'Name & spelling'], ['convention', 'Document convention']]) {
    const option = element('option', '', label)
    option.value = value
    kind.append(option)
  }
  kind.setAttribute('aria-label', 'Preference type')
  kind.value = draft?.kind || 'preference'
  const label = element('input')
  label.required = true
  label.value = draft?.label || ''
  const detail = element('textarea')
  detail.placeholder = 'What MoonDesk should use or remember'
  detail.required = true
  detail.value = draft?.detail || ''
  const scope = element('select')
  scope.setAttribute('aria-label', 'Apply to')
  for (const [value, copy] of [['workspace', 'This workspace'], ['global', 'All workspaces']]) {
    const option = element('option', '', copy)
    option.value = value
    scope.append(option)
  }
  scope.value = draft?.scope || 'workspace'
  scope.disabled = Boolean(draft?.source)
  const save = element('button', 'primary-button', draft?.id ? 'Save changes' : 'Save preference')
  save.type = 'submit'
  const field = (text, input, className = '') => { const wrapper = element('label', className); wrapper.append(element('span', '', text), input); return wrapper }
  const actions = element('div', 'agent-preference-form-actions')
  actions.append(save)
  const cancel = button('secondary-button', 'Cancel', 'preference-cancel')
  cancel.hidden = !draft
  actions.prepend(cancel)
  form.append(field('Preference type', kind), field('Short label or term', label), field('Guidance', detail, 'preference-full-field'), field('Apply to', scope), actions)
  const sync = () => { save.disabled = !label.value.trim() || !detail.value.trim() }
  const workspaceId = serverState.workspace_id
  const capture = () => {
    featureState.preference_draft = { ...draft, kind: kind.value, label: label.value, detail: detail.value, scope: scope.value }
    preferenceDrafts.set(workspaceId, featureState.preference_draft)
    cancel.hidden = false
    sync()
  }
  form.addEventListener('input', capture)
  form.addEventListener('change', capture)
  sync()
  form.addEventListener('submit', event => {
    event.preventDefault()
    if (!label.value.trim() || !detail.value.trim()) return
    saveAgentPreference({
      id: draft?.id || '',
      kind: kind.value,
      label: label.value.trim(),
      detail: detail.value.trim(),
      scope: scope.value,
      enabled: draft?.enabled !== false,
    })
  })
  content.append(intro, form)
  const list = element('div', 'agent-preference-list')
  for (const item of featureState.preferences) {
    const row = element('article', `agent-preference-row${item.enabled === false ? ' disabled' : ''}`)
    const copy = element('div')
    copy.append(
      userContent(element('strong', '', item.label)),
      userContent(element('p', '', item.detail)),
      element('small', '', `${uiText(({ preference: 'Preference', glossary: 'Glossary', name: 'Name & spelling', convention: 'Document convention' })[item.kind] || item.kind)} · ${uiText(item.scope === 'global' ? 'All workspaces' : 'This workspace')}`),
    )
    if (item.source?.version_id) {
      const source = userContent(element('button','secondary-button',item.source.path))
      source.onclick = () => openVersions({path:item.source.path,version:item.source.version_id})
      copy.append(source)
    }
    if (featureState.used_rule_ids?.includes(item.id)) copy.append(element('small','','Included in this request'))
    const actions = element('div', 'agent-preference-actions')
    actions.append(
      utilityButton('edit', 'Edit', 'preference-edit', [item.id]),
      utilityButton(item.enabled === false ? 'play' : 'paused', item.enabled === false ? 'Enable' : 'Disable', 'preference-toggle', [item.id]),
      utilityButton('trash', 'Forget', 'preference-forget', [item.id]),
    )
    row.append(copy, actions)
    list.append(row)
  }
  content.append(list, element('p', 'status-line', featureState.preferences_status))
  return content
}

function renderLearningTab(captured = null) {
  if (captured) loadCapturedLearningProposals(captured)
  else loadLearningProposals()
  const learning = captured || featureState
  const blocked = captured && (captured.load_inflight || captured.save_inflight || captured.save_uncertain)
  const learningButton = (className, text, action, args = []) => button(
    className, text, captured ? `captured-${action}` : action,
    captured ? [captured.binding.binding_key, ...args] : args,
    { disabled: Boolean(captured && (action === 'learning-reload'
      ? captured.load_inflight || captured.save_inflight
      : action === 'learning-cancel' ? captured.save_inflight : blocked)) },
  )
  const content = element('div', 'document-tool-content learning-review')
  const intro = element('div', 'document-tool-intro with-action')
  const reload = learningButton('moon-icon-button', 'Reload', 'learning-reload')
  reload.setAttribute('aria-label', 'Reload'); reload.title = 'Reload'; reload.innerHTML = iconMarkup('refresh')
  intro.className = 'document-tool-intro with-action secondary-tools'
  const help = element('details', 'secondary-help')
  const helpToggle = element('summary', 'moon-icon-button')
  helpToggle.setAttribute('aria-label', 'About learning'); helpToggle.title = 'About learning'; helpToggle.innerHTML = iconMarkup('info')
  help.append(helpToggle, element('p', '', 'Teach this book deliberately. Nothing becomes future guidance until you accept it.'))
  intro.append(help, reload)
  if (!learning.learning_draft) intro.append(learningButton('secondary-button', 'Add learning', 'learning-new'))
  content.append(intro)
  const draft = learning.learning_draft
  if (draft) {
    const form = element('form', 'learning-proposal-form')
    if (captured) {
      const warning = element('p', 'status-line', 'This unsaved draft stays here when you close this panel. A full-page reload, Refresh exact work, starting a follow-up, or leaving this captured work discards unsaved drafts. Save for review to keep it.')
      warning.setAttribute('role', 'note')
      form.append(warning)
    }
    const kind = element('select')
    for (const [value, label] of [
      ['knowledge', 'Knowledge'], ['preference', 'Preference'],
      ['procedure', 'Way of working'], ['capability', 'Capability idea'],
    ]) {
      const option = element('option', '', label)
      option.value = value
      kind.append(option)
    }
    kind.setAttribute('aria-label', 'Learning type')
    kind.value = draft.kind || 'knowledge'
    const detail = element('textarea')
    detail.placeholder = 'What should this book know or do next time?'
    detail.required = true
    detail.value = draft.detail || ''
    if (captured) {
      kind.disabled = Boolean(blocked)
      detail.disabled = Boolean(blocked)
      detail.maxLength = 4000
      kind.addEventListener('change', () => {
        if (capturedLearningIsCurrent(captured) && captured.learning_draft === draft && !captured.save_inflight && !captured.save_uncertain) draft.kind = kind.value
      })
      detail.addEventListener('input', () => {
        if (capturedLearningIsCurrent(captured) && captured.learning_draft === draft && !captured.save_inflight && !captured.save_uncertain) draft.detail = detail.value
      })
    }
    if (draft.source) {
      const source = element('details', 'learning-source')
      source.append(element('summary', '', 'Answer that prompted this'), userContent(element('p', '', draft.source)))
      form.append(source)
    }
    const actions = element('div', 'learning-proposal-actions')
    const submit = element('button', 'primary-button', 'Save for review')
    submit.type = 'submit'
    const sync = () => { submit.disabled = Boolean(blocked) || !detail.value.trim() }
    form.addEventListener('input', () => {
      if (!captured) { draft.detail = detail.value; learningDrafts.set(serverState.workspace_id, draft) }
      sync()
    })
    if (!captured) kind.addEventListener('change', () => { draft.kind = kind.value })
    sync()
    actions.append(learningButton('secondary-button', 'Cancel', 'learning-cancel'), submit)
    const kindField = element('label'); kindField.append(element('span', '', 'Learning type'), kind)
    const detailField = element('label'); detailField.append(element('span', '', 'Guidance'), detail)
    form.append(kindField, detailField, actions)
    form.addEventListener('submit', event => {
      event.preventDefault()
      if (!detail.value.trim()) return
      const record = {
        action: 'propose',
        kind: captured ? draft.kind : kind.value,
        detail: (captured ? draft.detail : detail.value).trim(),
        source: draft.source || '',
      }
      if (captured) saveCapturedLearningProposal(captured, record, draft)
      else saveLearningProposal(record)
    })
    content.append(form)
  }
  const counts = learningProposalCounts(learning.learning_proposals)
  const summary = element('div', 'learning-review-summary')
  summary.append(
    element('span', '', `${counts.proposed} to review`),
    element('span', '', `${counts.accepted} accepted`),
  )
  if (counts.proposed || counts.accepted) content.append(summary)
  const list = element('div', 'learning-proposal-list')
  for (const item of learning.learning_proposals) {
    const bookState = learningBookState(item)
    const row = element('article', `learning-proposal-row ${item.status || 'proposed'}`)
    const heading = element('div', 'learning-proposal-heading')
    heading.append(
      userContent(element('strong', '', item.detail)),
      element('span', 'learning-proposal-state', bookState.label),
    )
    row.append(
      heading,
      element('small', '', ({ procedure: 'Way of working', knowledge: 'Knowledge', preference: 'Preference', capability: 'Capability idea' })[item.kind] || item.kind),
    )
    if (item.source) {
      const source = element('details', 'learning-source')
      source.append(element('summary', '', 'Original answer'), userContent(element('p', '', item.source)))
      row.append(source)
    }
    if (item.status === 'proposed') {
      const actions = element('div', 'learning-proposal-actions')
      actions.append(
        learningButton('secondary-button', 'Dismiss', 'learning-reject', [item.id]),
        learningButton('primary-button', 'Accept learning', 'learning-accept', [item.id]),
      )
      row.append(actions)
    } else if (bookState.action) {
      const actions = element('div', 'learning-proposal-actions')
      actions.append(learningButton('secondary-button', bookState.action, 'learning-persist', [item.id]))
      row.append(element('p', 'status-line', bookState.message), actions)
    } else if (item.book_learning?.status === 'unsupported') {
      row.append(element('p', 'status-line', bookState.message))
    } else if (item.book_learning?.path) {
      row.append(element('small', '', item.book_learning.path))
    }
    list.append(row)
  }
  if (!learning.learning_proposals.length && !draft && !learning.learning_status) {
    list.append(element(
      'p',
      'document-tool-empty',
      'No learning proposals yet.',
    ))
  }
  content.append(list, element('p', 'status-line', learning.learning_status))
  if (learning.learning_proposals.some(item => item.status === 'accepted' && item.book_learning?.status === 'persisted')) {
    const next = element('p', 'status-line', captured
      ? `Optional next step: close Learning Review, then choose Exit inspection. Keep this same Book selected (${captured.binding.workspace_id} · ${captured.binding.book_root}) and open Publish → Experienced Book package to inspect and decide whether to package its saved learning.`
      : 'Optional next step: close Document tools, keep this same Book selected, and open Publish → Experienced Book package to inspect and decide whether to package its saved learning.')
    next.setAttribute('role', 'note')
    content.append(next, element('p', 'status-line', 'Packaging is optional. Nothing is packaged or transferred to Town automatically.'))
  }
  return content
}

function renderCapturedLearning(context) {
  const close = () => emit('captured-learning-close', context.binding.binding_key)
  const backdrop = element('div', 'document-toolbox-backdrop')
  backdrop.addEventListener('click', close)
  const panel = element('aside', 'document-toolbox')
  panel.dataset.testid = 'captured-learning-review'
  panel.setAttribute('role', 'dialog')
  panel.setAttribute('aria-modal', 'true')
  panel.setAttribute('aria-label', 'Captured work Learning Review')
  panel.addEventListener('click', event => event.stopPropagation())
  const header = element('header', 'document-toolbox-header')
  header.append(
    heading('Captured work', 'Learning Review'),
    button('icon-button', '×', 'captured-learning-close', [context.binding.binding_key], { label: 'Close Learning Review' }),
  )
  panel.append(header, element('p', 'status-line', `Learning destination: ${context.binding.workspace_id} · ${context.binding.book_root}`), renderLearningTab(context))
  backdrop.append(panel)
  return backdrop
}

function renderTaskRecipesTab() {
  loadTaskRecipes()
  const content = element('div', 'document-tool-content task-recipes')
  const selected = featureState.task_recipes.find(item =>
    item.recipe_id === featureState.task_recipe_selected)
  if (!selected) {
    const workspace = serverState.workspace_id || ''
    if (!taskDrafts.has(workspace)) taskDrafts.set(workspace, { kind: serverState.workspace_mode === 'Code' ? 'code' : 'document', prompt: '', title: '' })
    const draft = taskDrafts.get(workspace)
    content.append(renderTaskDraft({
      draft, workspace, el: element,
      onContinue: value => {
        persistCurrentThread(); draftTaskId = ''; featureState.toolbox_open = false
        forward('draft-task', value.prompt, value.kind, value.title)
        taskDrafts.delete(workspace); render()
      },
      onPreset: preset => {
        Object.assign(draft, { kind: 'code', prompt: preset.prompt, title: preset.title }); render()
        requestAnimationFrame(() => document.querySelector('.task-start-form textarea')?.focus())
      },
      onKindChange: () => {
        render()
        document.querySelector('.task-start-controls select')?.focus({ preventScroll: true })
      },
    }))
    const list = element('div', 'task-recipe-list task-start-recipes')
    for (const recipe of featureState.task_recipes) {
      const card = button('task-start-preset', recipe.title, 'recipe-select', [recipe.recipe_id])
      card.title = recipe.deliverable || recipe.summary || recipe.title
      list.append(card)
    }
    if (!featureState.task_recipes.length && !featureState.task_recipe_status) {
      list.append(element('p', 'document-tool-empty', 'No task recipes are available.'))
    }
    if (draft.kind !== 'code') content.append(list, element('p', 'status-line', featureState.task_recipe_status))
    return content
  }
  const intro = element('div', 'document-tool-intro with-action')
  const copy = element('div')
  copy.append(element('h3', '', selected.title), element('p', '', selected.summary))
  intro.append(copy, button('secondary-button', 'Back', 'recipe-back'))
  const form = element('form', 'task-recipe-form')
  const draftKey = `${serverState.workspace_id}:${selected.recipe_id}`
  if (!recipeDrafts.has(draftKey)) recipeDrafts.set(draftKey, {})
  const values = recipeDrafts.get(draftKey)
  for (const field of selected.fields || []) {
    const label = element('label', 'task-recipe-field')
    const caption = element('span', '', field.label)
    if (field.required === true) caption.append(element('em', '', 'Required'))
    const input = element('input')
    input.name = field.key
    input.placeholder = field.placeholder || ''
    input.required = field.required === true
    input.value = values[field.key] || ''
    input.addEventListener('input', () => { values[field.key] = input.value })
    label.append(caption, input)
    form.append(label)
  }
  const deliverable = element('div', 'task-recipe-deliverable')
  deliverable.append(element('strong', '', 'You will get'), element('p', '', selected.deliverable))
  const submit = element('button', 'primary-button', 'Start in chat')
  submit.type = 'submit'
  form.append(deliverable, submit)
  form.addEventListener('submit', event => {
    event.preventDefault()
    const inputs = Object.fromEntries(new FormData(form).entries())
    startTaskRecipe(selected.recipe_id, inputs)
  })
  content.append(intro, form, element('p', 'status-line', featureState.task_recipe_status))
  return content
}

function renderLivingArtifactsTab() {
  const content = element('div', 'document-tool-content living-artifacts')
  loadLivingArtifacts()
  const intro = element('div', 'document-tool-intro with-action')
  const copy = element('div')
  copy.append(
    element('h3', '', 'Living artifacts'),
    element('p', '', 'Create a book-scoped checklist, tracker, or evidence table that stays editable beside chat.'),
  )
  intro.append(copy, button('primary-button', 'Create artifact', 'living-artifact-new'))
  content.append(intro)
  if (featureState.living_artifact_draft) {
    const form = element('form', 'living-artifact-form')
    const kind = element('select')
    for (const [value, label] of [
      ['checklist', 'Checklist'], ['tracker', 'Tracker'], ['evidence-table', 'Evidence table'],
    ]) {
      const option = element('option', '', label)
      option.value = value
      kind.append(option)
    }
    const title = element('input')
    title.required = true
    title.maxLength = 160
    title.placeholder = 'Artifact name'
    const purpose = element('textarea')
    purpose.maxLength = 2000
    purpose.placeholder = 'What should this artifact help you maintain?'
    const items = element('textarea')
    items.placeholder = 'Optional starting items, one per line'
    const actions = element('div', 'living-artifact-actions')
    const submit = element('button', 'primary-button', 'Create and open')
    submit.type = 'submit'
    actions.append(
      button('secondary-button', 'Cancel', 'living-artifact-cancel'),
      submit,
    )
    form.append(
      element('label', '', 'Type'), kind,
      element('label', '', 'Name'), title,
      element('label', '', 'Purpose'), purpose,
      element('label', '', 'Starting items'), items,
      actions,
    )
    form.addEventListener('submit', event => {
      event.preventDefault()
      createLivingArtifact({
        kind: kind.value,
        title: title.value.trim(),
        purpose: purpose.value.trim(),
        items: items.value.split(/\r?\n/).map(value => value.trim()).filter(Boolean),
      })
    })
    content.append(form)
  }
  if (!featureState.living_artifacts.length && !featureState.living_artifact_status) {
    content.append(element('div', 'document-tool-empty', 'Create an artifact to keep a small working surface with this MoonBook.'))
  } else if (featureState.living_artifacts.length) {
    const list = element('div', 'living-artifact-list')
    for (const artifact of featureState.living_artifacts) {
      const card = element('article', 'living-artifact-card')
      const heading = element('div', 'living-artifact-heading')
      heading.append(
        artifact.title ? userContent(element('strong', '', artifact.title)) : element('strong', '', 'Living artifact'),
        element('span', 'living-artifact-kind', ({ checklist: 'Checklist', tracker: 'Tracker', 'evidence-table': 'Evidence table' })[artifact.kind] || 'Living artifact'),
      )
      card.append(
        heading,
        artifact.purpose ? userContent(element('p', '', artifact.purpose)) : element('p', '', 'An editable artifact for this book.'),
        element('small', '', `${Array.isArray(artifact.items) ? artifact.items.length : 0} items · revision ${Number(artifact.revision) || 1}`),
        button('secondary-button', 'Open beside chat', 'living-artifact-open', [artifact.path || '']),
        button('secondary-button', 'Reuse as template', 'living-artifact-duplicate', [artifact.id]),
        button('secondary-button', 'Export standalone copy', 'living-artifact-export', [artifact.id]),
      )
      list.append(card)
    }
    content.append(list)
  }
  if (featureState.living_artifact_status) {
    content.append(element('p', 'status-line', featureState.living_artifact_status))
  }
  return content
}

function renderToolbox(state) {
  const starting = featureState.toolbox_tab === 'tasks'
  const items = workPanelItems(featureState.toolbox_tab)
  const title = items.find(([id]) => id === featureState.toolbox_tab)?.[1] || 'Review'
  const backdrop = element('div', starting ? 'document-toolbox-backdrop task-start-backdrop' : 'work-detail-host')
  if (starting) backdrop.addEventListener('click', () => emit('close-toolbox'))
  const panel = element('aside', starting ? 'document-toolbox task-start-panel' : 'document-toolbox work-detail-drawer')
  panel.dataset.testid = 'document-toolbox'
  panel.setAttribute('role', starting ? 'dialog' : 'complementary')
  if (starting) panel.setAttribute('aria-modal', 'true')
  panel.setAttribute('aria-label', title)
  panel.addEventListener('click', event => event.stopPropagation())
  const header = element('header', 'document-toolbox-header')
  const identity = element('div', 'work-panel-title')
  identity.append(element('h2', '', title), userContent(element('span', '', serverState.workspace || 'MoonBook')))
  if (featureState.toolbox_tab === 'versions' && versionTarget?.from) {
    identity.prepend(utilityButton('chevron-left', 'Back', 'close-toolbox', ['back']))
  }
  header.append(
    identity,
    utilityButton('close', 'Close document tools', 'close-toolbox'),
  )
  const tabs = element('div', 'document-toolbox-tabs')
  tabs.setAttribute('role', 'tablist')
  for (const [id, label] of items.length > 1 ? items : []) {
    const tab = button(
      `document-toolbox-tab${featureState.toolbox_tab === id ? ' active' : ''}`,
      label, 'toolbox-tab', [id], { pressed: featureState.toolbox_tab === id },
    )
    tab.setAttribute('role', 'tab')
    tab.setAttribute('aria-selected', String(featureState.toolbox_tab === id))
    tabs.append(tab)
  }
  const body = ({
    review: () => renderReviewTab(state),
    results: () => renderResultsTab(state),
    schedules: () => renderTaskSchedulesTab(state),
    room: () => renderRoomTab(state),
    calendar: () => renderBookCalendarTab(state),
    tasks: renderTaskRecipesTab,
    artifacts: renderLivingArtifactsTab,
    threads: renderThreadsTab,
    sources: () => renderSourcesTab(state),
    versions: () => renderVersions(state),
    history: () => /\.(md|markdown|csv|tsv|tex)$/i.test(state.selected_document) ? renderVersions(state) : renderHistoryTab(),
    packs: renderPacksTab,
    learning: renderLearningTab,
    preferences: renderPreferencesTab,
    inbox: () => renderInboxTab(state),
    research: () => renderLocalTool(state, 'research', () => renderResearchTab(state, {
      sendToChat: prompt => {
        featureState.toolbox_open = false
        render()
        forward('submit-chat-prompt', prompt)
      },
    })),
  })[featureState.toolbox_tab]?.() || renderReviewTab(state)
  panel.append(header)
  if (items.length > 1) panel.append(tabs)
  panel.append(body)
  backdrop.append(panel)
  return backdrop
}

function renderResultsTab(state) {
  if (featureState.schedule_origin) {
    const origin = featureState.schedule_origin
    const host = element('div')
    import('./task-schedule-runtime.js').then(runtime => {
      if (!host.isConnected) return
      taskScheduleRuntime = runtime
      host.replaceChildren(runtime.renderTaskSchedule(origin, { el: element, onClose: () => { featureState.schedule_origin = null; render() }, onSaved: () => { render(); void loadDocumentAutomationResults() } }))
    })
    return host
  }
  if (featureState.result_run) {
    const bundle = featureState.result_run
    const panel = element('div', 'document-tool-content result-work-detail')
    const actions = element('div','result-bundle-actions')
    const back = setIconButton(element('button'), 'chevron-left',uiText('Back'))
    back.addEventListener('click', () => { featureState.result_run = null; render() })
    const heading = element('div','result-work-heading')
    heading.append(back, userContent(element('h3', '', bundle.title)), element('span','status-line',uiText(bundle.status)))
    panel.append(heading)
    if (bundle.summary && bundle.summary !== bundle.title) panel.append(userContent(element('p','',bundle.summary)))
    if (hasConversation(bundle,currentThreads())) {
      const origin = element('button','secondary-button','Open conversation')
      origin.onclick = () => openCurrentWork({kind:bundle.conversation_kind === 'code' ? 'code':'thread', item:{id:bundle.conversation_id}})
      actions.append(setIconButton(origin,'chat',uiText('Open conversation')))
    } else if (bundle.conversation_id) {
      panel.append(element('p','status-line','That conversation is no longer available'))
    }
    if (bundle.code_session_id && bundle.code_session_id !== bundle.conversation_id) {
      const run = element('button','secondary-button','Open run')
      run.onclick = () => openCurrentWork({kind:'code',item:{id:bundle.code_session_id}})
      actions.append(setIconButton(run,'play',uiText('Open run')))
    }
    if (bundle.retry_queued) actions.append(element('span','status-line','Queued'))
    if (bundle.can_retry) {
      const retry = element('button','primary-button',bundle.retry_resumes ? 'Resume and run now' : 'Run now')
      const notice = element('p','status-line')
      notice.setAttribute('role','status')
      retry.onclick = async () => {
        retry.disabled = true
        try {
          const response = await fetch('/api/mooncode/schedules',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({action:'run-now',id:bundle.goal_id})})
          if (!response.ok) throw Error()
          const updated = (await response.json()).schedules?.find(item=>item.id === bundle.goal_id)
          if (!updated?.enabled || !Number(updated.next_due_at)) throw Error()
          notice.textContent = uiText('Queued')
          bundle.can_retry = false
          bundle.retry_queued = true
          void loadDocumentAutomationResults()
        } catch { notice.textContent = uiText('Could not start the schedule. Try again.'); retry.disabled=false }
      }
      actions.append(retry,notice)
    }
    if (actions.childElementCount) panel.append(actions)
    if (bundle.source_paths?.length) {
      // Inputs open beside the task, while saved output always stays pinned to its run.
      const sources = element('details')
      sources.append(element('summary','','Sources'))
      for (const path of bundle.source_paths) {
        const source = userContent(element('button','secondary-button',path))
        source.onclick = () => openTaskResult(path,bundle)
        sources.append(source)
      }
      panel.append(sources)
    }
    if (bundle.previous_output) {
      const previous = bundle.previous_output
      const label = element('div','result-work-heading')
      label.append(element('h4','','Previous successful output'))
      const savedAt = resultTimestamp(previous.created_at)
      if (savedAt) label.append(element('small','',new Date(savedAt).toLocaleString(uiLocale())))
      panel.append(label)
      for (const file of previous.artifacts) {
        const output = userContent(element('button','secondary-button',file.path))
        const version = previous.versions?.find(v => v.path === file.path)
        if (version) {
          output.onclick = () => openVersions({path:file.path,run:previous.run_id,version:version.id,task:previous.conversation_id})
          panel.append(output)
        } else {
          panel.append(userContent(element('p','status-line',file.path + ' · ' + uiText('No retained copy for this run.'))))
        }
      }
    }
    if (bundle.attempts > 1) {
      const attempts = element('details')
      attempts.append(element('summary','','Run history'))
      for (const item of resultBundles(serverState,currentThreads(),scheduledReceipts(),scheduledWork?.schedules || []).filter(item => item.goal_id === bundle.goal_id)) {
        const when = resultTimestamp(item.created_at)
        attempts.append(element('p','', [item.time_kind==='scheduled' ? uiText('Scheduled') : '', when ? new Date(when).toLocaleString(uiLocale()) : '', uiText(item.status)].filter(Boolean).join(' · ')))
      }
      panel.append(attempts)
    }
    for (const file of bundle.artifacts) {
      const open = element('button', 'secondary-button', file.title || file.path)
      open.addEventListener('click', () => bundle.versions?.some(v => v.path === file.path) ? openVersions({path:file.path,run:bundle.run_id}) : openTaskResult(file.path, bundle))
      panel.append(userContent(open))
    }
    if (!bundle.artifacts.length && !bundle.previous_output && !bundle.can_retry) panel.append(element('p', 'document-tool-empty', 'This work has no output files.'))
    return panel
  }
  if (!resultInboxRuntime) {
    if (!resultInboxPromise) resultInboxPromise = import('./workspace-results-runtime.js').then(runtime => {
      resultInboxRuntime = runtime
      render()
    }).catch(() => { resultInboxPromise = null })
    return element('p', 'status-line', 'Loading results…')
  }
  return resultInboxRuntime.renderResultInbox(state, {
      threads: currentThreads(),
      scheduled: scheduledWork?.scope === scheduleScope() ? scheduledWork : null,
      onRefresh: (receipts,schedules) => {
        if (state.workspace_id === serverState.workspace_id && state.library_scope === serverState.library_scope) scheduledWork = {scope:scheduleScope(),receipts,schedules}
      },
      downloadVersion: (file,version) => import('./work-version-runtime.js').then(runtime=>runtime.downloadVersion(state.workspace_id,file,version)).catch(()=>openVersions({path:file.path})),
      openFile: openTaskResult,
      openVersions: (file,bundle) => openVersions({path:file.path, run:bundle.run_id || '', task:bundle.conversation_id}),
      openConversation: id => emit('restore-thread', id),
      openCodeSession: id => { featureState.toolbox_open = false; forward('resume-code-task', id) },
      openWork: bundle => { featureState.result_run = bundle; render() },
      revise: (bundle, file) => {
        featureState.toolbox_open = false
        const thread = currentThreads().find(thread => thread.id === bundle.conversation_id)
        if (thread) restoreTask({ ...thread, position: { ...thread.position, prompt: `Revise ${bundle.title}.\n\nChanges I want: ` } }, file.path || thread.document || '')
        else forward('revise-result', file.path, file.title || bundle.title)
        render()
      },
      schedule: bundle => {
        featureState.schedule_origin = { workspaceId: serverState.workspace_id, bundle, thread: currentThreads().find(thread => thread.id === bundle.conversation_id) || { id: bundle.conversation_id }, model: serverState.schedule_model, models: serverState.schedule_models }
        render()
      },
      exportBundle: bundle => globalThis.__moondeskDownloadWorkPackage?.(JSON.stringify(taskResultPackage(serverState, bundle, currentThreads().find(thread => thread.id === bundle.conversation_id)))),
      downloadFile: file => downloadTaskFile(serverState.workspace_id, file).catch(error => { featureState.export_status = error.message; render() }),
    })
}

function openTaskResult(path, bundle) {
  const thread = currentThreads().find(thread => thread.id === bundle?.conversation_id)
  featureState.toolbox_open = false
  if (thread) restoreTask({ ...thread, position: { ...thread.position, panel: { open: false, tab: 'results' } } }, path)
  else forward('open-work-file', path)
  render()
}

function renderTaskSchedulesTab(state) {
  if (featureState.schedule_origin) return renderResultsTab(state)
  if (!taskScheduleRuntime) {
    if (!taskSchedulePromise) taskSchedulePromise = import('./task-schedule-runtime.js').then(runtime => { taskScheduleRuntime = runtime; render() })
    return element('p', 'status-line', 'Loading schedules…')
  }
  return taskScheduleRuntime.renderTaskSchedules({ workspaceId: state.workspace_id, conversationId: state.task_id || draftTaskId || '' }, {
    el: element,
    onChanged: () => { render(); void loadDocumentAutomationResults() },
    onChooseResult: () => { featureState.toolbox_tab = 'results'; render() },
    onOpenRun: id => { featureState.toolbox_open = false; forward('resume-code-task', id) },
    onEdit: (schedule, binding) => {
      featureState.schedule_origin = {
        workspaceId: state.workspace_id, returnTab: 'schedules',
        bundle: { title: binding.title, artifacts: (binding.outputPaths || []).map(path => ({ path })), conversation_kind: binding.kind || '' },
        thread: currentThreads().find(thread => thread.id === binding.conversationId) || { id: binding.conversationId },
        models: state.schedule_models,
        draft: taskScheduleRuntime.taskScheduleEditDraft(schedule, binding),
      }
      render()
    },
  })
}

function renderTaskScheduleSummary() {
  const count = taskScheduleRuntime?.taskScheduleSummary(serverState.workspace_id, serverState.task_id || draftTaskId || '')
  if (count == null) return
  const summary = document.querySelector('.quiet-work-center .quiet-work-summary > span')
  if (summary) summary.closest('.quiet-work-center').dataset.hasSchedules = String(count > 0)
  if (summary && count > 0) summary.textContent = `${count} schedule${count === 1 ? '' : 's'}`
  else if (summary && /schedule/.test(summary.textContent)) summary.textContent = 'No scheduled work'
}

function renderRoomTab(state) {
  if (!workspaceRoomRuntime) {
    if (!workspaceRoomPromise) workspaceRoomPromise = import('./workspace-room-runtime.js').then(runtime => {
      workspaceRoomRuntime = runtime
      render()
    }).catch(() => { workspaceRoomPromise = null })
    return element('p', 'status-line', 'Loading book room…')
  }
  return renderLocalTool(state, 'room', () => workspaceRoomRuntime.renderWorkspaceRoom(state, {
    openFile: path => forward('open-path', path),
  }))
}

function renderBookCalendarTab(state) {
  if (!bookCalendarRuntime) {
    if (!bookCalendarPromise) bookCalendarPromise = import('./book-calendar-runtime.js').then(runtime => {
      bookCalendarRuntime = runtime
      render()
    }).catch(() => { bookCalendarPromise = null })
    return element('p', 'status-line', 'Loading calendar…')
  }
  return renderLocalTool(state, 'calendar', () => bookCalendarRuntime.renderBookCalendar(state, {
    openFile: path => forward('open-path', path),
  }))
}

function officeReviewValue(kind, item) {
  if (kind === 'xlsx') {
    return item.text + (item.formula ? `\nFormula: ${item.formula}` : '')
  }
  if (kind === 'pptx') {
    return `${item.text}\nFrame: ${item.x}, ${item.y} · ${item.width} × ${item.height}`
  }
  const styles = [item.bold && 'bold', item.italic && 'italic', item.underline && 'underline']
    .filter(Boolean).join(', ')
  return `${item.text}\nStyles: ${styles || 'none'}`
}

function officeReviewChanges(state) {
  const { before, after, kind } = state
  const changes = []
  if (before.text !== after.text) changes.push('Text changed')
  if (kind === 'xlsx' && before.formula !== after.formula) changes.push('Formula changed')
  if (kind === 'docx' && [
    ['bold', 'Bold'], ['italic', 'Italic'], ['underline', 'Underline'],
  ].some(([key]) => before[key] !== after[key])) changes.push('Formatting changed')
  if (kind === 'pptx' && (before.x !== after.x || before.y !== after.y)) {
    changes.push('Position changed')
  }
  if (kind === 'pptx' &&
    (before.width !== after.width || before.height !== after.height)) {
    changes.push('Size changed')
  }
  return changes
}

function renderOfficeReviews() {
  for (const host of document.querySelectorAll('[data-testid="office-change-review-host"]')) {
    let state
    try {
      state = JSON.parse(host.dataset.state || '{}')
    } catch {
      continue
    }
    host.replaceChildren()
    if (!state.visible) continue
    const changes = officeReviewChanges(state)
    const review = element('section', 'office-change-review')
    review.dataset.testid = 'office-change-review'
    review.setAttribute('aria-label', 'Review document change')
    const header = element('div', 'office-change-review-heading')
    const title = element('div')
    title.append(
      element('p', 'eyebrow', 'Review before applying'),
      element('h3', '', `${state.section} · ${state.reference}`),
    )
    header.append(title, element('span', 'office-change-count', `${changes.length} changes`))
    const chips = element('div', 'office-change-summary')
    for (const change of changes) chips.append(element('span', '', change))
    const columns = element('div', 'office-change-columns')
    for (const [label, className, item] of [
      ['Before', 'before', state.before], ['Proposed', 'after', state.after],
    ]) {
      const side = element('div', `office-change-side ${className}`)
      side.append(element('strong', '', label), element('pre', '', officeReviewValue(state.kind, item)))
      columns.append(side)
    }
    const actions = element('div', 'office-change-actions')
    actions.append(
      button('secondary-button', 'Reject change', 'office-discard', [], { disabled: state.saving }),
      button(
        'primary-button', state.saving ? 'Applying…' : 'Apply change', 'office-save', [],
        { disabled: state.saving },
      ),
    )
    review.append(
      header,
      chips,
      columns,
      actions,
      element(
        'p', 'office-change-note',
        'MoonDesk validates the saved package and preserves unsupported Office features.',
      ),
    )
    host.append(review)
  }
}

function renderAutomationCards() {
  for (const host of document.querySelectorAll('[data-testid="automation-card-host"]')) {
    let state
    try {
      state = JSON.parse(host.dataset.state || '{}')
    } catch {
      continue
    }
    const card = element('article', `automation-card ${state.enabled ? 'active' : 'paused'}`)
    card.dataset.automationId = state.id
    const header = element('div', 'automation-card-heading')
    const title = element('div')
    title.append(element('strong', '', state.title), element('small', '', state.book))
    header.append(
      title,
      element(
        'span', `automation-state ${state.enabled ? 'active' : 'paused'}`,
        state.enabled ? 'Active' : 'Paused',
      ),
    )
    const facts = element('div', 'automation-facts')
    const last = state.last == null ? 'Not run yet' : `Last run at tick ${state.last}`
    facts.append(
      element('span', '', `Every ${state.cadence} ticks`),
      element('span', '', `Next · ${state.next}`),
      element('span', '', last),
    )
    const policies = element('details', 'automation-why')
    policies.append(element('summary', '', 'Why this runs and what it may use'))
    const definition = element('div', 'automation-definition-list')
    for (const [label, value] of [
      ['Sources', state.sources], ['Review', state.review], ['Book', state.book],
    ]) definition.append(element('strong', '', label), element('span', '', value))
    policies.append(definition)
    const actions = element('div', 'automation-card-actions')
    actions.append(
      button(
        'secondary-button', 'Run once now', 'run-goal', [state.id],
        { disabled: !state.enabled },
      ),
      button('secondary-button', 'View results', 'destination', ['runs']),
    )
    card.append(
      header,
      element('p', 'automation-purpose', state.prompt),
      facts,
      policies,
      actions,
    )
    host.replaceChildren(card)
  }
}

function renderQueuedFollowups() {
  const composer = document.querySelector('.wiki-chat-composer')
  if (!(composer instanceof HTMLElement)) return
  composer.querySelector(':scope > .wiki-chat-followups')?.remove()
  if (!featureState.queued_followups.length) return
  const tray = element('section', 'wiki-chat-followups')
  tray.dataset.testid = 'wiki-chat-followups'
  tray.append(element('strong', '', 'Up next'))
  for (const [index, item] of featureState.queued_followups.entries()) {
    const sending = item.state === 'sending'
    const row = element('div', `wiki-chat-followup${sending ? ' sending' : ''}`)
    const input = element('textarea')
    input.value = item.text
    input.rows = 2
    input.disabled = sending
    input.setAttribute('aria-label', `Queued follow-up ${index + 1}`)
    input.addEventListener('change', () => emit('followup-edit', item.id, input.value))
    const actions = element('div', 'wiki-chat-followup-actions')
    actions.append(
      button('icon-button', '↑', 'followup-move', [item.id, 'up'], { disabled: index === 0, label: 'Move follow-up earlier' }),
      button('icon-button', '↓', 'followup-move', [item.id, 'down'], { disabled: index === featureState.queued_followups.length - 1, label: 'Move follow-up later' }),
      button('secondary-button', sending ? 'Sending…' : 'Send now', 'followup-send-now', [item.id], { disabled: sending }),
      button('secondary-button', 'Delete', 'followup-delete', [item.id], { disabled: sending }),
    )
    row.append(input, actions)
    tray.append(row)
  }
  const actions = composer.querySelector(':scope > .wiki-chat-actions')
  composer.insertBefore(tray, actions || null)
}

function trySelectTypedLocation(value) {
  const path = String(value?.workspace_path || '')
  if (!path || serverState.selected_document !== path) return false
  if (/\.pdf$/i.test(path) && Number(value.page) > 0) {
    const frame = document.querySelector('[data-testid="pdf-preview-frame"]')
    if (!(frame instanceof HTMLIFrameElement)) return false
    const url = new URL(frame.src, globalThis.location?.href || 'http://127.0.0.1/')
    url.hash = `page=${Math.floor(Number(value.page))}`
    frame.src = url.href
    featureState.pending_source_location = null
    return true
  }
  if (serverState.office?.path !== path) return false
  const items = serverState.office?.draft_items || []
  const index = items.findIndex(item =>
    (value.cell_range && item.reference === value.cell_range) ||
    (value.anchor && item.reference === value.anchor) ||
    (value.sheet && item.section === value.sheet) ||
    (value.section && item.section === value.section) ||
    (Number(value.slide) > 0 && Number(item.section_index) + 1 === Number(value.slide)) ||
    (Number(value.page) > 0 && Number(item.section_index) + 1 === Number(value.page)))
  if (index < 0) return false
  const buttons = document.querySelectorAll('.wiki-office-navigation .wiki-office-nav-item')
  if (!(buttons[index] instanceof HTMLButtonElement)) return false
  buttons[index].click()
  featureState.pending_source_location = null
  return true
}

function renderTypedChatFragments() {
  if (featureState.pending_source_location) trySelectTypedLocation(featureState.pending_source_location)
  const thread = document.querySelector('[data-testid="wiki-chat-thread"]')
  if (!(thread instanceof HTMLElement)) return
  for (const host of thread.querySelectorAll(':scope > .wiki-chat-fragment')) {
    const payload = host.dataset.payload || ''
    if (!payload || featureState.dismissed_fragments.has(payload)) {
      host.remove()
      continue
    }
    let value
    try { value = JSON.parse(payload) } catch {
      host.remove()
      continue
    }
    const kind = host.dataset.kind || value.kind || ''
    host.className = kind === 'automation_suggestion'
      ? 'wiki-chat-automation-suggestion'
      : kind === 'preference_usage'
        ? 'wiki-chat-preference-usage'
        : kind === 'background_result'
          ? `wiki-chat-background-result${value.warning ? ' warning' : ''}`
        : `wiki-chat-reference ${kind === 'artifact_ref' ? 'artifact' : 'source'}`
    if (kind === 'source_ref') {
      const path = String(value.workspace_path || '')
      const copy = element('div')
      copy.append(
        userContent(element('strong', '', value.label || path.split('/').pop() || uiText('Source'))),
        element('small', '', [path, typedLocationLabel(value)].filter(Boolean).join(' · ')),
      )
      host.replaceChildren(
        copy,
        button('secondary-button', 'Open exact location', 'typed-source', [payload], { disabled: !path }),
      )
    } else if (kind === 'artifact_ref') {
      const path = String(value.path || value.workspace_path || '')
      const copy = element('div')
      copy.append(
        userContent(element('strong', '', path.split('/').pop() || uiText('Generated artifact'))),
        element('small', '', value.mime_type || 'Generated file'),
      )
      host.replaceChildren(copy, button('secondary-button', 'Open', 'typed-artifact', [payload], { disabled: !path }))
    } else if (kind === 'background_result') {
      const copy = element('div')
      copy.append(element('strong', '', uiText(value.warning ? 'Background check needs attention' : 'Background check completed')))
      if (value.summary) copy.append(userContent(element('p', '', value.summary)))
      if (value.run_id || value.decision) {
        const details = element('details')
        details.append(element('summary', '', uiText('Run details')))
        if (value.decision) details.append(element('span', '', uiText(value.decision)))
        if (value.run_id) details.append(userContent(element('small', '', value.run_id)))
        copy.append(details)
      }
      const open = element('button','secondary-button',uiText(value.path ? 'Open result' : 'View work'))
      open.onclick = () => {
        const related = resultBundles(serverState,currentThreads(),[...scheduledReceipts(),value],scheduledWork?.schedules || [])
        const item = related.find(b=>value.goal_id ? b.goal_id === value.goal_id : b.run_id === value.run_id)
        if (item) openCurrentWork({kind:'result',pending:item.attention,item})
        else emit('toolbox-tab','results')
      }
      host.replaceChildren(copy,open)
    } else if (kind === 'preference_usage') {
      const count = Math.max(0, Number(value.count) || 0)
      const review = element('button','secondary-button','Review')
      review.onclick = () => {
        featureState.used_rule_ids = Array.isArray(value.ids) ? value.ids : []
        emit('toolbox-tab','preferences')
      }
      host.replaceChildren(element('span','',uiText('Preferences included') + ' · ' + count),review)
    } else if (kind === 'automation_suggestion') {
      const facts = element('div', 'wiki-chat-automation-facts')
      facts.append(
        userContent(element('span', '', uiText('Reads') + ' · ' + (value.reads || uiText('Only the selected workspace material')))),
        userContent(element('span', '', uiText('Cadence') + ' · ' + (value.cadence || uiText('As requested')))),
        userContent(element('span', '', uiText('Notify') + ' · ' + (value.notify_when || uiText('Only when your attention is required')))),
      )
      const actions = element('div', 'wiki-chat-reference-actions')
      actions.append(
        button('primary-button', 'Confirm', 'typed-automation-confirm', [payload]),
        button('secondary-button', 'Not now', 'typed-automation-dismiss', [payload]),
      )
      host.replaceChildren(
        userContent(element('strong', '', value.title || uiText('Repeat this work?'))),
        userContent(element('p', '', value.summary || uiText('MoonDesk can run this quietly in the background.'))),
        facts,
        actions,
      )
    }
  }
}

function renderDocumentMap(state) {
  const viewer = document.querySelector('.wiki-document-viewer')
  if (!(viewer instanceof HTMLElement)) return
  viewer.querySelector(':scope > .document-review-map')?.remove()
  if (viewer.querySelector('[data-testid="wiki-docx-document"], [data-testid="office-pptx-preview"]')) return
  const markers = reviewMarkers(state)
  if (!markers.length || !state.selected_document) return
  const open = markers.filter(marker => !marker.reviewed)
  const rail = element('aside', 'document-review-map')
  rail.dataset.testid = 'document-review-map'
  rail.setAttribute('aria-label', 'Document review map')
  const header = button(
    'document-review-map-header', `${open.length} open`, 'toolbox-tab', ['review'],
    { label: 'Open document review map' },
  )
  rail.append(header)
  const dots = element('div', 'document-review-map-dots')
  for (const marker of markers.slice(0, 28)) {
    dots.append(button(
      `document-review-map-dot ${marker.type}${marker.reviewed ? ' reviewed' : ''}`,
      '', 'jump-marker', [marker.anchor],
      { label: `${marker.title}. ${marker.detail}`, title: marker.title },
    ))
  }
  rail.append(dots)
  viewer.append(rail)
}

function enhanceChatMessages(state) {
  const thread = document.querySelector('[data-testid="wiki-chat-thread"]')
  if (!(thread instanceof HTMLElement)) return
  const nodes = Array.from(thread.querySelectorAll(':scope > .wiki-chat-message'))
  const entries = (state.chat || []).filter(entry =>
    String(entry.content || '').trim() &&
    !['source_ref', 'artifact_ref', 'automation_suggestion', 'preference_usage', 'background_result'].includes(entry.role))
  for (const [index, node] of nodes.entries()) {
    const entry = entries[index]
    if (!entry || entry.role === 'user' || entry.role === 'assistant-stream') continue
    const signature = `${entry.role}:${String(entry.content || '').length}:${String(entry.content || '').slice(-64)}`
    if (chatEnhancementSignatures.get(node) === signature && node.querySelector(':scope > .workspace-answer-actions')) continue
    chatEnhancementSignatures.set(node, signature)
    node.dataset.messageIndex = String(index)
    node.querySelector(':scope > .workspace-answer-actions')?.remove()
    node.querySelector(':scope > .workspace-answer-citations')?.remove()
    const actions = element('div', 'workspace-answer-actions')
    const encoded = encodeURIComponent(entry.content)
    const docxHost = document.querySelector('[data-testid="wiki-docx-document"]')
    const codeRegex = /```(?:docx-ops|pptx-ops|json)?\s*\n([\s\S]*?)```/gi
    let opsMatch
    while ((opsMatch = codeRegex.exec(String(entry.content || ''))) !== null) {
      try {
        const parsedOps = JSON.parse(opsMatch[1].trim())
        const opsList = Array.isArray(parsedOps?.ops) ? parsedOps.ops : (Array.isArray(parsedOps) && parsedOps[0]?.op ? parsedOps : null)
        if (!opsList || !opsList.length) continue
        const firstOp = String(opsList[0]?.op || '')
        const isPptx = Boolean(parsedOps?.template_path) ||
          ['clone_slide', 'delete_slide', 'reorder_slides', 'replace_shape_text', 'set_notes'].includes(firstOp)
        if (isPptx) {
          const label = parsedOps?.template_path ? 'Create Presentation' : 'Apply to Slides'
          actions.append(
            button('answer-action primary', label, 'apply-pptx-ops', [encodeURIComponent(JSON.stringify({
              template_path: parsedOps?.template_path || '',
              output_path: parsedOps?.output_path || '',
              ops: opsList,
            }))]),
          )
          break
        }
        if (docxHost) {
          actions.append(
            button('answer-action primary', 'Apply to Word', 'apply-docx-ops', [encodeURIComponent(JSON.stringify(opsList))]),
          )
          break
        }
      } catch {}
    }
    actions.append(
      utilityButton('copy', uiText('Copy answer as Markdown'), 'copy-answer', [encoded]),
      utilityButton('pin', uiText('Pin answer to synthesis'), 'pin-answer', [encoded]),
      utilityButton('refresh', uiText('Try another version'), 'try-another', [encoded]),
      button('answer-action', uiText('Use in document'), 'use-answer', [encoded]),
      button('answer-action', uiText('Teach this book'), 'teach-answer', [encoded]),
    )
    node.append(actions)
    const citations = sourceEntries({ ...state, chat: [entry] })
    if (citations.length) {
      const list = element('div', 'workspace-answer-citations')
      list.append(element('span', '', 'Sources'))
      for (const source of citations.slice(0, 8)) {
        if (source.type === 'web') {
          const link = element('a', 'citation-chip', source.label)
          link.href = source.value
          link.target = '_blank'
          link.rel = 'noreferrer'
          list.append(link)
        } else {
          list.append(button('citation-chip', source.label, 'open-path', [source.value]))
        }
      }
      node.append(list)
    }
  }
}

function selectionAnchorFromTarget(target, selectedText = '') {
  const node = target instanceof Element ? target.closest('[data-document-anchor]') : null
  if (!(node instanceof HTMLElement)) return null
  const text = boundedText(selectedText || node.textContent || '', 2400)
  if (!text) return null
  return {
    path: serverState.selected_document || '',
    index: node.dataset.documentAnchor || '',
    kind: node.dataset.anchorKind || 'text',
    section: node.dataset.anchorSection || '',
    reference: node.dataset.anchorReference || '',
    text,
  }
}

function captureDocumentSelection(event, useWholeAnchor = false) {
  const selection = globalThis.getSelection?.()
  const selectedText = selection?.toString().trim() || ''
  if (!useWholeAnchor && !selectedText) return
  const anchor = selectionAnchorFromTarget(event.target, useWholeAnchor ? '' : selectedText)
  if (!anchor) return
  featureState.active_anchor = anchor
  featureState.selection_toolbar = {
    x: Math.min(event.clientX || globalThis.innerWidth / 2, globalThis.innerWidth - 260),
    y: Math.min(event.clientY || 140, globalThis.innerHeight - 90),
  }
  render()
}

function renderSelectionToolbar() {
  if (!featureState.selection_toolbar || !featureState.active_anchor) return null
  const toolbar = element('div', 'document-selection-toolbar')
  toolbar.dataset.testid = 'document-selection-toolbar'
  toolbar.setAttribute('role', 'toolbar')
  toolbar.setAttribute('aria-label', 'Ask MoonDesk about selection')
  toolbar.style.left = `${Math.max(12, featureState.selection_toolbar.x)}px`
  toolbar.style.top = `${Math.max(12, featureState.selection_toolbar.y)}px`
  for (const [id, label] of [
    ['ask', 'Ask'], ['explain', 'Explain'], ['check', 'Check'], ['improve', 'Improve'], ['source', 'Use as source'], ['comment', 'Comment'],
  ]) toolbar.append(button('selection-action', label, 'selection-action', [id]))
  return toolbar
}

function render() {
  const root = document.querySelector(rootSelector)
  if (!(root instanceof HTMLElement)) return
  let nextServerState
  try {
    nextServerState = JSON.parse(root.dataset.state || '{}')
  } catch {
    return
  }
  if (serverState.workspace_id !== nextServerState.workspace_id || serverState.selected_document !== nextServerState.selected_document ||
      serverState.opened_source !== nextServerState.opened_source || nextServerState.editing_document !== serverState.editing_document) {
    versionTarget = null
    versionFocus = null
    if (localToolView?.key.includes('"versions"')) localToolView = null
    if (featureState.toolbox_tab === 'versions') featureState.toolbox_open = false
  }
  const sameTask = serverState.workspace_id === nextServerState.workspace_id && serverState.task_id === nextServerState.task_id
  const previousChat = sameTask && Array.isArray(serverState.chat) ? serverState.chat : []
  const previousChatFingerprint = sameTask ? serverState.chat_projection_fingerprint || '' : ''
  const ready = chatProjectionReady(nextServerState, document.querySelector('[data-testid="wiki-chat-thread"]'))
  nextServerState.chat_projection_pending = !ready
  nextServerState.chat = ready
    ? projectChatFromDom(nextServerState, previousChat, previousChatFingerprint)
    : previousChat
  nextServerState.chat_projection_fingerprint = ready ? chatProjectionFingerprint(nextServerState) : ''
  if (serverState.workspace_id !== nextServerState.workspace_id) {
    const origin = bookWorkOrigins.get(nextServerState.workspace_id) || readStored('moondesk.work-origins.v1', {})[nextServerState.workspace_id]
    draftTaskId = !nextServerState.task_id && nextServerState.request_prompt && origin?.taskId?.startsWith('draft-') ? origin.taskId : ''
    pendingTaskTransition = null
    if (serverState.workspace_id) bookPanels.set(serverState.workspace_id, { toolbox_open: featureState.toolbox_open, toolbox_tab: featureState.toolbox_tab })
    Object.assign(featureState, bookPanels.get(nextServerState.workspace_id) || { toolbox_open: false, toolbox_tab: 'review' })
    featureState.search_open = false
    featureState.synthesis_open = false
    featureState.result_run = null
    featureState.schedule_origin = null
    featureState.used_rule_ids = []
    featureState.preferences = []
    featureState.preferences_loaded_for = ''
  }
  serverState = nextServerState
  if (pendingTaskTransition && serverState.navigation_pending) pendingTaskTransition.sawPending = true
  if (pendingTaskTransition && serverState.task_id === pendingTaskTransition.taskId && serverState.request_prompt === pendingTaskTransition.prompt && (pendingTaskTransition.document === undefined || serverState.selected_document === pendingTaskTransition.document)) {
    draftTaskId = pendingTaskTransition.draftId
    if (pendingTaskTransition.automaticRestore) {
      featureState.toolbox_open = pendingTaskTransition.panel?.open === true
      if (pendingTaskTransition.panel?.tab) featureState.toolbox_tab = pendingTaskTransition.panel.tab
    }
    pendingTaskTransition = null
    lastThreadPersistenceFingerprint = ''
  }
  if (pendingTaskTransition?.automaticRestore && (serverState.request_prompt || serverState.chat_draft_has_context)) {
    // The model rejected a queued restore after a new draft was staged. Do not
    // leave stale transition state blocking persistence or restoring its panel.
    pendingTaskTransition = null
    pendingTaskScroll = null
  }
  if (pendingTaskTransition?.sawPending && !serverState.navigation_pending) pendingTaskTransition = null
  if (serverState.office?.kind === 'xlsx') {
    if (documentTableRuntime) documentTableRuntime.enhanceSpreadsheetPreview(serverState)
    else if (!documentTablePromise) documentTablePromise = import('./document-table-runtime.js').then(runtime => {
      documentTableRuntime = runtime
      runtime.enhanceSpreadsheetPreview(serverState)
    }).catch(() => { documentTablePromise = null })
  }
  if (capturedLearning && !capturedLearningIsCurrent(capturedLearning)) capturedLearning = null
  const followupIdentity = `${serverState.workspace_id || ''}:${serverState.task_id || ''}`
  if (featureState.followup_identity !== followupIdentity) {
    featureState.followup_identity = followupIdentity
    featureState.last_task_busy = null
    loadQueuedFollowups()
  }
  const backgroundIdentity = scheduleScope() + '::' + (serverState.task_id || draftTaskId || '') + (serverState.workspace_mode === 'Desk' ? ':desk' : '')
  if (featureState.background_results_identity !== backgroundIdentity) {
    featureState.background_results_identity = backgroundIdentity
    featureState.background_result_ids = new Set(
      (serverState.chat || []).filter(entry => entry.role === 'background_result').map(entry => {
        try { return String(JSON.parse(entry.content || '{}').id || '') } catch { return '' }
      }).filter(Boolean),
    )
    loadDocumentAutomationResults()
  }
  loadServerThreads()
  maybeRestoreCurrentThread()
  persistCurrentThread()
  if (['Wiki', 'Code'].includes(serverState.workspace_mode)) {
    const origin = { workspaceId: serverState.workspace_id, title: serverState.work_title, mode: serverState.workspace_mode, sessionId: serverState.code_session_id, taskId: serverState.task_id || draftTaskId }
    if (JSON.stringify(bookWorkOrigins.get(serverState.workspace_id)) !== JSON.stringify(origin)) {
      bookWorkOrigins.set(serverState.workspace_id, origin)
      const stored = readStored('moondesk.work-origins.v1', {})
      stored[serverState.workspace_id] = origin
      writeStored('moondesk.work-origins.v1', stored)
    }
  }
  persistOfficeHistory()
  rememberVisit(serverState)
  const deskWork = document.querySelector('[data-testid="desk-current-work"]')
  if (deskWork) renderCurrentWork(deskWork, currentWorkRows(), openCurrentWork, { compact: true })
  const state = { ...serverState, ...featureState }
  if (isLivingArtifactPath(state.selected_document)) {
    ensureLivingArtifactRuntime().catch(() => {})
  }
  if (state.mode === 'code') {
    state.hits = (state.hits || []).filter(hit =>
      /\.(mbt|js|mjs|ts|tsx)$/i.test(hit.path))
  }
  if (state.purpose === 'document') {
    state.hits = (state.hits || []).filter(hit => /\.(docx|xlsx|pptx|pdf|md|txt|png|jpg|jpeg|webp)$/i.test(hit.path) || isLivingArtifactPath(hit.path))
  }
  if (state.purpose === 'workflow') {
    state.hits = (state.hits || []).filter(hit => /\.(json|yaml|yml|mbt|mbtx)$/i.test(hit.path))
  }
  const localPosition = localToolPosition()
  root.replaceChildren()
  const conflictKey = `${state.workspace_id}::${state.task_id}`
  const copy = conversationConflicts.get(conflictKey)
  if (copy && state.workspace_mode === 'Wiki') {
    const alert = element('aside', 'work-save-conflict')
    alert.setAttribute('role', 'alert')
    alert.append(element('span', '', uiText('Conversation changed elsewhere. Your edits are in a local copy.')))
    const open = element('button', 'secondary-button', uiText('Open local copy'))
    open.type = 'button'
    open.onclick = () => {
      conversationConflicts.delete(conflictKey)
      restoreTask(copy)
    }
    alert.append(open)
    root.append(alert)
  }
  if (state.search_open) root.append(renderSearch(state))
  if (state.synthesis_open) root.append(renderSynthesis(state))
  if (capturedLearning?.open) root.append(renderCapturedLearning(capturedLearning))
  else if (state.toolbox_open) root.append(renderToolbox(state))
  restoreLocalToolPosition(localPosition)
  const selectionToolbar = renderSelectionToolbar()
  if (selectionToolbar) root.append(selectionToolbar)
  if (state.export_status) {
    const status = element('p', 'visually-hidden workspace-export-status', state.export_status)
    status.setAttribute('role', 'status')
    root.append(status)
  }
  renderOfficeReviews()
  renderAutomationCards()
  renderQueuedFollowups()
  renderTypedChatFragments()
  const currentBusy = taskIsBusy()
  const shouldSendFollowup = shouldAutoSendFollowup(
    featureState.last_task_busy,
    currentBusy,
    featureState.suppress_followup_auto_once,
  )
  featureState.last_task_busy = currentBusy
  featureState.suppress_followup_auto_once = false
  if (shouldSendFollowup) maybeSendNextFollowup()
  renderDocumentMap(state)
  if (ready) enhanceChatMessages(state)
  renderTaskOutputs()
  renderTaskScheduleSummary()
  if (ready && !pendingTaskTransition && pendingTaskScroll && pendingTaskScroll.workspaceId === serverState.workspace_id && pendingTaskScroll.taskId === serverState.task_id && serverState.workspace_mode === 'Wiki') {
    const position = pendingTaskScroll
    pendingTaskScroll = null
    requestAnimationFrame(() => {
      const thread = document.querySelector('[data-testid="wiki-chat-thread"]')
      if (thread) thread.scrollTop = position.top
    })
  }
}

function renderTaskOutputs() {
  const chat = document.querySelector('.wiki-chat')
  if (!chat) return
  const files = taskArtifacts({ chat: serverState.chat })
  const activeFile = files.find(file => file.path === serverState.selected_document) || files.at(-1)
  const taskKey = `${serverState.workspace_id}:${serverState.task_id || draftTaskId}`
  const previousFiles = seenTaskOutputs.get(taskKey)
  seenTaskOutputs.set(taskKey, files.map(file => file.path))
  if (!serverState.editing_document && !serverState.request_prompt && previousFiles && files.length && !previousFiles.includes(files.at(-1).path) && (!previousFiles.length || !serverState.selected_document || previousFiles.includes(serverState.selected_document))) {
    forward('open-task-output', files.at(-1).path)
  }
  const existing = chat.querySelector('.task-output-strip')
  const signature = JSON.stringify([serverState.task_id, files])
  if (existing?.dataset.signature === signature) return
  existing?.remove()
  if (!files.length) return
  const strip = element('div', 'task-output-strip'); strip.dataset.signature = signature
  strip.setAttribute('aria-label', 'Task outputs')
  for (const file of files.slice(-2)) {
    const open = element('button', 'task-output-file', file.title)
    open.title = `Open ${file.path} beside this conversation`
    open.addEventListener('click', () => openTaskResult(file.path, { conversation_id: serverState.task_id || draftTaskId }))
    strip.append(open)
  }
  for (const [icon, label, callback] of [
    ['edit', 'Revise output', () => forward('revise-result', activeFile.path, activeFile.title)],
    ['download', 'Download output', () => { void downloadTaskFile(serverState.workspace_id, activeFile).catch(error => { featureState.export_status = error.message; render() }) }],
    ['calendar', 'Schedule this task', () => {
      const thread = currentThreads().find(thread => thread.id === (serverState.task_id || draftTaskId))
      if (!thread) return emit('toolbox-tab','results')
      const bindings = taskScheduleRuntime?.taskScheduleBindings(scheduledWork?.schedules) || readStored('moondesk.task-schedules.v1', {})
      if (Object.values(bindings).some(binding => binding.workspaceId === serverState.workspace_id && binding.conversationId === thread.id)) {
        featureState.schedule_origin = null; featureState.toolbox_open = true; featureState.toolbox_tab = 'schedules'; render(); return
      }
      featureState.schedule_origin = { workspaceId: serverState.workspace_id, bundle: { title: thread.title, conversation_id: thread.id, artifacts: files }, thread, model: serverState.schedule_model, models: serverState.schedule_models }
      featureState.toolbox_open = true; featureState.toolbox_tab = 'results'; render()
    }],
  ]) {
    const action = element('button', 'moon-icon-button'); action.title = label; action.setAttribute('aria-label', label)
    const glyph = element('span', 'moon-icon'); glyph.dataset.icon = icon; glyph.setAttribute('aria-hidden', 'true'); action.append(glyph)
    action.addEventListener('click', callback); strip.append(action)
  }
  chat.querySelector('.wiki-chat-header')?.after(strip)
}

function workPackageFromState() {
  const work = serverState.work || []
  const runs = work.filter(item => item.type === 'run').map(run => ({
    id: run.run_id,
    status: run.status,
    phase: run.phase,
    summary: run.title,
    artifacts: work.filter(item =>
      item.type === 'artifact' && item.run_id === run.run_id).map(item => ({
      title: item.title,
      path: item.path,
    })),
  }))
  return {
    contract: 'moondesk.work-package.v1',
    title: `${serverState.workspace || 'MoonDesk workspace'} — Work Package`,
    workspace: serverState.workspace || 'MoonDesk workspace',
    selected_document: serverState.selected_document || '',
    chat: serverState.chat || [],
    conversations: currentThreads().map(thread => ({
      id: thread.id,
      title: thread.title,
      document: thread.document,
      updated_at: new Date(thread.updated_at).toISOString(),
      archived: thread.archived === true,
      chat: thread.chat || [],
    })),
    runs,
    reviews: work.filter(item => item.type === 'review').map(item => ({
      title: item.title.replace(/^Review · /, ''),
      path: item.path,
      status: item.status,
      detail: item.detail,
    })),
    sources: featureState.synthesis.map(item => ({
      title: item.title,
      path: item.path,
      kind: item.kind,
    })),
    warnings: work.filter(item =>
      item.type === 'event' && ['warning', 'error'].includes(item.severity)).map(item => ({
      title: item.title,
      detail: item.detail,
      path: item.path,
    })),
    evidence: sourceEntries(),
    document_history: currentHistory().map(version => ({
      id: version.id,
      label: version.label,
      kind: version.kind,
      created_at: new Date(version.created_at).toISOString(),
      baseline: version.baseline,
    })),
    enabled_check_packs: Array.from(enabledPackIds()),
  }
}

globalThis.__moondeskWorkspaceFeatureSignal = (action, value = '') => {
  // Typed actions may select a book and open a panel in the same render.
  // Apply that book transition before opening its requested surface.
  if (typeof document !== 'undefined') render()
  if (action === 'open-specialist') {
    specialistBuilderPromise ||= import('./specialist-builder.js')
    specialistBuilderPromise.then(module => module.openSpecialistBuilder({ scope: serverState.library_scope }))
      .catch(error => { specialistBuilderPromise = null; console.error(error) })
    return
  }
  if (action === 'specialist-prepared' || action === 'specialist-error') {
    specialistBuilderPromise?.then(module => module.receiveSpecialistSignal(action, value))
    return
  }
  if (action === 'teach-captured-work' || action === 'review-captured-learning') {
    openCapturedLearning(action, value)
    return
  }
  if (action === 'open-search') {
    featureState.search_open = true
    featureState.synthesis_open = false
    featureState.purpose = value || 'open'
    featureState.mode = ['document', 'workflow', 'attach'].includes(value) ? 'files' : featureState.mode
    featureState.query = serverState.query || ''
  } else if (action === 'open-synthesis') {
    featureState.search_open = false
    featureState.synthesis_open = true
  } else if (action === 'open-toolbox') {
    if (value === 'versions') return openVersions()
    featureState.search_open = false
    featureState.synthesis_open = false
    featureState.toolbox_open = true
    emit('toolbox-tab', value || 'review')
    return
  } else if (action === 'open-recipe') {
    featureState.search_open = false
    featureState.synthesis_open = false
    featureState.toolbox_open = true
    featureState.toolbox_tab = 'tasks'
    featureState.task_recipe_selected = ''
    featureState.task_recipe_status = ''
    loadTaskRecipes()
  } else if (action === 'code-task-draft') {
    globalThis.dispatchEvent(new CustomEvent('moondesk:task-draft', { detail: { prompt: value, workspaceId: serverState.workspace_id } }))
  } else if (action === 'code-add-context') {
    try { globalThis.dispatchEvent(new CustomEvent('moondesk:add-context', { detail: JSON.parse(value) })) } catch {}
  } else if (action === 'synthesis-error') {
    featureState.synthesis_open = true
    featureState.synthesis_status = value
  } else if (action === 'followup-submitted') {
    emit('followup-submitted', value)
    return
  } else if (action === 'followup-failed') {
    emit('followup-failed', value)
    return
  } else if (action === 'export') {
    try {
      globalThis.__moondeskDownloadWorkPackage?.(
        JSON.stringify(workPackageFromState()),
      )
      featureState.export_status = 'Work Package download started'
    } catch (error) {
      featureState.export_status = 'Work Package download could not start'
      console.error(error)
    }
  }
  render()
}

for (const [action, value] of globalThis.__moondeskPendingWorkspaceFeatureSignals || []) {
  globalThis.__moondeskWorkspaceFeatureSignal(action, value)
}
globalThis.__moondeskPendingWorkspaceFeatureSignals = []

const observer = typeof MutationObserver === 'function' ? new MutationObserver(records => {
  if (records.some(record => {
    if (record.type === 'attributes') return true
    if (record.type !== 'childList') return false
    if (record.target.matches?.('[data-testid="wiki-chat-thread"]')) return true
    return Array.from(record.addedNodes).some(node =>
      node instanceof Element &&
      (node.matches(rootSelector) || node.querySelector(rootSelector) ||
        node.matches('[data-testid="wiki-chat-thread"]') || node.querySelector('[data-testid="wiki-chat-thread"]') ||
        node.matches('[data-testid="desk-current-work"]') || node.querySelector('[data-testid="desk-current-work"]') ||
        node.matches('[data-testid="office-change-review-host"]') ||
        node.querySelector('[data-testid="office-change-review-host"]') ||
        node.matches('[data-testid="automation-card-host"]') ||
        node.querySelector('[data-testid="automation-card-host"]')))
  })) {
    queueMicrotask(render)
  }
}) : null

function install() {
  let scrollSaveTimer = 0
  document.addEventListener('scroll', event => {
    if (!event.target.matches?.('[data-testid="wiki-chat-thread"]')) return
    clearTimeout(scrollSaveTimer)
    const workspaceId = serverState.workspace_id
    const taskId = serverState.task_id || draftTaskId
    const top = event.target.scrollTop
    scrollSaveTimer = setTimeout(() => {
      const all = readStored(storageKeys.threads, {})
      const thread = (all[workspaceId] || []).find(thread => thread.id === taskId)
      if (thread) { thread.position = { ...thread.position, chat_scroll: top }; writeStored(storageKeys.threads, all) }
    }, 200)
  }, true)
  installPackWorkspace({
    getOrigin: () => {
      persistCurrentThread()
      const origin = bookWorkOrigins.get(serverState.workspace_id) || readStored('moondesk.work-origins.v1', {})[serverState.workspace_id] || { workspaceId: serverState.workspace_id, title: serverState.work_title }
      const thread = currentThreads().find(thread => thread.id === origin.taskId)
      return { ...origin, thread }
    },
    onReturn: origin => {
      if (origin?.mode === 'Code' && origin.sessionId) forward('resume-code-task', origin.sessionId)
      else if (origin?.thread) restoreTask(origin.thread)
      else forward('open-book-work')
    },
    onImport: async (origin, file) => {
      if (!origin?.workspaceId) throw new Error('Choose a MoonBook before adding an output.')
      const response = await fetch(`/api/workspaces/${encodeURIComponent(origin.workspaceId)}/entries/import`, {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ directory: 'inbox', files: [{ filename: file.name, data_url: file.content }] }),
      })
      if (!response.ok) throw new Error('The output could not be saved in this book. Try again.')
      const imported = await response.json()
      const path = imported.items?.[0]?.path || imported.path
      if (serverState.workspace_id !== origin.workspaceId) return
      if (origin.mode === 'Code' && origin.sessionId) {
        forward('resume-code-task', origin.sessionId, JSON.stringify({ kind: 'file', path, label: file.name, text: path, workspaceId: origin.workspaceId }))
        return
      }
      const thread = origin.thread || { id: `draft-${globalThis.crypto.randomUUID()}`, draft: true, title: origin.title || file.name, chat: [], position: {} }
      restoreTask({ ...thread, chat: [...thread.chat, { role: 'artifact_ref', content: JSON.stringify({ path, label: file.name }) }], position: { ...thread.position, files: [...new Set([...(thread.position?.files || []), path])] } }, path)
    },
    onResults: () => globalThis.__moondeskWorkspaceFeatureSignal('open-toolbox', 'results'),
    onAttach: () => {
      forward('open-book-work')
      globalThis.__moondeskWorkspaceFeatureSignal('open-search', 'attach')
    },
  })
  const reviewRefreshTimer = globalThis.setInterval(() => {
    if (document.visibilityState === 'hidden' || !featureState.toolbox_open || featureState.toolbox_tab !== 'review') return
    featureState.review_threads_loaded_for = ''
    loadDocumentReviewThreads()
  }, 15000)
  reviewRefreshTimer?.unref?.()
  observer?.observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['data-state', 'data-chat-projection'],
  })
  document.addEventListener('click', event => {
    const send = event.target instanceof Element
      ? event.target.closest('[data-testid="wiki-chat-send"]')
      : null
    if (!send || !taskIsBusy()) return
    const prompt = String(serverState.request_prompt || '').trim()
    if (!prompt) return
    event.preventDefault()
    event.stopImmediatePropagation()
    queueFollowup(prompt)
  }, true)
  document.addEventListener('moondesk:check-number', event => {
    if (event.target?.closest?.('.work-document-preview')) openVersions(event.detail)
  })
  document.addEventListener('pointerup', event => {
    if (event.target instanceof Element && event.target.closest('.office-supported-preview')) {
      captureDocumentSelection(event)
    }
  })
  document.addEventListener('dblclick', event => {
    if (event.target instanceof Element && event.target.closest('[data-document-anchor]')) {
      captureDocumentSelection(event, true)
    }
  })
  document.addEventListener('pointerdown', event => {
    if (!featureState.selection_toolbar) return
    if (event.target instanceof Element && event.target.closest('.document-selection-toolbar')) return
    featureState.selection_toolbar = null
  })
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return
    if (capturedLearning?.open) capturedLearning.open = false
    featureState.selection_toolbar = null
    if (featureState.search_open) featureState.search_open = false
    if (featureState.synthesis_open) featureState.synthesis_open = false
    if (featureState.toolbox_open) emit('close-toolbox','back')
    else render()
  })
  globalThis.addEventListener('popstate', () => {
    if (capturedLearning && !capturedLearningIsCurrent(capturedLearning)) {
      capturedLearning = null
      render()
    }
  })
  render()
}

globalThis.__moondeskDownloadWorkPackage = payload => {
  const data = JSON.parse(payload)
  const esc = value => String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character])
  const section = (title, rows, renderRow) => rows?.length
    ? `<section><h2>${esc(title)}</h2>${rows.map(renderRow).join('')}</section>`
    : ''
  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(data.title)}</title><style>
body{font:15px/1.55 Inter,system-ui,sans-serif;max-width:920px;margin:0 auto;padding:48px 28px;color:#1f2937;background:#fff}header{border-bottom:2px solid #dbe4ee;padding-bottom:22px;margin-bottom:30px}h1{font-size:30px;margin:0 0 8px}h2{font-size:18px;margin-top:34px}article,.row{padding:12px 0;border-bottom:1px solid #e6ebf0}.meta{color:#667085;font-size:13px}.user{background:#f3f7fd;padding:12px;border-radius:8px}.warning{border-left:3px solid #b7791f;padding-left:12px}code{font-family:ui-monospace,monospace}@media print{body{padding:18px}}</style></head><body>
<header><div class="meta">MoonDesk Work Package · ${esc(data.contract)}</div><h1>${esc(data.title)}</h1><div class="meta">Document: ${esc(data.selected_document || 'None selected')}</div></header>
	${section('Conversation', data.chat, row => `<article class="${row.role === 'user' ? 'user' : ''}"><strong>${esc(row.role === 'user' ? 'You' : 'MoonDesk')}</strong><div>${esc(row.content).replace(/\n/g, '<br>')}</div></article>`)}
	${section('Conversation archive', data.conversations, row => `<div class="row"><strong>${esc(row.title)}</strong><div class="meta">${esc(row.document || 'Workspace')} · ${esc(row.updated_at)}${row.archived ? ' · Archived' : ''}</div></div>`)}
${section('Completed work', data.runs, row => `<div class="row"><strong>${esc(row.summary || row.id)}</strong><div class="meta">${esc(row.status)} · ${esc(row.phase)}</div>${(row.artifacts || []).map(artifact => `<div><code>${esc(artifact.path)}</code> — ${esc(artifact.title)}</div>`).join('')}</div>`)}
${section('Review decisions', data.reviews, row => `<div class="row"><strong>${esc(row.title)}</strong><div>${esc(row.detail)}</div><div class="meta">${esc(row.status)} · ${esc(row.path)}</div></div>`)}
	${section('Pinned sources', data.sources, row => `<div class="row"><strong>${esc(row.title)}</strong><div class="meta">${esc(row.kind)} · ${esc(row.path)}</div></div>`)}
	${section('Evidence', data.evidence, row => `<div class="row"><strong>${esc(row.label)}</strong><div class="meta">${esc(row.type)} · ${esc(row.value)}</div></div>`)}
	${section('Document history', data.document_history, row => `<div class="row"><strong>${esc(row.label)}</strong><div class="meta">${esc(row.kind)} · ${esc(row.created_at)} · ${esc(row.baseline)}</div></div>`)}
${section('Warnings', data.warnings, row => `<div class="row warning"><strong>${esc(row.title)}</strong><div>${esc(row.detail)}</div><div class="meta">${esc(row.path)}</div></div>`)}
</body></html>`
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  const stem = String(data.workspace || 'moondesk-work').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'moondesk-work'
  link.href = url
  link.download = `${stem}-work-package.html`
  document.body.append(link)
  link.click()
  setTimeout(() => {
    link.remove()
    URL.revokeObjectURL(url)
  }, 1000)
}

if (typeof document !== 'undefined') {
  globalThis.__moondeskCapturedFilesReady = files => {
    if (!document.querySelector('.wiki-focus-workspace')) return false
    void importCapturedFiles(files)
    return true
  }
  globalThis.addEventListener('moondesk-workspace-features-ready', render)
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', install, { once: true })
  } else {
    install()
  }
}

export {
  boundedText,
  changeCategory,
  chatProjectionFingerprint,
  chatProjectionReady,
  conversationPersistenceFingerprint,
  historyChanges,
  learningProposalCounts,
  learningBookState,
  learningRequestMatches,
  learningProposalTransition,
  mergeFollowupQueues,
  modeLabel,
  officeReviewChanges,
  projectChatFromDom,
  reviewPackageFromState,
  reviewPackageHtml,
  reviewRoomProjection,
  shouldAutoSendFollowup,
  shouldRestoreDocumentThread,
  sourceSubscriptionCounts,
  sourceSubscriptionTransition,
  taskRecipeMissingFields,
  typedSourceEntries,
  typedLocationLabel,
}


if (typeof globalThis.addEventListener === 'function') {
  globalThis.addEventListener('moondesk:docx-chat-action', (event) => {
    const detail = event?.detail
    if (!detail || detail.type !== 'add-context' || !detail.item) return
    forward('add-context', JSON.stringify(detail.item))
    if (detail.focusChat) {
      const input = document.querySelector('.wiki-chat-composer textarea, .wiki-chat-composer input')
      if (input instanceof HTMLElement) input.focus()
    }
  })
}
