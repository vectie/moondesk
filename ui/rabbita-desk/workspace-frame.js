// WebKit can suspend animation frames when the native window is covered.
// Rabbita queues all subsequent paints and URL changes behind its first frame.
// Keep a single set of wake-up listeners per window, including between paints.
const windows = new WeakMap()
const frameDeadline = 120
// The navigation paint can itself start a file fetch and another paint.
// Allow those follow-up renders even when WebKit throttles timers to 1 Hz.
const inputGrace = 3000

function watchWindow(win) {
  const doc = win.document
  const pending = new Set()
  let inputUntil = 0

  function update() {
    const active = !doc.hidden || win.performance.now() < inputUntil
    for (const schedule of pending) schedule(active)
  }

  function onInput() {
    // A native action can precede visibilitychange. The first frame for that
    // action may only be requested in Rabbita's *next microtask*.
    inputUntil = win.performance.now() + inputGrace
    if (doc.hidden) update()
  }

  doc.addEventListener('visibilitychange', update)
  win.addEventListener('pageshow', update)
  win.addEventListener('focus', update)
  doc.addEventListener('click', onInput, true)
  doc.addEventListener('keydown', onInput, true)
  const state = {pending, update}
  windows.set(win, state)
  return state
}

export function requestWorkspaceFrame(win, paint) {
  const {pending, update} = windows.get(win) ?? watchWindow(win)
  let timer
  const frame = win.requestAnimationFrame(finish)

  function finish(time) {
    if (!pending.delete(schedule)) return
    win.clearTimeout(timer)
    paint(time)
  }

  function schedule(active) {
    if (!active) {
      win.clearTimeout(timer)
      timer = undefined
    } else if (timer === undefined) {
      timer = win.setTimeout(() => {
        win.cancelAnimationFrame(frame)
        finish(win.performance.now())
      }, frameDeadline)
    }
  }

  pending.add(schedule)
  update()
  return frame
}
