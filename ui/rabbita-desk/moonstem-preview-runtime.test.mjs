import test from 'node:test'
import assert from 'node:assert/strict'
import { latexErrorLocations } from './moonstem-preview-runtime.js'

test('compiler diagnostics link only to project-relative source files', () => {
  const log = [
    'error: ./main.tex:3: Undefined control sequence',
    'error: parts/chapter.tex:12: Missing $ inserted',
    'error: /tmp/private.tex:4: denied',
    'error: ../outside.tex:1: denied',
    'error: chapters/../outside.tex:2: denied',
    'error: build cancelled',
  ].join('\n')
  assert.deepEqual(latexErrorLocations(log, 'paper/main.tex'), [
    { path: 'paper/main.tex', line: '3', detail: 'Undefined control sequence' },
    { path: 'paper/parts/chapter.tex', line: '12', detail: 'Missing $ inserted' },
  ])
})
