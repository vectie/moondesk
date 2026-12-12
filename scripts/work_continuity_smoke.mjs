// Run against an isolated temporary library with a built sidecar and UI.
// Pass the sidecar and dist paths as arguments, including paths inside an app.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { access, mkdir, mkdtemp, readFile, realpath, rm, writeFile } from 'node:fs/promises'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { createRequire } from 'node:module'

const [binary, ui, townCheckout] = process.argv.slice(2)
assert.ok(binary && ui, 'usage: node scripts/work_continuity_smoke.mjs SIDECAR DIST [MOONTOWN_CHECKOUT]')
const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright')
const root = await mkdtemp(join(await realpath(tmpdir()), 'moondesk-work-'))
const book = join(root,'books/weekly')
const path = join(book,'wiki/weekly.md')
const csv = join(book,'raw/attendance.csv')
const original = '# Weekly\n\n本周到场 32 人。\n'
const source = 'name,count\nA,13\nB,15\n'
const shots = process.env.MOONDESK_SMOKE_SCREENSHOTS
const screenshot = async (page,name) => {
  if (!shots) return
  await mkdir(shots,{recursive:true})
  await page.screenshot({path:join(shots,name+'.png')})
}
const isolated = {...process.env, HOME:root, MOONSUITE_ROOT:root, LEPUSA_APP_DATA_DIR:join(root,'.data'),
  MOONDESK_EXECUTION_SANDBOX_CONFIG:''}

async function unusedPort() {
  const server = createServer()
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  const port = String(server.address().port)
  await new Promise(done=>server.close(done))
  return port
}

async function waitForServer(child,url) {
  await once(child,'spawn')
  for (let i=0;i<160;i++) {
    assert.equal(child.exitCode,null,'fixture service exited')
    if (await fetch(url,{signal:AbortSignal.timeout(3000)}).then(r=>r.ok).catch(()=>false)) return
    await delay(100)
  }
  throw new Error('Fixture did not start at '+url)
}

async function stop(child) {
  if (!child?.pid || child.exitCode!==null || child.signalCode!==null) return
  const exited = once(child,'exit')
  child.kill('SIGTERM')
  await exited
}

const townRoot = join(root,'.moonsuite/products/moontown')
async function testReportFromDesk(browser,host) {
  const page = await browser.newPage({viewport:{width:1280,height:780}})
  page.setDefaultTimeout(45000)
  const report = join(book,'wiki/周报.md')
  const attendance = join(book,'raw/december/报名与到场.csv')
  const original = '# 开放日周报\n\n两场活动共报名 32 人，到场 27 人。\n\n材料费 450 元。\n'
  const figures = '场次,报名,到场\n上午,16,13\n下午,16,15\n'
  await mkdir(dirname(attendance),{recursive:true})
  await writeFile(report,original)
  await writeFile(attendance,figures)
  await writeFile(join(book,'raw/预算.tsv'),'类别\t金额\n印刷\t315\n名牌\t100\n')
  const view = page.locator('.work-versions')
  const row = text => page.locator('.desk-file-row').filter({hasText:text}).first()
  const check = value => page.locator('button.work-number').filter({hasText:new RegExp('^'+value+'$')}).first().click()
  const choose = name => view.locator('.version-file').filter({hasText:name}).click()
  const close = async () => {
    await page.keyboard.press('Escape')
    await view.waitFor({state:'detached'})
  }
  const save = async () => {
    await view.locator('.version-changes .primary-button').click()
    await view.locator('details.version-rule summary').waitFor()
  }
  try {
    await page.goto(host+'/?workspace=book-weekly&locale=zh-Hans&activity=desk')
    await row('知识库').dblclick()
    await row('周报.md').dblclick()
    await check('27')
    await choose('原始资料')
    await choose('december')
    await choose('报名与到场.csv')
    const column = view.locator('select[aria-label="列"]')
    assert.equal(await column.inputValue(),'')
    assert.equal(await view.locator('.version-changes .primary-button').count(),0)
    await column.selectOption({label:'到场'})
    assert.match(await view.locator('.version-changes textarea').inputValue(),/报名 32 人，到场 28 人/)
    await screenshot(page,'attendance')
    await save()
    await close()
    await check('450')
    await choose('原始资料')
    await page.setViewportSize({width:390,height:812})
    await screenshot(page,'browse-tables')
    await choose('预算.tsv')
    assert.equal(await view.locator('.version-evidence').count(),0)
    assert.equal(await view.locator('.version-changes textarea').inputValue(),'材料费 415 元。')
    assert.ok(await view.evaluate(n=>n.scrollWidth <= n.clientWidth))
    await save()
    const expected = original.replace('27','28').replace('450','415')
    const [file] = await Promise.all([page.waitForEvent('download'),
      view.locator('button[aria-label="导出所选版本"]').click()])
    assert.equal(file.suggestedFilename(),'周报.md')
    assert.equal(await readFile(await file.path(),'utf8'),expected)
    assert.equal(await readFile(report,'utf8'),expected)
    // An export tooltip can take the first Escape. Exercise the narrow drawer's
    // close button here and keep keyboard dismissal coverage on the first edit.
    await page.getByTestId('document-toolbox').getByRole('button',{name:'关闭文档工具'}).click()
    await view.waitFor({state:'detached'})
    await page.setViewportSize({width:1280,height:780})
    await writeFile(attendance,figures.replace('15','14'))
    await page.reload()
    await check('28')
    await view.locator('.version-evidence').getByText('28 → 27',{exact:true}).waitFor()
    assert.equal(await column.inputValue(),'2')
    await view.locator('select[aria-label="待核对的数字"]').selectOption({index:0})
    await view.locator('.version-file').first().waitFor()
    assert.equal(await view.locator('.version-evidence').count(),0)
    assert.equal(await view.locator('.version-changes .primary-button').count(),0)
    console.log('Verified Desk → report → CSV and TSV revisions → export → reopen → changed source.')
  } catch (error) {
    await screenshot(page,'failed-from-desk')
    throw error
  } finally { await page.close() }
}

