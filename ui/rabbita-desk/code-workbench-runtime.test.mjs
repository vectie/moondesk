import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { requestWorkspaceFrame } from './workspace-frame.js'
import { fileEntryLayout, contextKey, normalizeCodeContext, composeCodeContext, addContextToList, navigateTabList, initialWorkbenchLayout, resizePrompt } from './code-workbench-runtime.js'

test('prompt grows, shrinks after clearing, and reflows only when its draft or width changes', () => {
  const dom = new JSDOM('<textarea></textarea>')
  try {
    const input = dom.window.document.querySelector('textarea')
    let reads = 0
    let width = 720
    Object.defineProperty(input, 'clientWidth', { get: () => width })
    Object.defineProperty(input, 'scrollHeight', { get: () => { reads++; return input.value ? 81 : 40 } })
    input.value = 'First line\nSecond line\nThird line'
    input.setSelectionRange(9, 12)
    resizePrompt(input)
    assert.equal(input.style.height, '81px')
    assert.equal(input.selectionStart, 9)
    assert.equal(input.selectionEnd, 12)
    resizePrompt(input)
    assert.equal(reads, 1)
    width = 340
    resizePrompt(input)
    assert.equal(reads, 2)
    input.value = ''
    resizePrompt(input)
    assert.equal(input.style.height, '40px')
    assert.equal(reads, 3)
  } finally { dom.window.close() }
})

test('new workspaces start with chat while explicitly opened tools are remembered', () => {
  assert.deepEqual(initialWorkbenchLayout(), { view: 'source', focus: 'chat' })
  assert.deepEqual(initialWorkbenchLayout({ view: 'terminal', focus: 'split' }), { view: 'terminal', focus: 'split' })
  assert.deepEqual(initialWorkbenchLayout({ view: 'stale-pane', focus: 'invalid' }), { view: 'source', focus: 'chat' })
})

test('cross-view context opens Code using its identity in a localized shell', () => {
  const dom = new JSDOM('<button data-testid="mode-code" title="打开代码">代码</button>', { runScripts: 'outside-only', pretendToBeVisual: true, url: 'http://localhost/' })
  try {
    let opened = 0
    dom.window.document.querySelector('button').onclick = () => opened++
    dom.window.requestWorkspaceFrame = requestWorkspaceFrame
    dom.window.eval(readFileSync(new URL('./code-workbench-runtime.js', import.meta.url), 'utf8').replace(/^import .*$/gm, '').replaceAll('export ', ''))
    dom.window.dispatchEvent(new dom.window.CustomEvent('moondesk:add-context', { detail: { kind: 'code', label: 'Skills', path: 'Skills', text: 'Keep this exact content' } }))
    assert.equal(opened, 1)
  } finally { dom.window.close() }
})

test('context is attached once with an inspectable source and exact selected text', () => {
  const input = { kind: 'code', label: 'main.mbt:8', path: 'main.mbt', line: 8, text: 'fn main {\n  println("hello")\n}' }
  const contexts = addContextToList([], input)
  assert.equal(addContextToList(contexts, input).length, 1)
  assert.equal(composeCodeContext('Explain the error', contexts), 'Explain the error\n\nAttached context\n### main.mbt:8\nSource: main.mbt:8\nfn main {\n  println("hello")\n}')
  assert.equal(composeCodeContext('Plain prompt', []), 'Plain prompt')
})

test('context identities do not mix books, chats or separator-containing names', () => {
  assert.notEqual(contextKey('book:a', 'b'), contextKey('book', 'a:b'))
  assert.notEqual(contextKey('book', 'first'), contextKey('book', 'second'))
  assert.equal(normalizeCodeContext({ text: '   ' }), null)
  assert.equal(normalizeCodeContext(null), null)
  const terminal = normalizeCodeContext({ kind: 'terminal', text: '\u001b[31merror\n', label: 'Build output' })
  assert.equal(terminal.text, '\u001b[31merror\n')
  assert.equal(terminal.line, null)
})

test('keyboard tabs wrap, skip unavailable tabs, and keep browser/editor shortcuts', () => {
  const focused = []
  const activated = []
  const tabs = ['files', 'changes', 'preview', 'terminal'].map(name => ({
    name, disabled: name === 'changes',
    focus: () => focused.push(name), scrollIntoView() {},
  }))
  let prevented = 0
  const press = (key, index, modifiers = {}) => navigateTabList({
    key, target: tabs[index], preventDefault: () => prevented++, ...modifiers,
  }, tabs, tab => activated.push(tab.name))
  assert.equal(press('ArrowRight', 0), true)
  assert.equal(activated.at(-1), 'preview')
  press('ArrowRight', 3)
  assert.equal(activated.at(-1), 'files')
  press('ArrowLeft', 0)
  assert.equal(activated.at(-1), 'terminal')
  press('Home', 3)
  assert.equal(activated.at(-1), 'files')
  press('End', 0)
  assert.equal(activated.at(-1), 'terminal')
  assert.deepEqual(focused, activated)
  for (const [key, modifiers] of [['Tab', {}], ['ArrowDown', {}], ['ArrowLeft', { altKey: true }], ['Home', { ctrlKey: true }], ['ArrowRight', { isComposing: true }]]) {
    assert.equal(press(key, 0, modifiers), false)
  }
  assert.equal(press('ArrowRight', 1), false)
  assert.equal(prevented, 5)
})

test('file entry uses an empty chat column for the file, retaining conversations and manual splits', () => {
  assert.equal(fileEntryLayout('main.tex').focus, 'file')
  for (const state of [{session:'a'}, {draft:'unsent'}, {stored:{focus:'split'}}]) assert.equal(fileEntryLayout('main.tex', state).focus, 'split')
  assert.equal(fileEntryLayout('').focus, 'chat')
})
