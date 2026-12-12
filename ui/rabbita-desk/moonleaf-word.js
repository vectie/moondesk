import { uiText } from './ui-locale.js'

// The original package stays on the native Office save path. The worker
// accepts archive bytes and returns only MoonLeaf's bounded display scene.
export async function readWord(bytes, signal) {
  if (!bytes.byteLength || bytes.byteLength > 64 * 1024 * 1024) throw Error('Word input limit')
  signal?.throwIfAborted()
  const worker = new Worker(new URL('./moonleaf-word-worker.js', import.meta.url), {type:'module'})
  let timer, abort
  try {
    const result = await new Promise((resolve, reject) => {
      timer = setTimeout(() => reject(Error('Word preview timed out')), 30000)
      abort = () => reject(signal.reason)
      signal?.addEventListener('abort', abort, {once:true})
      worker.onerror = () => reject(Error('Word preview failed'))
      worker.onmessage = ({data}) => resolve(data)
      worker.postMessage(bytes, [bytes])
    })
    return JSON.parse(result)
  } finally {
    worker.terminate()
    clearTimeout(timer)
    signal?.removeEventListener('abort',abort)
  }
}

const hex = color => /^[0-9a-f]{6}$/i.test(color) ? '#' + color : ''
const length = value => Number.isFinite(value) ? Math.max(-7200,Math.min(7200,value/20)) + 'pt' : ''
const element = tag => document.createElement(tag)

