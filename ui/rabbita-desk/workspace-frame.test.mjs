import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { requestWorkspaceFrame } from './workspace-frame.js'

function fixture(hidden = false) {
  const doc = Object.assign(new EventTarget(), {hidden})
  const timers = new Map()
  const paints = []
  let serial = 0, callback, cancelled
  const win = Object.assign(new EventTarget(), {
    document: doc, performance: {now: () => 123},
    requestAnimationFrame(fn) { callback = fn; return 7 },
    cancelAnimationFrame(id) { cancelled = id },
    setTimeout(fn) { timers.set(++serial, fn); return serial },
    clearTimeout(id) { timers.delete(id) },
  })
  requestWorkspaceFrame(win, time => paints.push(time))
  return {win, doc, paints, timers, callback, cancelled: () => cancelled,
    expire() { for (const [id, fn] of timers) { timers.delete(id); fn() } },
    visible(value) { doc.hidden = !value; doc.dispatchEvent(new Event('visibilitychange')) }}
}

test('normal paint clears the deadline and cannot be woken again', () => {
  const f = fixture()
  const staleTimer = [...f.timers.values()][0]
  f.callback(17)
  assert.equal(f.timers.size, 0)
  f.visible(false)
  f.visible(true)
  f.win.dispatchEvent(new Event('pageshow'))
  f.doc.dispatchEvent(new Event('keydown'))
  staleTimer()
  assert.deepEqual(f.paints, [17])
  assert.equal(f.timers.size, 0)
})

test('an occluded WebView stays idle and recovers a suspended paint once on return', () => {
  const f = fixture()
  f.visible(false)
  f.expire()
  assert.deepEqual(f.paints, [])
  f.visible(true)
  f.win.dispatchEvent(new Event('pageshow'))
  f.win.dispatchEvent(new Event('focus'))
  assert.equal(f.timers.size, 1)
  f.expire()
  assert.equal(f.cancelled(), 7)
  f.callback(170)
  assert.deepEqual(f.paints, [123])
})

test('native input can release a pending paint even before WebKit reports visible', () => {
  for (const type of ['keydown', 'click']) {
    const f = fixture(true)
    assert.equal(f.timers.size, 0)
    f.doc.dispatchEvent(new Event(type))
    f.expire()
    assert.deepEqual(f.paints, [123])
  }
})

test('the first input after an idle period wakes the paint it creates, then expires', async () => {
  for (const type of ['click', 'keydown']) {
    const f = fixture()
    f.callback(17)
    f.visible(false)
    f.doc.dispatchEvent(new Event(type))
    await Promise.resolve()
    requestWorkspaceFrame(f.win, time => f.paints.push(time))
    f.expire()
    assert.deepEqual(f.paints, [17, 123])
    f.win.performance.now = () => 1100
    requestWorkspaceFrame(f.win, time => f.paints.push(time))
    f.expire()
    assert.deepEqual(f.paints, [17, 123, 1100])
    f.win.performance.now = () => 4100
    requestWorkspaceFrame(f.win, time => f.paints.push(time))
    assert.equal(f.timers.size, 0)
    f.visible(true)
    f.expire()
    assert.deepEqual(f.paints, [17, 123, 1100, 4100])
  }
})
