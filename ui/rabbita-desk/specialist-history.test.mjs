import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

// Exercise the production restoration coordinator, including a delayed real
// loadServerThreads callback. Accessors are appended only to this test module.
const source = (await readFile(new URL('./workspace-features-runtime.js', import.meta.url), 'utf8'))
  .replace(/from '([.][^']+)'/g, (_, path) => 'from ' + JSON.stringify(new URL(path, import.meta.url).href))
const runtime = await import(`data:text/javascript;base64,${Buffer.from(source + `
export function setupConversation() {
  serverState = { workspace_id:'weekly', task_id:'weekly-demo', workspace_mode:'Wiki',
    selected_document:'weekly.md', request_status:'ready', chat:[{role:'user',content:'Report'}] }
  pendingTaskTransition = null
  lastThreadPersistenceFingerprint = ''
  serverThreadsByWorkspace.set('weekly',[normalizeServerThread({
    conversation_id:'weekly-demo', title:'Weekly', revision:5, document_path:'weekly.md',
    entries:serverState.chat.slice(),
  })])
  return serverState
}
export function flushFixture() {
  globalThis.clearTimeout(pendingConversationWriteTimer)
  return flushConversation('weekly::weekly-demo')
}
export function localFixture() { return readStored(storageKeys.threads,{}).weekly }
export { persistCurrentThread, currentThreads, pendingConversationWrites }
export function setPreparedHistoryFixture(prompt = 'Exact specialist brief', hasContext = true) {
  serverState = { workspace_id: 'specialist-book', workspace_mode: 'Wiki', selected_document: '', task_id: '', chat: [],
    request_prompt: prompt, chat_draft_has_context: hasContext,
    request_status: 'Example prepared. Review it and click Send to try your specialist.' }
}
export function seedHistoryFixture() {
  serverThreadsByWorkspace.set('specialist-book', [{ id: 'previous-thread', document: '',
    archived: false, chat: [{ role: 'user', content: 'Unrelated previous work' }] }])
}
export { maybeRestoreCurrentThread as maybeRestoreFixture, loadServerThreads as loadHistoryFixture }
export function explicitlyResumeFixture() { emit('restore-thread', 'previous-thread') }
`).toString('base64')}`)

test('prepared specialist survives cached and late server history; automatic restore remains distinct from deliberate Resume', async () => {
  const keys = ['document', 'HTMLElement', 'fetch', '__moondeskWorkspaceFeaturesDispatch']
  const prior = keys.map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)])
  const calls = []; let resolveHistory
  Object.assign(globalThis, {
    document: { querySelector: () => null }, HTMLElement: class {},
    fetch: () => new Promise(resolve => { resolveHistory = resolve }),
    __moondeskWorkspaceFeaturesDispatch: (...args) => calls.push(args),
  })
  try {
    runtime.setPreparedHistoryFixture(); runtime.seedHistoryFixture()
    runtime.maybeRestoreFixture(); assert.equal(calls.length, 0)
    runtime.loadHistoryFixture()
    resolveHistory({ ok: true, json: async () => ({ conversations: [{
      conversation_id: 'previous-thread', document_path: '', archived: false,
      entries: [{ role: 'user', content: 'Old unrelated conversation' }],
    }] }) })
    for (let i = 0; i < 8; i++) await Promise.resolve()
    runtime.maybeRestoreFixture(); assert.equal(calls.length, 0, 'late history may not erase prepared text or references')
    runtime.setPreparedHistoryFixture('', true); runtime.maybeRestoreFixture()
    assert.equal(calls.length, 0, 'selected knowledge survives even after the user clears the prompt')
    runtime.setPreparedHistoryFixture('', false); runtime.maybeRestoreFixture()
    assert.equal(calls.length, 1, 'ordinary empty conversation still restores')
    assert.deepEqual([calls[0][0], calls[0][1]], ['restore-thread', 'previous-thread'])
    assert.equal(JSON.parse(calls[0][4]).restore_kind, 'automatic')
    runtime.setPreparedHistoryFixture(); runtime.explicitlyResumeFixture()
    assert.equal(calls.length, 2)
    assert.deepEqual([calls[1][0], calls[1][1]], ['restore-thread', 'previous-thread'])
    assert.equal(JSON.parse(calls[1][4]).restore_kind, 'explicit')
  } finally {
    for (const [key, descriptor] of prior) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor)
      else delete globalThis[key]
    }
  }
})

test('resuming a saved report is read-only, queued edits use the acknowledged revision, conflicts keep both copies', async () => {
  const previous = ['fetch','localStorage','document','HTMLElement'].map(key => [key, Object.getOwnPropertyDescriptor(globalThis,key)])
  const storage = new Map()
  const sent = []
  let release
  const gate = new Promise(resolve => { release = resolve })
  const state = runtime.setupConversation()
  try {
    Object.defineProperty(globalThis,'localStorage',{ configurable:true, value: {
      getItem:key => storage.get(key), setItem:(key,value) => storage.set(key,value),
    } })
    globalThis.document = {querySelector:()=>null}
    globalThis.HTMLElement = class {}
    globalThis.fetch = async (_,options) => {
      const body = JSON.parse(options.body)
      sent.push(body.expected_revision)
      if (sent.length === 1) await gate
      if (sent.length === 3) return {status:409, json:async()=>({conversation:{
        ...body, revision:8, title:'Newer report', entries:[{role:'user',content:'Independent edit'}],
      }})}
      return {ok:true, status:200, json:async()=>({...body,revision:body.expected_revision+1})}
    }
    runtime.persistCurrentThread()
    state.request_prompt = 'Unsent'
    runtime.persistCurrentThread()
    assert.equal(runtime.pendingConversationWrites.size,0)
    assert.equal(runtime.localFixture()[0].revision,5)
    state.chat.push({role:'user',content:'First edit'})
    runtime.persistCurrentThread()
    const first = runtime.flushFixture()
    state.chat.push({role:'user',content:'Next edit'})
    runtime.persistCurrentThread()
    await runtime.flushFixture()
    assert.deepEqual(sent,[5])
    release()
    await first
    await new Promise(resolve=>setImmediate(resolve))
    assert.deepEqual(sent,[5,6])
    assert.equal(runtime.localFixture()[0].revision,7)
    assert.equal(runtime.localFixture()[0].position.prompt,'Unsent')
    state.chat.push({role:'user',content:'Local change'})
    runtime.persistCurrentThread()
    await runtime.flushFixture()
    const both = runtime.currentThreads()
    assert.equal(both.find(t=>!t.draft).chat[0].content,'Independent edit')
    assert.equal(both.find(t=>t.draft).chat.at(-1).content,'Local change')
    runtime.persistCurrentThread()
    await runtime.flushFixture()
    assert.deepEqual(sent,[5,6,7])
  } finally {
    release()
    for (const [key, descriptor] of previous) {
      if (descriptor) Object.defineProperty(globalThis,key,descriptor)
      else delete globalThis[key]
    }
  }
})