async function testWordFromDesk(browser,host) {
  const file = join(book,'wiki/会议纪要.docx')
  const bytes = await readFile(new URL('../ui/rabbita-desk/fixtures/moonleaf/sample.docx',import.meta.url))
  await writeFile(file,bytes)
  const page = await browser.newPage({viewport:{width:1280,height:780}})
  page.setDefaultTimeout(45000)
  const errors = []
  page.on('pageerror',e=>errors.push(e.message))
  const row = text => page.locator('.desk-file-row').filter({hasText:text}).first()
  const word = page.getByTestId('wiki-docx-document')
  const heading = word.locator('[data-paragraph="0"]')
  const editable = word.locator('[data-paragraph="0"][contenteditable="plaintext-only"]')
  const edit = page.getByTestId('wiki-edit-office')
  const save = page.getByTestId('wiki-docx-save')
  const prefix = async text => {
    await edit.click()
    // Type into the existing paragraph, keeping the read-only footnote in place.
    await editable.press(process.platform === 'darwin' ? 'Meta+ArrowLeft' : 'Home')
    await editable.pressSequentially(text)
    await page.locator('[data-testid="wiki-docx-save"]:enabled').waitFor()
    assert.equal(await heading.textContent(),text+'你好 MoonLeaf1')
  }
  const verify = async title => {
    await word.locator('mfrac').waitFor()
    assert.equal(await heading.textContent(),title+'1')
    assert.equal(await heading.locator('sup').textContent(),'1')
    assert.equal(await word.locator('mfrac').textContent(),'12')
    assert.equal(await word.locator('ol li').textContent(),'Note')
    await word.getByAltText('Cropped equation figure').waitFor()
  }
  try {
    await page.goto(host+'/?workspace=book-weekly&locale=zh-Hans&activity=desk')
    await row('知识库').dblclick()
    await row('会议纪要.docx').dblclick()
    await verify('你好 MoonLeaf')
    await prefix('Draft ')
    await page.getByTestId('wiki-docx-cancel').click()
    await edit.waitFor()
    await verify('你好 MoonLeaf')
    assert.deepEqual(await readFile(file),bytes)
    await prefix('Q4 ')
    await save.click()
    await edit.waitFor()
    await page.reload()
    await verify('Q4 你好 MoonLeaf')
    await screenshot(page,'word')
    assert.deepEqual(errors,[])
    console.log('Verified Desk → Word → cancel → save → reopen with footnote, equation and figure.')
  } catch (error) {
    await screenshot(page,'word-failure')
    throw error
  } finally { await page.close() }
}

