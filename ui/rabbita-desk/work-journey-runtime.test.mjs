import test from 'node:test'
import assert from 'node:assert/strict'
import { JSDOM } from 'jsdom'
import { workPanelItems, taskDraft, codingTaskPresets, mergeTaskThreads, taskPosition, taskArtifacts, taskResultPackage, renderTaskDraft } from './work-journey-runtime.js'
import { taskSchedulePayload, linkedScheduleResults } from './task-schedule-runtime.js'
import { installPackWorkspace } from './work-journey-runtime.js'

test('a Pack opened from details takes focus and excludes the covered catalog until return', () => {
  const dom = new JSDOM('<main class="pack-home-main"><aside class="pack-inspector"><h2>Review</h2><a href="/pack-apps/example/" data-testid="pack-open">Launch</a></aside></main>',{url:'http://localhost/'})
  try {
    globalThis.document = dom.window.document
    globalThis.location = dom.window.location
    installPackWorkspace({getOrigin:()=>({title:'Draft'})})
    const link = document.querySelector('a')
    const catalog = document.querySelector('main')
    link.click()
    assert.equal(catalog.inert,true)
    assert.equal(document.querySelector('.pack-app-workspace iframe').title,'Review')
    assert.equal(document.activeElement.getAttribute('aria-label'),'Back to Packs')
    document.activeElement.click()
    assert.equal(catalog.inert,false)
    assert.equal(document.activeElement,link)
    assert.equal(document.querySelector('.pack-app-workspace'),null)
  } finally { delete globalThis.document; delete globalThis.location; dom.window.close() }
})

test('task start and recent conversations have focused destinations', () => {
  assert.deepEqual(workPanelItems('tasks'), [['tasks', 'Start a task']])
  assert.deepEqual(workPanelItems('threads'), [['threads', 'Recent tasks']])
  assert.deepEqual(workPanelItems('results').map(([id]) => id), ['results', 'artifacts', 'schedules'])
  assert.equal(workPanelItems('review').some(([id]) => id === 'tasks'), false)
})

test('server conversation refresh retains local draft, sources and open output', () => {
  const position = taskPosition({ work_title: 'Weekly report', request_prompt: 'Revise conclusion', selected_document: 'outputs/report.md', task_files: ['sources/revenue.csv'], task_context: [{ kind: 'quote', value: 'Sales' }], current_directory: 'outputs' })
  const merged = mergeTaskThreads([{ id: 'report', updated_at: 3, chat: [{ role: 'assistant', content: 'New answer' }] }], [{ id: 'report', position, updated_at: 2, chat: [] }, { id: 'draft-a', draft: true, updated_at: 4 }])
  assert.equal(merged[0].id, 'draft-a')
  assert.equal(merged[1].chat[0].content, 'New answer')
  assert.deepEqual(merged[1].position, position)
})

test('output export includes its own conversation and sources, excluding another active task', () => {
  const thread = { id: 'report', position: { files: ['sources/report.csv'] }, chat: [{ role: 'artifact_ref', content: JSON.stringify({ path: 'outputs/report.md', label: 'Report' }) }, { role: 'artifact_ref', content: '{bad' }] }
  const artifacts = taskArtifacts(thread)
  assert.deepEqual(artifacts, [{ path: 'outputs/report.md', title: 'Report' }])
  const output = taskResultPackage({ workspace: 'Research', selected_document: 'other.md', chat: [{ role: 'user', content: 'Other task' }] }, { title: 'Report', artifacts }, thread)
  assert.equal(output.selected_document, 'outputs/report.md')
  assert.deepEqual(output.chat, thread.chat)
  assert.equal(output.sources[0].path, 'sources/report.csv')
})

test('a scheduled report carries the original book, sources and outputs and returns to its conversation', () => {
  const origin = { workspaceId: 'book-a', thread: { id: 'chat-a', position: { files: ['sources/report.csv'] } }, bundle: { title: 'Report', artifacts: [{ path: 'outputs/report.md' }] } }
  const payload = taskSchedulePayload({ id: 'schedule-a', title: 'Weekly report', prompt: 'Update report', model: 'provider/model', minutes: 10080, start: '2026-10-20T09:00', timezone: 'Asia/Shanghai', repeat: 'weekly' }, origin, Date.parse('2026-10-14T00:00Z'))
  assert.equal(payload.action, 'create')
  assert.equal(payload.id, 'schedule-a')
  assert.equal(payload.book_id, 'book-a')
  assert.match(payload.prompt, /sources\/report.csv/)
  assert.match(payload.prompt, /outputs\/report.md/)
  const binding = { 'schedule-a': { workspaceId: 'book-a', conversationId: 'chat-a', title: 'Report', outputPaths: ['outputs/report.md'] } }
  const schedules = [{ id: 'schedule-a', book_id: 'book-a', session_id: 'run-chat', last_command_id: 'run-a', last_finished_at: 1793350800, last_status: 'done' }]
  const results = linkedScheduleResults(schedules, binding, 'book-a', 'chat-a')
  assert.equal(results[0].conversation_id, 'chat-a')
  assert.equal(results[0].path, 'outputs/report.md')
  assert.equal(linkedScheduleResults(schedules, binding, 'book-b').length, 0)
  assert.equal(linkedScheduleResults(schedules, binding, 'book-a', 'chat-b').length, 0)
})

test('a coding preset stages a named editable task', () => {
  const preset = codingTaskPresets.find(item => item.id === 'fix-bug')
  const draft = taskDraft(preset.prompt + 'The menu is clipped', 'code', preset.title)
  assert.equal(draft.kind, 'code')
  assert.equal(draft.title, 'Fix a bug')
  assert.match(draft.prompt, /The menu is clipped$/)
  assert.deepEqual(taskDraft('  Weekly report\nUse my sources ', 'document'), { prompt: 'Weekly report\nUse my sources', kind: 'document', title: 'Weekly report' })
})

test('switching task type refreshes suggestions without losing an unsent request', () => {
  const dom = new JSDOM('<main></main>')
  try {
    const { document, Event } = dom.window
    const draft = { kind: 'code', prompt: '', title: '' }
    let submitted
    const el = (tag, className = '', text = '') => {
      const node = document.createElement(tag)
      node.className = className; node.textContent = text
      return node
    }
    const render = () => document.body.replaceChildren(renderTaskDraft({
      draft, workspace: 'book', el, onKindChange: render,
      onPreset: () => {}, onContinue: value => { submitted = value },
    }))
    render()
    assert.equal(document.querySelectorAll('.task-start-preset').length, 3)
    const input = document.querySelector('textarea')
    input.value = 'Keep this unsent request'
    input.dispatchEvent(new Event('input'))
    const mode = document.querySelector('select')
    mode.value = 'document'; mode.dispatchEvent(new Event('change'))
    assert.equal(document.querySelector('textarea').value, 'Keep this unsent request')
    assert.equal(document.querySelector('.task-start-presets'), null)
    document.querySelector('form').dispatchEvent(new Event('submit', { cancelable: true }))
    assert.equal(submitted.kind, 'document')
    assert.equal(submitted.prompt, 'Keep this unsent request')
  } finally { dom.window.close() }
})
