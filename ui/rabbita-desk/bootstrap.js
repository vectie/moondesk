import './interface-locale.js'
import { requestWorkspaceFrame } from './workspace-frame.js'
import '/styles.css'
import '/styles/provider-connection.css'
import '/styles/product-shell.css'
import '/styles/product-shell-flow.css'
import '/styles/product-shell-desk.css'
import '/styles/product-shell-setup.css'
import '/styles/mooncode-workflow.css'
import '/styles/mooncode-tool-transcript.css'
import '/styles/mooncode.css'
import '/styles/mooncode-controls.css'
import '/styles/mooncode-git.css'
import '/styles/mooncode-developer-tools.css'
import '/styles/moondesk-ux.css'
import '/styles/code-workbench.css'
import '/styles/review-workflow.css'
import '/styles/mooncode-setup.css'
import '/styles/mooncode-task-controls.css'
import '/styles/workspace-results.css'
import '/styles/ui-icons.css'
import '/styles/mooncode-composer-clean.css'
import '/styles/mooncode-media-clean.css'
import '/styles/workspace-chrome.css'
import '/styles/quiet-controls.css'
import '/styles/source-quiet.css'
import '/styles/moonstem-preview.css'
import '/styles/workbench-layout.css'
import '/styles/destination-layout.css'
import '/styles/work-journey.css'
import '/styles/specialist-builder.css'
// Shared visual roles are last so new surfaces inherit the workspace standard.
import '/styles/type-hierarchy.css'
import '/styles/moondesk-motion.css'
import '/styles/moondesk-code-clean.css'
import {
  connectedWorkspaceUrl,
  parseProviderHandoff,
  providerHandoffPercent,
  providerHandoffRequest,
  providerHandoffSteps,
} from './provider-handoff-runtime.js'

const app = document.getElementById('app')

if (app) {
  app.innerHTML = `
    <div class="boot-shell">
      <div class="workspace-loading" role="status" aria-live="polite">
        <span class="workspace-loading-indicator" aria-hidden="true"></span>
        <span>Loading workspace</span>
      </div>
    </div>
  `
}

const startWorkspace = () => {
  void import('./quiet-controls-runtime.js')
  void import('./provider-connection-runtime.js')
  // Keep the shell and the generated Rabbita application as independent async
  // chunks. The shell can parse and paint the loading surface without waiting
  // for either the interaction handlers or the multi-megabyte application.
  void import('./shell-runtime.js')
  void import('./workspace-features-runtime.js')
  void import('./document-editing-runtime.js')
  void import('./mooncode-developer-tools-runtime.js')
  void import('./code-workbench-runtime.js')
  void import('./workspace-columns-runtime.js').then(module => module.installWorkspaceColumns())
  void import('./review-workflow-runtime.js').then(module => module.installReviewWorkflow())
  void import('./mooncode-setup-runtime.js')
  void import('./mooncode-task-controls-runtime.js').then(module => module.installMoonCodeTaskControls())
  void import('./mooncode-calendar-runtime.js')
  void import('./mooncode-media-tools-runtime.js')
  void import('./workspace-motion-runtime.js').then(module => module.installWorkspaceMotion())
  requestWorkspaceFrame(window, () => {
    void import('/main.js')
  })
}

const showHandoffProgress = (completed, active, detail) => {
  if (!app) return
  let panel = document.getElementById('provider-handoff-progress')
  if (!panel) {
    app.innerHTML = `
      <div class="boot-shell">
        <div class="boot-panel handoff-panel" id="provider-handoff-progress">
          <p class="eyebrow">MoonDesk · LunaNexa</p>
          <h1>Connecting your Code workspace</h1>
          <p class="handoff-detail" role="status" aria-live="polite"></p>
          <div class="handoff-meter" role="progressbar" aria-label="Workspace connection" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></div>
          <ol class="handoff-steps"></ol>
        </div>
      </div>
    `
    panel = document.getElementById('provider-handoff-progress')
  }
  panel.querySelector('.handoff-detail').textContent = detail
  const meter = panel.querySelector('.handoff-meter')
  const percent = providerHandoffPercent(completed)
  meter.setAttribute('aria-valuenow', String(percent))
  meter.querySelector('span').style.width = `${percent}%`
  const list = panel.querySelector('.handoff-steps')
  list.replaceChildren(...providerHandoffSteps.map((label, index) => {
    const item = document.createElement('li')
    item.textContent = label
    item.className = index < completed ? 'is-complete' : index === active ? 'is-current' : ''
    return item
  }))
}

const consumeProviderHandoff = async () => {
  const handoff = parseProviderHandoff(globalThis.location.hash)
  if (!handoff) return false

  // Remove the capability from visible URL state before the first network
  // operation. It is never copied to local/session storage or application
  // model state.
  history.replaceState(null, '', `${location.pathname}${location.search}`)
  showHandoffProgress(1, 1, 'Link checked. Verifying your account, lease and serving model…')
  const response = await fetch(
    '/api/desktop/provider-handoff',
    providerHandoffRequest(handoff),
  )
  const text = await response.text()
  if (text.length > 65536) throw new Error('The provider response was too large.')
  if (!response.ok) {
    let detail = `HTTP ${response.status}`
    try { detail = JSON.parse(text)?.error || detail } catch (_) {}
    throw new Error(detail)
  }
  const result = JSON.parse(text)
  if (result?.ok !== true || result?.status !== 'connected') {
    throw new Error('MoonDesk could not verify the provider connection.')
  }
  showHandoffProgress(3, 3, 'Identity verified. MoonGate model route installed. Opening Code…')
  await new Promise(resolve => setTimeout(resolve, 250))
  showHandoffProgress(4, -1, 'Connection complete. Opening your workspace…')
  location.replace(connectedWorkspaceUrl(location.href))
  return true
}

consumeProviderHandoff()
  .then(navigating => {
    if (!navigating) startWorkspace()
  })
  .catch(error => {
    if (!app) return
    app.innerHTML = `
      <div class="boot-shell">
        <div class="boot-panel" role="alert">
          <p class="eyebrow">Secure provider connection</p>
          <h1>MoonDesk could not connect</h1>
          <p>${String(error?.message || error).replace(/[<>&"']/g, character => ({
            '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;'
          })[character])}</p>
          <p>Ask your administrator to verify the pinned LunaNexa issuer and that MoonGate is running, then create a new connection from the enterprise portal.</p>
          <button type="button" id="continue-without-provider">Open MoonDesk without connecting</button>
        </div>
      </div>
    `
    document.getElementById('continue-without-provider')?.addEventListener('click', () => {
      startWorkspace()
    }, { once: true })
  })