async function testPackRecovery(browser,host) {
  const page = await browser.newPage({viewport:{width:900,height:650}})
  page.setDefaultTimeout(30000)
  const app = {pack_id:'sample',display_name:'Review',version:'1.0',description:'',kind:'DomainPack',
    area_id:'legal.review',area_category:'legal',area_label:'Legal',status:'configuration_invalid',
    configuration_message:'The pack service identity does not match this workspace and active version.',
    launch_url:'',entrypoint_count:1,workflow_count:1,tool_count:0}
  let state = 'offline'
  let requests = 0
  await page.route('**/api/desktop/pack-apps', route=>{
    requests++
    if (state==='offline') return route.fulfill({status:503,json:{error:'off'}})
    const ready = state==='ready'
    const apps = ready ? [{...app,status:'configured',configuration_message:'Ready to open',launch_url:'/pack-apps/sample/'}] : [app]
    return route.fulfill({json:{app_count:1,configured_count:ready?1:0,apps}})
  })
  await page.route('**/pack-apps/sample/',r=>r.fulfill({contentType:'text/html',body:'<h1>Review</h1>'}))
  try {
    await page.goto(host+'/?workspace=book-weekly&locale=zh-Hans&activity=packs')
    const packs = page.locator('.pack-home-main')
    await packs.getByText('应用包加载失败。',{exact:true}).waitFor()
    assert.doesNotMatch(await packs.innerText(),/尚未安装/)
    state='blocked'
    await packs.getByRole('button',{name:'重试',exact:true}).click()
    const card = packs.locator('.pack-product-card')
    await card.getByText('法律',{exact:true}).waitFor()
    assert.equal(await card.locator('h2').textContent(),'Review')
    assert.equal(await card.locator('a,button:disabled').count(),0)
    await card.getByRole('button',{name:'Review 的详情：配置异常'}).click()
    const inspector = packs.locator('.pack-inspector')
    await inspector.locator('summary').filter({hasText:'技术详情'}).click()
    assert.doesNotMatch(await inspector.innerText(),/service identity|Configuration issue/)
    await screenshot(page,'pack-recovery')
    state='ready'
    const before = requests
    await inspector.locator('[data-testid=pack-recheck]').click()
    await inspector.getByRole('link',{name:'打开 Review'}).click()
    const back = page.locator('.pack-app-workspace button').first()
    await back.waitFor()
    assert.equal(await packs.evaluate(n=>n.inert),true)
    assert.equal(await back.evaluate(n=>n===document.activeElement),true)
    await back.click()
    assert.equal(await packs.evaluate(n=>n.inert),false)
    assert.equal(await page.locator('.pack-app-workspace').count(),0)
    assert.equal(await inspector.getByRole('link',{name:'打开 Review'}).evaluate(n=>n===document.activeElement),true)
    assert.equal(requests,before+1)
    console.log('Verified simulated Pack failure, local retry, identity error, ready, launch and return.')
  } catch(error) {
    await screenshot(page,'failed-pack')
    throw error
  } finally {await page.close()}
}

