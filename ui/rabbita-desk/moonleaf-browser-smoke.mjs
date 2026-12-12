// Optional browser qualification, with Playwright supplied by the test host.
// Browser binaries and automation dependencies never enter the MoonDesk bundle.
import assert from 'node:assert/strict'
import { mkdirSync, readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { graphicsPDF } from './fixtures/moonleaf/graphics.mjs'

const { chromium } = createRequire(import.meta.url)('playwright')
const assets = new URL('./dist/assets/', import.meta.url)
const files = readdirSync(assets)
const output = new URL('./_build/leaf-check/', import.meta.url)
mkdirSync(output,{recursive:true})
const shot = name => fileURLToPath(new URL(name+'.png',output))

function asset(prefix, ext='js') {
  const found = files.filter(name => name.startsWith(prefix+'-') && name.endsWith('.'+ext))
  assert.equal(found.length,1,'expected one '+prefix+' chunk in dist')
  return '/assets/'+found[0]
}

// Exercise the actual production views, their import paths, and their Workers.
// Isolate them from the desktop boot sequence and the workspace API. The only
// entry point imported from the shell is Vite's dynamic-import preload helper.
const testHtml = `<!doctype html><html lang="en"><meta charset="UTF-8">
<link rel="stylesheet" href="${asset('index','css')}">
<style>body{margin:0;background:white;overflow:auto}main{width:820px;background:white}</style>
<main id="app">
  <div data-testid="wiki-docx-document" data-editing="false" data-source-url="/sample.docx">
    <pre data-docx-model hidden>[{"index":0,"runs":[{"text":"你好 MoonLeaf"}]},{"index":1,"runs":[{"text":"&lt;img src=x&gt;"}]}]</pre>
    <input data-docx-input hidden>
  </div>
  <div id="editor" data-workspace-id="offline" data-source-path="sample.tex">
    <div class="moonstem-preview" data-testid="moonstem-preview" hidden></div>
  </div>
</main>
<button id="truetype">TrueType</button>
<button id="graphics">Graphics</button>
<script type="module">
import { installWikiDocxRuntime } from '${asset('wiki-docx-runtime')}'
import { buildMoonStemPreview } from '${asset('moonstem-preview-runtime')}'
const labels = await (await fetch('/en-US.json')).json()
window.MoonSuiteI18n = {
  message: (key, args) => labels[key].replaceAll('{count}', args?.count).replaceAll('{total}', args?.total)
}
const countInk = canvas => {
  const pixels = canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data
  let red=0, black=0
  for(let i=0;i<pixels.length;i+=4) {
    if(pixels[i]>180 && pixels[i+1]<100 && pixels[i+2]<100) red++
    if(pixels[i]<100 && pixels[i+1]<100 && pixels[i+2]<100) black++
  }
  canvas.dataset.red=red
  canvas.dataset.black=black
  // Probe inside the enlarged inline bitmap, its dividing edge, the stencil
  // and each gradient. Coordinates use the generated PDF's 320x240 page.
  const probe=(x,y)=>{
    const offset=4*(Math.floor(y*canvas.height/240)*canvas.width+Math.floor(x*canvas.width/320))
    return Array.from(pixels.slice(offset,offset+3))
  }
  canvas.dataset.colors=JSON.stringify([[84,145],[86,145],[84,205],[86,205],[230,190],[235,140],[30,60],[235,63]].map(([x,y])=>probe(x,y)))
}
const editor=document.querySelector('#editor')
new MutationObserver(changes=>{
  for(const change of changes) for(const node of change.addedNodes)
    if(node instanceof HTMLCanvasElement) countInk(node)
}).observe(editor,{childList:true,subtree:true})
installWikiDocxRuntime()
await buildMoonStemPreview(editor,await fetch('/sample.pdf'))
for (const kind of ['truetype','graphics']) {
  document.getElementById(kind).onclick = async () => {
    await buildMoonStemPreview(editor,await fetch('/'+kind+'.pdf'))
    editor.dataset.complete=kind
  }
}
</script></html>`

test('isolated production Word and PDF views work offline with actual Chrome Workers', {timeout:60000}, async t=>{
  const browser = await chromium.launch({channel:'chrome', headless:true})
  t.after(()=>browser.close())
  t.diagnostic('Chrome '+browser.version())
  const context = await browser.newContext({offline:true,serviceWorkers:'block',viewport:{width:860,height:1360}})
  // Generate an independent PDF with the host browser's embedded TrueType
  // subsets. No font files are redistributed with the fixture.
  const printing=await context.newPage()
  await printing.setContent('<meta charset=utf-8><h1 style="font: bold 32px Arial">MoonLeaf — Café Ω</h1><p style="font: 24px Arial">Édition 2026 · ê ñ ö ß</p>')
  const truetype=await printing.pdf({width:'8in',height:'4in',printBackground:true})
  await printing.close()
  const unexpected = [], errors = [], workers = []
  const origin='https://moonleaf.invalid'
  const shell=asset('index')
  await context.route('**/*',route=>{
    const url=new URL(route.request().url())
    const path=url.pathname
    if(url.origin===origin) {
      if(path==='/') return route.fulfill({body:testHtml,contentType:'text/html'})
      if(path===shell) return route.fulfill({body:'export const _ = load => load()',contentType:'application/javascript'})
      if(path==='/sample.pdf'||path==='/sample.docx') return route.fulfill({
        body:readFileSync(new URL('./fixtures/moonleaf'+path,import.meta.url)),
        contentType:path.endsWith('.pdf')?'application/pdf':'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      })
      if(path==='/en-US.json') return route.fulfill({body:readFileSync(new URL('../../locales/en-US.json',import.meta.url)),contentType:'application/json'})
      if(path==='/truetype.pdf'||path==='/graphics.pdf')
        return route.fulfill({body:path==='/truetype.pdf'?truetype:Buffer.from(graphicsPDF()),contentType:'application/pdf'})
      if(path.startsWith('/assets/') && files.includes(path.slice(8)))
        return route.fulfill({path:fileURLToPath(new URL(path.slice(8),assets))})
    }
    unexpected.push(url.href)
    return route.abort()
  })
  const page=await context.newPage()
  page.setDefaultTimeout(10000)
  page.on('worker',worker=>workers.push(new URL(worker.url()).pathname))
  page.on('pageerror',error=>errors.push(error.message))
  page.on('console',msg=>{if(msg.type()==='error') errors.push(msg.text())})
  try {
    await page.goto(origin)
    const word=page.getByTestId('wiki-docx-document')
    await word.locator('mfrac').waitFor()
    assert.equal(await word.locator('[data-paragraph="0"]').textContent(),'你好 MoonLeaf1')
    assert.equal(await word.locator('td').textContent(),'<img src=x>')
    assert.equal(await word.locator('td img').count(),0)
    assert.equal(await word.locator('img').count(),1)
    const figure = word.getByAltText('Cropped equation figure')
    await figure.waitFor()
    assert.equal(await figure.getAttribute('width'),'172')
    assert.equal(await word.locator('[data-marker="IV.a)"]').textContent(),'Equation detail')
    assert.equal(await word.getByText('Hidden text').count(),0)
    assert.equal(await word.locator('mfrac').textContent(),'12')
    assert.equal(await word.locator('ol li').textContent(),'Note')
    assert.equal(await word.locator('sup').getAttribute('contenteditable'),'false')
    await word.screenshot({path:shot('moonleaf-docx')})
    const preview=page.getByTestId('moonstem-preview')
    const first=preview.locator('canvas[aria-label="Page 1 of 2"][data-red]')
    await first.waitFor()
    const red=Number(await first.getAttribute('data-red'))
    const black=Number(await first.getAttribute('data-black'))
    assert.ok(red>20 && black>2000)
    assert.equal(await first.getAttribute('data-system-fonts'),null)
    t.diagnostic('page 1 pixels, red '+red+', dark '+black)
    await preview.screenshot({path:shot('moonleaf-pdf')})
    await preview.getByRole('button',{name:'Actual size'}).click()
    await preview.getByRole('button',{name:'Fit to width'}).click()
    const next=preview.getByRole('button',{name:'Next page'})
    await next.click()
    const second=preview.locator('canvas[aria-label="Page 2 of 2"][data-black]')
    await second.waitFor()
    assert.ok(await next.isDisabled())
    assert.ok(Number(await second.getAttribute('data-black'))>1000)
    assert.equal(await second.getAttribute('data-red'),'0')
    await preview.screenshot({path:shot('moonleaf-pdf-2')})
    await preview.getByRole('button',{name:'Previous page'}).click()
    await first.waitFor()
    assert.equal(Number(await first.getAttribute('data-red')),red)
    assert.deepEqual(workers.sort(),[asset('moonleaf-pdf-worker'),asset('moonleaf-word-worker')].sort())
    for (const kind of ['truetype','graphics']) {
      await page.locator('#'+kind).click()
      await page.locator('#editor[data-complete="'+kind+'"]').waitFor()
      assert.equal(await preview.locator('[data-error]').count(),0)
      const canvas=preview.locator('canvas[aria-label="Page 1 of 1"][data-black]')
      await canvas.waitFor()
      assert.equal(await canvas.getAttribute('data-system-fonts'),null)
      if (kind==='truetype') assert.ok(Number(await canvas.getAttribute('data-black'))>2000)
      else {
        const colors=JSON.parse(await canvas.getAttribute('data-colors'))
        assert.deepEqual(colors.slice(0,4),[[255,0,0],[0,255,0],[0,0,255],[255,238,0]])
        assert.deepEqual(colors.slice(4,6),[[38,64,204],[255,255,255]])
        assert.ok(colors[6][0]>200 && colors[6][2]<60)
        assert.ok(colors[7][0]>240 && colors[7][2]<15)
      }
      await preview.screenshot({path:shot('moonleaf-'+kind)})
    }
    assert.deepEqual(errors,[])
    assert.deepEqual(unexpected,[])
  } finally {
    t.diagnostic(JSON.stringify({workers,unexpected,errors}))
    await context.close()
  }
})
