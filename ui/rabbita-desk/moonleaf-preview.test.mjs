import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import {JSDOM} from 'jsdom'
import {renderWord} from './moonleaf-word.js'
import {matchDocxParagraphs,docxProseText} from './wiki-docx-runtime.js'
import {paintPage} from './moonleaf-pdf-canvas.js'
import {buildMoonStemPreview} from './moonstem-preview-runtime.js'
import {read_word} from './_build/js/release/build/vectie/moondesk-rabbita/docx_view/docx_view.js'
import {open_pdf,render_pdf} from './_build/js/release/build/vectie/moondesk-rabbita/pdf_view/pdf_view.js'

const fixture = filename => new Uint8Array(readFileSync(new URL('./fixtures/moonleaf/'+filename, import.meta.url)))

test('Word package is parsed by MoonLeaf and renders only typed content', () => {
  const scene = JSON.parse(read_word(fixture('sample.docx')))
  assert.equal(scene.schema,'moonleaf.docx.display.v1')
  assert.equal(scene.blocks[0].children[0].children[0],'你好 MoonLeaf')
  assert.equal(read_word(new Uint8Array([1,2,3])),'')
  const dom = new JSDOM('<div></div>')
  const previous = Object.getOwnPropertyDescriptor(globalThis,'document')
  Object.defineProperty(globalThis,'document',{configurable:true,value:dom.window.document})
  try {
    const node = document.querySelector('div')
    const headings = renderWord(scene,node)
    assert.equal(headings[0].level,2)
    assert.equal(headings[0].element.firstElementChild.style.fontWeight,'bold')
    assert.equal(headings[0].element.firstElementChild.style.fontSize,'16pt')
    assert.equal(node.querySelector('td').colSpan,2)
    assert.equal(node.querySelector('td').style.backgroundColor,'rgb(255, 0, 238)')
    assert.equal(node.querySelector('td').textContent,'<img src=x>')
    assert.equal(node.querySelector('td img'),null)
    assert.equal(node.querySelectorAll('img').length,1)
    const figure=node.querySelector('img')
    assert.match(figure.src,/^data:image\/png;base64,/)
    assert.equal(figure.alt,'Cropped equation figure')
    assert.equal(figure.style.width,'500%')
    assert.equal(figure.parentElement.style.overflow,'hidden')
    assert.deepEqual([...node.querySelectorAll('[data-marker]')].map(el=>el.dataset.marker),['IV.','IV.a)'])
    assert.ok(!node.textContent.includes('Hidden text'))
    assert.equal(node.querySelector('mfrac').textContent,'12')
    assert.equal(node.querySelector('ol').textContent,'Note')
    assert.equal(node.querySelector('sup').contentEditable,'false')
    assert.equal(docxProseText(headings[0].element),'你好 MoonLeaf')
    const indexed = matchDocxParagraphs(node.querySelectorAll('article p'),[
      {index:0,runs:[{text:'你好 MoonLeaf'}]},
      {index:3,runs:[{text:'<img src=x>'}]},
    ])
    assert.deepEqual([...indexed.keys()],[0])
  } finally {
    dom.window.close()
    if (previous) Object.defineProperty(globalThis,'document',previous)
    else delete globalThis.document
  }
})

test('XeLaTeX document with math and a table paints on demand and rejects stale and invalid pages',async () => {
  assert.equal(open_pdf(fixture('sample.pdf')),2)
  const first = JSON.parse(render_pdf(1))
  assert.equal(first.schema,'moonleaf.pdf.page.v1')
  assert.equal(first.number,1)
  assert.ok(first.paths.length>12, 'embedded TeX glyph paths available')
  assert.ok(first.paths.some(path=>path.includes('C')), 'CFF cubic outlines')
  const placed = first.ops.filter(op=>op[0]==='text').flatMap(op=>op.at(-1))
  const missing = placed.filter(g=>g[6].trim() && g[10]===-1)
  assert.deepEqual(missing.map(g=>g[6]), [])
  assert.equal(first.systemFonts,false)
  assert.ok(first.width>400 && first.height>600)
  const glyphs=[]
  const marks=[]
  const ctx = {
    save(){}, restore(){}, fillRect(){}, scale(){}, transform(){}, translate(){}, beginPath(){},
    moveTo(){}, lineTo(){}, closePath(){}, rect(){}, setLineDash(){}, clip(){},
    measureText(){return {width:50}},
    stroke(){ marks.push('stroke') }, fill(){ marks.push('fill') },
    fillText(value){glyphs.push(value)},
  }
  const draw = page => paintPage(page,{getContext:()=>ctx},1,new AbortController().signal)
  await draw(first)
  assert.match(glyphs.join(''),/MoonLeaf/)
  assert.ok(marks.length>0)
  glyphs.length=0
  await draw(JSON.parse(render_pdf(2)))
  assert.match(glyphs.join(''),/Second/)
  const previous = Object.getOwnPropertyDescriptor(globalThis,'Path2D')
  try {
    const paths=[]
    globalThis.Path2D = class { constructor(path){ paths.push(path) } }
    glyphs.length=0
    await draw(first)
    assert.deepEqual(glyphs,[])
    assert.ok(paths.length>12)
    assert.equal(new Set(paths).size,paths.length)
  } finally {
    if (previous) Object.defineProperty(globalThis,'Path2D',previous)
    else delete globalThis.Path2D
  }
  assert.equal(render_pdf(3),'')
  assert.equal(open_pdf(new Uint8Array([1,2,3])),0)
  assert.equal(render_pdf(1),'')
})