async function testSchedule(browser,host) {
  // The clock is disabled. Only this temporary owner's terminal observations
  // are simulated. Creation, queueing, retrieval and deletion use its API.
  const stateFile = join(townRoot,'code-schedules/state.json')
  const endpoint = host+'/api/mooncode/schedules'
  const post = async body => {
    const reply = await fetch(endpoint,{method:'POST',headers:{origin:host,'content-type':'application/json'},
      body:JSON.stringify(body)})
    assert.equal(reply.status,200,await reply.text())
  }
  const id='weekly-proof'
  const start=Math.floor(Date.now()/1000)+2
  const observe = async (index,status)=>{
    const state=JSON.parse(await readFile(stateFile,'utf8'))
    const schedule=state.schedules.find(s=>s.id===id)
    assert.ok(schedule)
    Object.assign(schedule,{last_status:status,last_command_id:'code-schedule-'+id+'-'+(start+index),
      last_finished_at:String(start+index)})
    state.revision++
    await writeFile(stateFile,JSON.stringify(state))
    const payload=await (await fetch(endpoint)).json()
    const result=payload.schedules.find(s=>s.id===id)
    assert.equal(result.task_receipts.length,index+1)
    assert.equal(result.task_binding.conversationId,'report-demo')
  }
  const title='每周签到报告'
  await post({action:'create',id,book_id:'book-weekly',title,
    task_binding:{workspaceId:'book-weekly',conversationId:'report-demo',title,
      outputPaths:['wiki/weekly.md'],sourcePaths:['raw/attendance.csv']},
    prompt:'Update wiki/weekly.md',model:'moongate/deepseek-v4.1-flash',interval_seconds:604800,
    next_due_at:start+86400,repeat:true,recurrence:'weekly',timezone:'Asia/Shanghai'})
  try {
    await observe(0,'done')
    for (let i=1;i<=8;i++) await observe(i,'failed')
    const page=await browser.newPage({viewport:{width:1280,height:780}})
    page.setDefaultTimeout(45000)
    await page.goto(host+'/?workspace=book-weekly&locale=zh-Hans&activity=desk')
    const pending=page.locator('.desk-current-work .needs-attention')
    await pending.first().waitFor()
    assert.equal(await pending.count(),1)
    await pending.click()
    const detail=page.locator('.result-work-detail')
    await detail.waitFor()
    assert.equal(await detail.locator('details p').count(),9)
    await screenshot(page,'recovery')
    await detail.locator('button').filter({hasText:'wiki/weekly.md'}).first().click()
    await page.locator('.work-versions pre').filter({hasText:'28'}).first().waitFor()
    assert.ok(await page.locator('.work-versions select').first().inputValue())
    await page.keyboard.press('Escape')
    await detail.waitFor()
    const response=page.waitForResponse(r=>r.url()===endpoint&&r.request().method()==='POST')
    await detail.locator('button.primary-button').click()
    assert.ok((await response).ok())
    await detail.getByText('排队中',{exact:true}).first().waitFor()
    assert.equal(await detail.locator('button.primary-button:not(:disabled)').count(),0)
    await observe(9,'done')
    const read=page.waitForResponse(r=>r.url().startsWith(endpoint)&&r.request().method()==='GET')
    await page.reload()
    assert.ok((await read).ok())
    await page.locator('.desk-current-work').getByText(title,{exact:false}).first().waitFor()
    assert.equal(await pending.count(),0)
    console.log('Verified eight failures, one alert, previous report, real enqueue and simulated recovery.')
  } finally { await post({action:'delete',id}) }
}

async function testResumedNavigation(page) {
  const desk = page.getByTestId('mode-desk').filter({visible:true})
  const recent = page.locator('.desk-current-work button[title="main.tex"]')
  const preview = page.locator('.moonstem-preview canvas').first()
  // Repeat with unchanged recents. Previously Code's keyed session list
  // reused Desk's list host and left an empty host with a valid cache key.
  for (let i=0;i<3;i++) {
    await desk.click()
    await recent.waitFor()
    const list = await page.getByTestId('desk-current-work').elementHandle()
    await recent.click()
    await preview.waitFor()
    assert.equal(await list.evaluate(n=>n.isConnected),false)
    await list.dispose()
  }

  // Reproduce a suspended native frame after the editor has already mounted.
  // Locator actionability itself waits for frames, so use the actual DOM
  // button's click and timer polling only during this fault injection.
  await page.evaluate(() => {
    const pending = new Map()
    const request = window.requestAnimationFrame, cancel = window.cancelAnimationFrame
    let id = 0
    window.requestAnimationFrame = fn => { pending.set(--id,fn); return id }
    window.cancelAnimationFrame = key => { if (!pending.delete(key)) cancel.call(window,key) }
    window.restoreFrames = () => {
      window.requestAnimationFrame = request
      window.cancelAnimationFrame = cancel
      delete document.hidden
      document.dispatchEvent(new Event('visibilitychange'))
      for (const fn of pending.values()) window.requestAnimationFrame(fn)
      delete window.restoreFrames
    }
  })
  try {
    // Deliver input before WebKit has reported the resumed window as visible.
    await page.evaluate(() => {
      Object.defineProperty(document,'hidden',{configurable:true,value:true})
      document.dispatchEvent(new Event('visibilitychange'))
      document.querySelector('.title-bar [data-testid="mode-packs"]').click()
    })
    const selected = (mode,activity) => page.waitForFunction(([mode,activity]) =>
      new URL(location.href).searchParams.get('activity') === activity &&
      document.querySelector('.title-bar [aria-current="page"]')?.dataset.testid === mode &&
      !document.querySelector('.moonstem-preview canvas'),
    [mode,activity],{polling:40,timeout:5000})
    await selected('mode-packs','packs')
    await page.evaluate(() => document.querySelector('.title-bar [data-testid="mode-packs"]').focus())
    await page.keyboard.press('Meta+1')
    await selected('mode-desk','home')
    await recent.evaluate(button=>button.click())
    await page.waitForFunction(() => {
      const editor = document.querySelector('[data-testid="source-editor-input"]')
      return new URL(location.href).searchParams.get('activity') === 'code' &&
        editor?.selectionStart === 15 && editor.selectionEnd === 23 &&
        document.querySelector('.moonstem-preview canvas')?.width > 0
    },undefined,{polling:40,timeout:8000})
  } finally {
    await page.evaluate(()=>window.restoreFrames())
  }
  await preview.waitFor()
}

