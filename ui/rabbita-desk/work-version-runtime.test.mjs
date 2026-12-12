import test from 'node:test'
import assert from 'node:assert/strict'
import { JSDOM } from 'jsdom'
import { compareProof,columnEvidence,occurrences,renderVersions } from './work-version-runtime.js'
import { parseTaskCsv } from './specialist-task-csv.js'
import { renderResearchTab } from './wiki-research-runtime.js'

test('exact occurrence and row selection distinguish duplicated numbers and unchanged unrelated cells', () => {
  const text = '报名 32 人\n到场 32 人'
  const points = occurrences(text,{context:'到场 32 人',offset:3})
  assert.deepEqual(points.map(p=>p.exact),[false,true])
  assert.equal(points[1].at,text.lastIndexOf('32'))
  const source = 'name,count\n"a,1",13.1\nb,14.9\n'
  const sheet = parseTaskCsv(source)
  const proof = {...columnEvidence(sheet,1,0),path:'raw/check.csv'}
  assert.equal(proof.value,'28.0')
  assert.equal(columnEvidence(sheet,1,3).value,'14.9')
  assert.equal(columnEvidence(sheet,0,0),null)
  assert.equal(compareProof(proof,{content:source.replace('a,1','other')}),'same')
  assert.equal(compareProof(proof,{content:source.replace('13.1','12.1')}),'changed')
  assert.equal(compareProof(proof,null),'missing')
})

test('a missing receipt never labels live bytes as that run, and the original can be opened and compared',async()=>{
  const dom = new JSDOM('<main></main>')
  const old = globalThis.fetch
  try {
    globalThis.document=dom.window.document
    const root=document.querySelector('main')
    globalThis.fetch=async url=>({ok:true,json:async()=>url.includes('version=old') ? {content:'32',version:{id:'old'}} : {content:'28',versions:[{id:'old',digest:'sample',created_at:1000}]}})
    await renderVersions(root,{path:'wiki/r.md',workspace:'book',run:'absent'})
    assert.match(root.textContent,/No retained copy/)
    const picker=root.querySelector('select')
    picker.value='old'
    await picker.onchange()
    assert.equal(root.querySelector('del').textContent,'32')
    assert.equal(root.querySelector('ins').textContent,'28')
    assert.equal(root.querySelector('pre').textContent,'32')
  } finally {globalThis.fetch=old;delete globalThis.document;dom.window.close()}
})

test('research counts completed fields and never infers that the document was read',()=>{
  const dom = new JSDOM('<main></main>',{url:'http://localhost'})
  try {
    globalThis.document=dom.window.document
    globalThis.localStorage=dom.window.localStorage
    const panel=renderResearchTab({workspace_id:'weekly',selected_document:'wiki/report.md'})
    assert.match(panel.textContent,/0 \/ 6/)
    panel.querySelector('[data-testid="research-load-example"]').click()
    assert.match(panel.textContent,/6 \/ 6/)
    panel.querySelector('[data-testid="research-toggle-overview"]').click()
    assert.equal(panel.querySelectorAll('svg').length,6)
    assert.match(panel.textContent,/not been reviewed/)
    assert.doesNotMatch(panel.textContent,/[\u4e00-\u9fff]/)
  } finally {delete globalThis.document;delete globalThis.localStorage;dom.window.close()}
})