test('PDF toolbar navigates and zooms, retaining the last good preview and both downloads on failure',async () => {
  const dom = new JSDOM('<main data-workspace-id="one" data-source-path="folder/document.tex"><aside data-testid="moonstem-preview" hidden></aside></main>')
  const {window} = dom
  const previous = new Map()
  for (const key of ['document','window','MutationObserver','Worker']) {
    previous.set(key,Object.getOwnPropertyDescriptor(globalThis,key))
    Object.defineProperty(globalThis,key,{configurable:true,value:window[key]})
  }
  window.MoonSuiteI18n = {message:(key,args)=>args?.count?args.count+'/'+args.total:key}
  try {
    const surface = document.querySelector('main')
    const bytes = fixture('sample.pdf')
    const preview = content => buildMoonStemPreview(surface,new Response(content,{headers:{'Content-Type':'application/pdf'}}))
    // A disabled worker must leave the file accessible.
    await preview(bytes)
    const link = surface.querySelector('[role=status][data-error] a')
    assert.equal(link.download,'document.pdf')
    const url = link.href
    assert.deepEqual(new Uint8Array(await (await fetch(url)).arrayBuffer()),bytes)
    class Worker {
      postMessage(data,[port]) {
        port.postMessage(data instanceof Uint8Array ? open_pdf(data) : render_pdf(data))
        port.close()
      }
      terminate() {}
    }
    Object.defineProperty(globalThis,'Worker',{configurable:true,value:Worker})
    window.HTMLCanvasElement.prototype.getContext = () => ({
      save(){},restore(){},fillRect(){},scale(){},transform(){},translate(){},beginPath(){},
      moveTo(){},lineTo(){},closePath(){},rect(){},setLineDash(){},clip(){},
      measureText(){return {width:50}},stroke(){},fill(){},fillText(){},
    })
    await preview(bytes)
    await assert.rejects(fetch(url))
    const page = surface.querySelector('.moonstem-preview-page')
    const [previousPage,nextPage,zoom] = surface.querySelectorAll('.moonstem-preview-toolbar button')
    assert.equal(page.firstChild.getAttribute('aria-label'),'1/2')
    assert.ok(previousPage.disabled)
    assert.equal(nextPage.disabled,false)
    zoom.click()
    assert.ok(page.hasAttribute('data-actual-size'))
    zoom.click()
    assert.equal(page.hasAttribute('data-actual-size'),false)
    const changed = new Promise(resolve=>{
      const observer = new MutationObserver(()=>{observer.disconnect();resolve()})
      observer.observe(page,{childList:true})
    })
    nextPage.click()
    await changed
    assert.equal(page.firstChild.getAttribute('aria-label'),'2/2')
    assert.ok(nextPage.disabled)
    const previousURL = surface.querySelector('.moonstem-preview-toolbar a').href
    const invalid = new Uint8Array([1,2,3])
    await preview(invalid)
    assert.equal(page.firstChild.getAttribute('aria-label'),'2/2')
    const failed = surface.querySelector('[role=status][data-error] a').href
    assert.deepEqual(new Uint8Array(await (await fetch(failed)).arrayBuffer()),invalid)
    assert.deepEqual(new Uint8Array(await (await fetch(previousURL)).arrayBuffer()),bytes)
    surface.remove()
    await Promise.resolve()
    await assert.rejects(fetch(previousURL))
    await assert.rejects(fetch(failed))
  } finally {
    window.close()
    for (const [key,descriptor] of previous) {
      if (descriptor) Object.defineProperty(globalThis,key,descriptor)
      else delete globalThis[key]
    }
  }
})