async function testCode(browser,host) {
  const url=host+'/api/workspaces/book-weekly/latex/build?path=main.tex'
  const reply=await fetch(url,{method:'POST',headers:{origin:host,'content-type':'application/json'}})
  if (!reply.ok) throw new Error('TeX build failed '+reply.status+' '+(await reply.text()).slice(0,240))
  const compiled = Buffer.from(await reply.arrayBuffer())
  assert.equal(compiled.subarray(0,5).toString(),'%PDF-')
  const page=await browser.newPage({viewport:{width:1280,height:780}})
  page.setDefaultTimeout(45000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(host+'/?activity=code&workspace=book-weekly&locale=zh-Hans&path=main.tex')
  const editor=page.locator('[data-testid=source-editor-input]')
  await page.locator('.moonstem-preview canvas').first().waitFor()
  const source=await editor.boundingBox()
  const pdf=await page.locator('.moonstem-preview').first().boundingBox()
  assert.ok(source && pdf && source.x+source.width<=pdf.x && Math.abs(source.y-pdf.y)<=3)
  await screenshot(page,'tex')
  await editor.focus()
  await editor.evaluate(n=>{
    n.setSelectionRange(15,23)
    n.dispatchEvent(new Event('select',{bubbles:true}))
  })
  await page.waitForFunction(()=>Object.keys(localStorage).some(k=>k.includes('position:') &&
    JSON.parse(localStorage[k]).start===15 && JSON.parse(localStorage[k]).end===23))
  await page.locator('.title-bar').getByText('桌面',{exact:true}).first().click()
  await page.locator('.desk-current-work button[title="main.tex"]').click()
  await page.waitForFunction(()=>{
    const n=document.querySelector('[data-testid=source-editor-input]')
    return n?.selectionStart===15 && n.selectionEnd===23
  })
  await page.locator('.moonstem-preview canvas').first().waitFor()
  const [download] = await Promise.all([page.waitForEvent('download'),
    page.locator('.moonstem-preview a[download="main.pdf"]').click()])
  assert.equal(download.suggestedFilename(),'main.pdf')
  assert.deepEqual(await readFile(await download.path()),compiled)
  await testResumedNavigation(page)
  await page.getByTestId('mode-packs').filter({visible:true}).click()
  await page.waitForURL(url=>url.searchParams.get('activity')==='packs')
  await page.locator('.title-bar [data-testid="mode-packs"][aria-current="page"]:visible').waitFor()
  assert.deepEqual(errors,[])
  console.log('Verified TeX, PDF download, repeated returns and keyboard navigation with frames paused through selection and preview recovery.')
}

let child, town, browser
try {
  for (const name of ['weekly','other']) {
    const dir = join(root,'books',name)
    await mkdir(join(dir,'wiki'),{recursive:true})
    await writeFile(join(dir,'book.json'),JSON.stringify({name}))
  }
  await mkdir(join(book,'raw'))
  await writeFile(csv,source)
  await writeFile(path,original)
  await writeFile(join(book,'wiki/reading.md'),Array.from({length:100},(_,i)=>
    '## Section ' + i + '\n\nStudy paragraph.').join('\n\n'))
  if (townCheckout) {
    const dir=resolve(townCheckout)
    const bind='127.0.0.1:'+await unusedPort()
    const service='http://'+bind
    await mkdir(townRoot,{recursive:true})
    const pack = join(root,'townpack')
    await mkdir(pack)
    await writeFile(join(pack,'pack.json'),JSON.stringify({id:'moontown',version:'0.1.0',app_entrypoints:[{path:'/index.html'}]}))
    await mkdir(join(root,'.moonsuite/packs/active'),{recursive:true})
    await writeFile(join(root,'.moonsuite/packs/active/moontown.json'),JSON.stringify({
      pack_id:'moontown',installed_root:pack,version:'0.1.0'}))
    await mkdir(join(root,'.moonsuite/pack-apps'),{recursive:true})
    await writeFile(join(root,'.moonsuite/pack-apps/moontown.json'),JSON.stringify({
      contract:'moonsuite.pack-app-runtime.v1',pack_id:'moontown',app_url:service+'/index.html',service_url:service}))
    await writeFile(join(townRoot,'moonbooks.json'),JSON.stringify([{id:'weekly',name:'weekly',purpose:'Test',
      workspace_root:book,memory_scope:'BookPrivate',tags:[],skills:[]}]))
    town=spawn(join(dir,'_build/native/release/build/vectie/moontown/cmd/desktop_server/desktop_server.exe'),[],{
      env:{...isolated,MOONTOWN_SUITE_ROOT:root,MOONTOWN_DESKTOP_BIND:bind,MOONTOWN_DESKTOP_SCHEDULES:'0',
        MOONTOWN_DESKTOP_STATIC_ROOT:join(dir,'src/ui/rabbita-town/dist'),
        MOONTOWN_OPERATOR_POLICY_PATH:join(dir,'assets/templates/operator-request-policy.json')},
      stdio:['ignore','ignore','inherit']})
    await waitForServer(town,service+'/api/contract')
  }
  const macos=dirname(resolve(binary))
  const tex=await access(join(macos,'moonstem')).then(()=>true,()=>false)
  if (tex) {
    Object.assign(isolated,{
      MOONSTEM_BIN:await realpath(join(macos,'moonstem')),
      MOONSTEM_TECTONIC:await realpath(join(macos,'tectonic')),
      MOONSTEM_TEXLIVE_ROOT:await realpath(join(macos,'../Resources/moonstem/texlive')),
    })
    await writeFile(join(book,'main.tex'),'\\documentclass{article}\n\\begin{document}\nMoonDesk test.\\end{document}\n')
  }
  const port = await unusedPort()
  const host = 'http://127.0.0.1:' + port
  child = spawn(resolve(binary),['serve',root,'--ui',resolve(ui),'--host','127.0.0.1','--port',port], {
    env:isolated,stdio:['ignore','ignore','inherit'],
  })
  await waitForServer(child,host+'/api/workspaces')
  browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined})
  const page = await browser.newPage({viewport:{width:1280,height:780}})
  page.setDefaultTimeout(45000)
  const errors = []
  page.on('pageerror',e=>errors.push(e.message))
  const conversations = host+'/api/document-conversations'
  const seed = await fetch(conversations, {
    method:'POST',headers:{origin:host,'content-type':'application/json'},
    body:JSON.stringify({workspace_id:'book-weekly',conversation_id:'report-demo',document_path:'wiki/weekly.md',
      title:'每周签到报告',entries:[{role:'user',content:'核对这周的到场人数。'},{role:'assistant',content:'本周到场 28 人。'}]}),
  })
  assert.ok(seed.ok,'seed an existing conversation')
  const writes = []
  page.on('request',r=>{if (r.url()===conversations && r.method()==='POST') writes.push(r.url())})
  const open = file=>page.goto(host+'/?workspace=book-weekly&activity=pages&locale=zh-Hans&path=wiki%2F'+file)
  const prefs = async name=>(await (await fetch(host+'/api/preferences/agent-memory?workspace_id=book-'+name)).json()).preferences
  await open('weekly.md')
  await page.locator('.workspace-answer-actions').getByText('用于文档',{exact:true}).first().waitFor()
    .catch(async error=>{
      console.error('Report view', (await page.locator('body').innerText()).slice(0,340), errors)
      await screenshot(page,'failed-report')
      throw error
    })
  // Warm navigation can deliver the task state before the chat subtree.
  for (let i=0;i<3;i++) {
    await page.reload()
    await page.locator('.workspace-answer-actions button[aria-label="复制回答为 Markdown"]').first().waitFor()
    await page.waitForTimeout(600) // longer than the conversation write debounce
    assert.equal(writes.length,0,'reopening the report must never save a transient empty turn')
  }
  const saved = await (await fetch(conversations+'?workspace_id=book-weekly')).json()
  const existing = saved.conversations.find(t=>t.conversation_id==='report-demo')
  assert.equal(existing.revision,1)
  assert.equal(existing.entries.length,2)
  assert.equal(await page.locator('.wiki-chat-speaker').first().textContent(),'你')
  const view = page.locator('.work-versions')
  await page.locator('button.work-number').filter({hasText:'32'}).first().click()
  const table = view.locator('input[aria-label="来源表格"]')
  await table.fill('raw/attendance.csv')
  await table.press('Enter')
  const save = view.locator('.version-changes .primary-button')
  await save.waitFor()
  await screenshot(page,'report')
  await page.setViewportSize({width:390,height:812})
  await page.waitForFunction(()=>innerWidth===390)
  assert.ok(await view.evaluate(n=>n.scrollWidth<=n.clientWidth))
  await screenshot(page,'report-narrow')
  assert.equal(writes.length,0,'restoring a thread and opening evidence must not rewrite the conversation')
  await save.click()
  await view.locator('details.version-rule summary').click()
  assert.match(await readFile(path,'utf8'),/28/)
  const form = view.locator('form.version-rule')
  await form.locator('input').fill('签到人数')
  await form.locator('textarea').fill('周报中仅统计实际签到人数。')
  assert.equal((await prefs('weekly')).length,0)
  await form.locator('button[type=submit]').click()
  await view.locator('.version-rule strong').waitFor()
  const [item] = await prefs('weekly')
  assert.ok(item.source.version_id)
  assert.equal(item.source.path,'wiki/weekly.md')
  assert.equal((await prefs('other')).length,0)
  await view.locator('.version-rule button').click()
  await view.getByText('已撤回规则').waitFor()
  assert.equal((await prefs('weekly')).length,0)
  await page.keyboard.press('Escape')
  await view.waitFor({state:'detached'})
  await page.setViewportSize({width:1280,height:780})
  await writeFile(csv,source.replace('15','14'))
  await open('weekly.md')
  await page.locator('button.work-number').filter({hasText:'28'}).first().click()
  await view.locator('.version-evidence').getByText('28 → 27',{exact:true}).waitFor()
  await view.locator('select[aria-label="已保存版本"]').selectOption({index:2})
  await view.locator('pre').filter({hasText:'32'}).first().waitFor()
  assert.match(await view.locator('del').first().textContent(),/32/)
  assert.match(await view.locator('ins').first().textContent(),/28/)
  const [download] = await Promise.all([page.waitForEvent('download'),
    view.locator('button[aria-label="导出所选版本"]').click()])
  assert.equal(download.suggestedFilename(),'weekly.md')
  assert.equal(await readFile(await download.path(),'utf8'),original)
  console.log('Verified narrow layout, revision, scoped rule, undo, stale source and original export.')
  await open('reading.md')
  const preview = page.locator('.work-document-preview')
  await page.waitForFunction(()=>document.querySelector('.work-document-preview')?.scrollHeight>2500)
  await preview.evaluate(n=>n.scrollTop=1533)
  await page.waitForFunction(()=>Object.keys(localStorage).some(k=>k.startsWith('moondesk.reading:') &&
    k.includes('reading.md') && JSON.parse(localStorage[k]).top===1533))
  await page.locator('.title-bar').getByText('桌面',{exact:true}).first().click()
  await page.locator('.desk-current-work button[title="wiki/reading.md"]').click()
  const restored = ()=>page.waitForFunction(()=>document.querySelector('.work-document-preview')?.scrollTop===1533)
  await restored()
  await page.reload()
  await restored()
  assert.equal(await page.locator('.work-save-conflict').count(),0)
  assert.deepEqual(errors,[])
  console.log('Verified return from Desk and reload at the same position.')
  await testReportFromDesk(browser,host)
  await testWordFromDesk(browser,host)
  await testPackRecovery(browser,host)
  if (townCheckout) await testSchedule(browser,host)
  if (tex) await testCode(browser,host)
} finally {
  await browser?.close()
  await stop(child)
  await stop(town)
  await rm(root,{recursive:true,force:true})
}
