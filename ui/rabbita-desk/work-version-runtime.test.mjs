import test from 'node:test'
import assert from 'node:assert/strict'
import { JSDOM } from 'jsdom'
import { compareProof,columnEvidence,occurrences,renderVersions } from './work-version-runtime.js'
import { parseTaskCsv } from './specialist-task-csv.js'
import { renderResearchTab } from './wiki-research-runtime.js'

test('folder retry and navigation never carry the wrong column to a second number', async () => {
  const dom = new JSDOM('<main></main>')
  const old = globalThis.fetch
  try {
    globalThis.document=dom.window.document
    const root=document.querySelector('main')
    let failed=true
    const source='slot,signed,visited\nA,16,13\nB,16,15'
    const text='32 signed, 27 visited'
    const calls=[]
    globalThis.fetch=async (url,options)=>{
      const path = new URL(url,'http://host').searchParams.get('path')
      calls.push(path)
      assert.equal(options?.method,undefined)
      if (url.includes('/entries?')) {
        if (failed) return {ok:false}
        return {ok:true,json:async()=>path ? [
          {path:'raw/Original.CSV'},{path:'raw/ignored.md'},{path:'raw/Hidden.tsv',readable:false}
        ] : [{path:'raw',display_name:'Raw Evidence',kind:'Directory'}]}
      }
      return {ok:true,json:async()=>path.endsWith('.md') ? {content:text,versions:[]} : {content:source}}
    }
    await renderVersions(root,{workspace:'week',path:'wiki/r.md',editable:true,number:'27'})
    assert.match(root.textContent,/Could not load/)
    failed=false
    await root.querySelector('.version-files button').onclick()
    await root.querySelector('.version-file').onclick()
    assert.equal(root.querySelector('.version-files').textContent,'Original.CSV')
    assert.deepEqual(calls,['wiki/r.md','','','raw'])
    await root.querySelector('.version-file').onclick()
    assert.equal(root.querySelector('textarea'),null)
    const column=root.querySelector('[aria-label="Column"]')
    column.value='2'
    column.onchange()
    assert.equal(root.querySelector('textarea').value,'32 signed, 28 visited')
    const number=root.querySelector('[aria-label="Number to check"]')
    number.value='0'
    await number.onchange()
    assert.equal(root.querySelector('textarea'),null)
    assert.equal(root.querySelector('input').value,'')
    assert.equal(document.activeElement.getAttribute('aria-label'),'Number to check')
  } finally { globalThis.fetch=old; delete globalThis.document; dom.window.close() }
})

test('a prior receipt only applies to the checked occurrence and the same column header',async()=>{
  const dom = new JSDOM('<main></main>')
  const old=globalThis.fetch
  try {
    globalThis.document=dom.window.document
    const root=document.querySelector('main')
    const original='name,visited\nA,28'
    const passage='28 signed, 28 visited'
    const proof={...columnEvidence(parseTaskCsv(original),1,0),path:'raw/table.csv',passage,offset:11}
    const options={workspace:'week',path:'wiki/r.md',editable:true,number:'28'}
    globalThis.fetch=async url=>({ok:true,json:async()=>url.includes('/entries?') ? [] :
      url.includes('table.csv') ? {content:original.replace('visited','signed')} :
      url.includes('version=old') ? {source_content:original} :
      {content:passage+'\nNew expense',digest:'new',versions:[{id:'old',digest:'old',proof,created_at:1000}]}})
    await renderVersions(root,{...options,at:0})
    assert.equal(root.querySelector('.version-evidence'),null)
    await renderVersions(root,{...options,at:11})
    assert.match(root.querySelector('.version-evidence').textContent,/Source changed/)
    assert.equal(root.querySelector('.version-evidence strong'),null)
    assert.equal(root.querySelector('[aria-label="Column"]').value,'')
    assert.equal(root.querySelector('.version-changes .primary-button'),null)
  } finally {globalThis.fetch=old;delete globalThis.document;dom.window.close()}
})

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

test('a rule links to the selected revision, previews its wording and can be withdrawn',async()=>{
  const dom = new JSDOM('<main></main>')
  const oldFetch = globalThis.fetch
  const requests=[]
  try {
    globalThis.document=dom.window.document
    const root=document.querySelector('main')
    const older={id:'id1',digest:'digest1',created_at:1000}
    const current={id:'id2',digest:'digest2',created_at:2000}
    globalThis.fetch=async (url,options)=>({ok:true,json:async()=>{
      if (options?.body) {
        const data=JSON.parse(options.body)
        requests.push(data)
        return {...data,id:'rule1',revision:1}
      }
      if (url.includes('version=id1')) return {content:'prior',version:older}
      return {content:'updated',digest:current.digest,versions:[current,older]}
    }})
    await renderVersions(root,{workspace:'my-book',path:'wiki/weekly.md',version:'id1'})
    assert.equal(requests.length,0)
    const form=root.querySelector('form')
    const name=form.querySelector('input'),detail=form.querySelector('textarea')
    assert.equal(form.querySelector('button').disabled,true)
    name.value='Slides'
    detail.value='Include the result alongside the explanation.'
    detail.oninput()
    assert.ok(form.textContent.includes(detail.value))
    await form.onsubmit({preventDefault(){}})
    assert.deepEqual(requests[0].source,{path:'wiki/weekly.md',version_id:'id1',digest:'digest1',created_at:1000})
    assert.equal(requests[0].scope,'workspace')
    assert.equal(root.querySelector('details.version-rule'),null)
    await root.querySelector('.version-rule button').onclick()
    assert.deepEqual(requests[1],{workspace_id:'my-book',id:'rule1',action:'forget',expected_revision:1})
    assert.match(root.textContent,/Rule removed/)
    await renderVersions(root,{workspace:'my-book',path:'wiki/weekly.md'})
    assert.ok(root.querySelector('details.version-rule'))
  } finally {globalThis.fetch=oldFetch;delete globalThis.document;dom.window.close()}
})