function applyStyle(node, item) {
  const s = node.style
  if (item.kind === 'paragraph') {
    if (['left','center','right','both','justify','start','end'].includes(item.align))
      s.textAlign = item.align === 'both' ? 'justify' : item.align
    s.marginTop = length(item.before)
    s.marginBottom = length(item.after)
    s.marginLeft = length(item.left)
    s.marginRight = length(item.right)
    s.textIndent = length(item.hanging ? -item.hanging : item.first)
    if (item.line > 0) s.lineHeight = ['exact','atLeast'].includes(item.rule) ?
      length(item.line) : String(Math.min(10,item.line/240))
    return
  }
  if (item.bold) s.fontWeight = 'bold'
  if (item.italic) s.fontStyle = 'italic'
  if (item.underline || item.strike)
    s.textDecoration = [item.underline && 'underline', item.strike && 'line-through'].filter(Boolean).join(' ')
  if (item.size > 0 && item.size <= 800) s.fontSize = item.size/2 + 'pt'
  const fonts = [item.font,item.east].filter(f=>f && !/["'\\;{}\n\r]/.test(f)).map(f=>'"'+f+'"')
  if (fonts.length) s.fontFamily = [...fonts,'serif'].join(',')
  s.color = hex(item.color)
  s.backgroundColor = /^[a-z]{3,24}$/i.test(item.highlight || '') && item.highlight !== 'none'
    ? item.highlight : hex(item.shade)
}

function mathNode(tag, ...children) {
  const el = document.createElementNS('http://www.w3.org/1998/Math/MathML',tag)
  el.append(...children)
  return el
}

function formula(node) {
  const parts = node.children || []
  const field = name => {
    const part = parts.find(p=>p.kind===name)
    return part ? formula(part) : mathNode('mrow')
  }
  const op = text => mathNode('mo',text)
  switch (node.kind) {
    case 'text': return mathNode(/^\d+$/.test(node.text)?'mn':/^\p{L}$/u.test(node.text)?'mi':'mtext',node.text)
    case 'f': return mathNode('mfrac',field('num'),field('den'))
    case 'sSup': return mathNode('msup',field('e'),field('sup'))
    case 'sSub': return mathNode('msub',field('e'),field('sub'))
    case 'sSubSup': return mathNode('msubsup',field('e'),field('sub'),field('sup'))
    case 'rad': return parts.some(p=>p.kind==='deg' && p.children.length)
      ? mathNode('mroot',field('e'),field('deg')) : mathNode('msqrt',field('e'))
    case 'acc': return mathNode('mover',field('e'),op(node.operator || '^'))
    case 'bar': return mathNode('mover',field('e'),op('¯'))
    case 'd': return mathNode('mrow',op(node.open ?? '('),...parts.map(formula),op(node.close ?? ')'))
    case 'm': return mathNode('mtable',...parts.map(formula))
    case 'mr': return mathNode('mtr',...parts.map(p=>mathNode('mtd',formula(p))))
    case 'nary': return mathNode('mrow',mathNode('munderover',op(node.operator || '∫'),field('sub'),field('sup')),field('e'))
    case 'limLow': return mathNode('munder',field('e'),field('lim'))
    case 'limUpp': return mathNode('mover',field('e'),field('lim'))
    default: return mathNode('mrow',...parts.map(formula))
  }
}

function counter(value,format) {
  if (format==='decimalZero') return String(value).padStart(2,'0')
  if (format==='upperLetter' || format==='lowerLetter') {
    let text=''
    for (let n=value; n>0; n=Math.floor((n-1)/26))
      text=String.fromCharCode(65+(n-1)%26)+text
    return format==='upperLetter' ? text : text.toLowerCase()
  }
  if ((format==='upperRoman' || format==='lowerRoman') && value>0 && value<4000) {
    let text=''
    for (const [unit,symbol] of [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']]) {
      text+=symbol.repeat(Math.floor(value/unit))
      value%=unit
    }
    return format==='upperRoman' ? text : text.toLowerCase()
  }
  return String(value)
}

function nextLabel(lists, list) {
  const level = Math.max(0,Math.min(8,list.level))
  const counts = lists.get(list.id) || []
  lists.set(list.id,counts)
  counts.length = level+1
  counts[level] = {number:(counts[level]?.number ?? list.start-1) + 1, format:list.format}
  if (list.format === 'bullet') return /^[\uE000-\uF8FF]/.test(list.label) ? '•' : list.label
  if (list.format === 'none') return ''
  return list.label.replace(/%([1-9])/g,(_,id)=>{
    const entry=counts[Number(id)-1]
    return entry ? counter(entry.number,entry.format) : '1'
  })
}

function wordImage(item,src) {
  const img = element('img')
  img.alt = item.alt || ''
  img.loading = 'lazy'
  img.src = src
  if (item.width>0) img.width = Math.min(16384,Math.round(item.width/9525))
  if (item.height>0) img.height = Math.min(16384,Math.round(item.height/9525))
  if (!img.width || !img.height) return img
  const frame = element('span')
  const [left,top,right,bottom] = (item.crop || [0,0,0,0]).map(v=>Math.max(-1,Math.min(1,v/100000)))
  const w=1-left-right, h=1-top-bottom
  if (w<0.001 || h<0.001) return img
  const rotate=Number.isFinite(item.rotation)?item.rotation/60000:0
  Object.assign(frame.style,{
    display:'inline-block', verticalAlign:'middle', position:'relative', overflow:'hidden',
    width:img.width+'px', maxWidth:'100%', aspectRatio:img.width+'/'+img.height,
    transform:'rotate('+rotate+'deg) scale('+(item.flipH?-1:1)+','+(item.flipV?-1:1)+')',
  })
  Object.assign(img.style,{
    position:'absolute', maxWidth:'none', width:100/w+'%', height:100/h+'%',
    left:-left*100/w+'%', top:-top*100/h+'%',
  })
  frame.append(img)
  return frame
}

export function renderWord(scene, body) {
  if (scene?.schema !== 'moonleaf.docx.display.v1' || !Array.isArray(scene.blocks))
    throw Error('Missing Word projection')
  const headings = [], lists = new Map(), references = new Map(), pictures = new Map()
  const section = element('section')
  section.className = 'docx'
  const article = element('article')
  section.append(article)
  body.append(section)

  function draw(container, children, note=false) {
    for (const item of children) {
      if (typeof item === 'string') { container.append(document.createTextNode(item)); continue }
      let node
      switch (item.kind) {
        case 'paragraph': {
          node = element('p')
          applyStyle(node,item)
          if (item.list) node.dataset.marker = nextLabel(lists,item.list)
          draw(node,item.children,note)
          if (!note) {
            node.dataset.wordIndex = String(item.index)
            if (Number.isInteger(item.outline) && item.outline >=0 && item.outline<9)
              headings.push({element:node,level:item.outline+1})
          }
          break
        }
        case 'run':
          node = element(item.vertical==='superscript'?'sup':item.vertical==='subscript'?'sub':'span')
          applyStyle(node,item)
          draw(node,item.children,note)
          break
        case 'link':
          node = element('a')
          if (/^(#|https?:\/\/|mailto:)/i.test(item.href)) node.setAttribute('href',item.href)
          draw(node,item.children,note)
          break
        case 'bookmark':
          node = element('span')
          if (item.name) node.id = item.name
          break
        case 'reference': {
          if (!references.has(item.key)) references.set(item.key,references.size+1)
          node = element('sup')
          node.dataset.wordField = 'true'
          node.contentEditable = 'false'
          node.title = uiText('Word reference (read-only)')
          const link = element('a')
          link.href = '#moonleaf-'+item.key
          link.textContent = String(references.get(item.key))
          node.append(link)
          break
        }
        case 'math':
          node = mathNode('math',formula(item.formula))
          break
        case 'table': {
          node = element('table')
          const total = item.columns.reduce((a,b)=>a+b,0)
          if (total>0) {
            const group = element('colgroup')
            for (const width of item.columns) {
              const col = element('col')
              col.style.width = width/total*100+'%'
              group.append(col)
            }
            node.append(group)
          }
          const merges = new Map()
          for (const row of item.children) {
            const tr = node.insertRow()
            let column = 0
            for (const cell of row.children) {
              if (cell.merge==='continue' && merges.has(column)) {
                merges.get(column).rowSpan++
              } else {
                const td = tr.insertCell()
                td.colSpan = Math.max(1,Math.min(1000,cell.span))
                td.style.backgroundColor = hex(cell.background)
                td.style.verticalAlign = cell.vertical==='center'?'middle':cell.vertical==='bottom'?'bottom':'top'
                if (cell.merge==='restart') merges.set(column,td)
                else merges.delete(column)
                draw(td,cell.children,note)
              }
              column += Math.max(1,cell.span)
            }
          }
          break
        }
        case 'image': {
          const picture = scene.images[item.source]
          if (!/^image\/(png|jpeg|bmp|gif|webp)$/.test(picture?.type)) throw Error('Unknown image type')
          if (!pictures.has(item.source)) pictures.set(item.source,'data:'+picture.type+';base64,'+picture.bytes)
          node = wordImage(item,pictures.get(item.source))
          break
        }
        case 'unavailable':
          node = element('span')
          node.dataset.wordField = 'true'
          node.contentEditable = 'false'
          node.textContent = item.alt || uiText('Image unavailable')
          break
        default: throw Error('Unsupported Word projection')
      }
      container.append(node)
    }
  }
  draw(article,scene.blocks)
  const notes = element('ol')
  for (const [key,number] of [...references]) {
    if (!Object.hasOwn(scene.notes,key)) continue
    const li = element('li')
    li.id = 'moonleaf-'+key
    li.value = number
    draw(li,scene.notes[key],true)
    notes.append(li)
  }
  if (notes.childNodes.length) section.append(notes)
  return headings
}
