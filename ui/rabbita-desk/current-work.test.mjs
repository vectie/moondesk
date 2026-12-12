import test from 'node:test'
import assert from 'node:assert/strict'
import { JSDOM } from 'jsdom'
import { currentWork, renderCurrentWork, workVisit } from './current-work.js'

test('current work groups by decision, reopens the right conversation and hides duplicate paths', () => {
  const state = { workspace_id: 'b', code_tasks: [{ id:'a',title:'Fix',updated_at:21 }],
    recent_paths:['dir','dir/input.md','dir/other.md'],recent_directories:['dir'] }
  const threads = [{ id:'a', title:'Report', document:'dir/input.md', updated_at:20, chat:[] }, { id:'b',archived:true }]
  const failures = Array.from({length:8}, (_,i) => ({id:i,goal_id:'g',conversation_id:'a',run_id:'failure-'+i,decision:'failed',created_at:i+1}))
  const rows = currentWork(state, threads, failures)
  assert.deepEqual(rows.map(r=>r.key),['thread:a','code:a','file:dir/other.md'])
  assert.equal(rows[0].item.run_id,'failure-7')
  const dom = new JSDOM('<aside/>')
  const host=dom.window.document.querySelector('aside')
  let clicked
  renderCurrentWork(host, rows, row=>{clicked=row})
  host.querySelector('button').click()
  assert.equal(clicked.item.run_id,'failure-7')
  const recovered = currentWork(state,threads,[...failures,{id:9,run_id:'done',goal_id:'g',conversation_id:'a',decision:'done',created_at:11}])
  assert.deepEqual(recovered.map(r=>r.kind),['code','thread','file'])
  renderCurrentWork(host, recovered, row=>{clicked=row})
  host.querySelectorAll('button')[1].click()
  assert.equal(clicked.item.id,'a')
  dom.window.close()
})
test('reading Desk, refreshing, and re-opening the same buffer do not reorder recent work', () => {
  const code = {workspace_mode:'Code', opened_source:'main.tex'}
  const visits = workVisit(code, [], 200)
  assert.equal(workVisit(code,visits,500),visits)
  assert.equal(workVisit({...code,workspace_mode:'Desk'},visits,600),visits)
  assert.equal(currentWork({visits},[])[0].item,'main.tex')
  const session = workVisit({...code,code_tasks:[{id:'1',title:'Fix'}],code_session_id:'1'},visits,700)
  assert.equal(currentWork({visits:session},[])[0].title,'Fix')
  assert.equal(currentWork({visits:session,code_listed:true},[])[0].item,'main.tex')
})
