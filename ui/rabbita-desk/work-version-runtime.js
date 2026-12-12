import { uiText as t, uiLocale, userContent } from './ui-locale.js'
import { parseTaskCsv } from './specialist-task-csv.js'
import { iconMarkup, setIconButton } from './ui-icons.js'

const el = (tag, label = '', cls = '') => {
  const node = document.createElement(tag)
  if (cls) node.className = cls
  node.textContent = t(label)
  return node
}
const literal = (tag, value) => {
  const node = userContent(el(tag))
  node.textContent = value
  return node
}
const action = (label, click, icon) => {
  const button = el('button', label, 'secondary-button')
  button.type = 'button'
  if (icon) setIconButton(button, icon, t(label))
  button.onclick = click
  return button
}
const select = (label, entries) => {
  const input = el('select')
  input.setAttribute('aria-label', t(label))
  for (const [key, text] of entries) {
    const option = literal('option', text)
    option.value = key
    input.append(option)
  }
  return input
}
const stamp = version => new Date(Number(version.created_at)).toLocaleString(uiLocale())
const tablePath = path => /\.(csv|tsv)$/i.test(path)
const parse = (data,path) => parseTaskCsv(data, /\.tsv$/i.test(path) ? '\t' : ',')

// A receipt is for a particular number, not the entire document. Reuse an
// older receipt only if its original, unambiguous passage still exists.
function receiptForNumber(records, number, text) {
  return records.find(({proof}) => {
    if (!proof || proof.passage !== number.line || proof.value !== number.value) return false
    if (text.indexOf(proof.passage) !== text.lastIndexOf(proof.passage)) return false
    if (Number.isInteger(proof.offset)) return proof.offset === number.before.length
    return occurrences(number.line).filter(n => n.value === proof.value).length === 1
  })
}

// Load only the directory being viewed. Opening a report must never walk a book.
async function browseTables(panel, workspace, directory, choose, initial = false) {
  const location = el('div','','version-bar')
  const entries = el('div','','version-files')
  const navigate = path => browseTables(panel, workspace, path, choose)
  if (directory) {
    location.append(action('Up one folder', () => navigate(directory.split('/').slice(0,-1).join('/')), 'chevron-left'))
    location.append(literal('span',directory))
  } else location.append(el('span','Root folder'))
  const status = el('span','Loading…')
  status.setAttribute('role','status')
  entries.append(status)
  panel.replaceChildren(location,entries)
  const url = '/api/workspaces/' + encodeURIComponent(workspace) + '/entries?' + new URLSearchParams({path:directory})
  try {
    const response = await fetch(url)
    if (!response.ok) throw Error()
    const files = await response.json()
    if (entries.parentNode !== panel) return
    const items = files.filter(file => file.readable !== false &&
      (file.kind === 'Directory' || tablePath(file.path)))
    entries.replaceChildren()
    for (const file of items) {
      const folder = file.kind === 'Directory'
      const row = action('', () => folder ? navigate(file.path) : choose(file.path))
      row.className = 'version-file'
      row.innerHTML = iconMarkup(folder ? 'folder' : 'files')
      const name = file.path.split('/').pop()
      const section = !directory && folder && ['raw','wiki','inbox'].includes(name)
      row.append(section ? el('span',file.display_name) : literal('span',name))
      row.title = file.path
      row.dataset.i18nPreserve = 'title'
      entries.append(row)
    }
    if (!items.length) entries.append(el('span','No CSV or TSV files in this folder.'))
    // Focusing the back icon on entry immediately covers the first filename
    // with its tooltip. Start navigation on the first choice instead.
    if (!initial && !panel.hidden && !document.activeElement?.closest?.('input,textarea')) {
      (entries.querySelector('button') || location.querySelector('button'))?.focus()
    }
  } catch {
    status.textContent = t('Could not load this folder.')
    entries.replaceChildren(status,action('Retry',()=>navigate(directory)))
  }
}

export function occurrences(text, focus = {}) {
  const found = []
  let lineNumber = 1, cursor = 0
  for (const match of text.matchAll(/\d+(?:\.\d+)?/g)) {
    while (cursor < match.index) if (text[cursor++] === '\n') lineNumber++
    const at = match.index
    const start = text.lastIndexOf('\n',at) + 1
    const end = text.indexOf('\n',at)
    const line = text.slice(start,end < 0 ? undefined : end)
    const before = line.slice(0,at-start), after = line.slice(at-start+match[0].length)
    const exact = focus.context && line.includes(focus.context) && line.indexOf(focus.context) + focus.offset === at-start
    found.push({at, value:match[0], before, after, line, exact,
      label: `${lineNumber} · ${before.slice(-20)}【${match[0]}】${after.slice(0,20)}`})
  }
  return found
}

export function columnEvidence(table, column, row) {
  const rows = table.rows.filter(item => !row || item.number === row)
  const cells = rows.map(item => String(item.cells[column] ?? '').trim())
  if (!cells.length || cells.some(value => !/^[+-]?\d+(\.\d+)?$/.test(value))) return null
  const scale = Math.max(...cells.map(value => value.split('.')[1]?.length || 0))
  const total = cells.reduce((sum, value) => {
    const [integer, decimal = ''] = value.split('.')
    return sum + BigInt(integer + decimal.padEnd(scale,'0'))
  }, 0n)
  const digits = String(total < 0n ? -total : total).padStart(scale + 1,'0')
  const value = (total < 0n ? '-' : '') + (scale ? digits.slice(0,-scale)+'.'+digits.slice(-scale) : digits)
  return {value, column, header:table.headers[column], row, cells}
}

export function compareProof(proof, source) {
  if (!source || typeof source.content !== 'string') return 'missing'
  try {
    const table = parse(source.content,proof.path)
    const current = columnEvidence(table,proof.column,proof.row)
    if (!current || current.header !== proof.header) return 'changed'
    return JSON.stringify(current.cells) === JSON.stringify(proof.cells) ? 'same' : 'changed'
  } catch { return 'missing' }
}

function compareLines(left, right) {
  const panel = el('div','','version-diff')
  const a = left.split('\n'), b = right.split('\n')
  let start = 0, end = 0
  while (start < a.length && a[start] === b[start]) start++
  while (end < Math.min(a.length,b.length)-start && a.at(-1-end) === b.at(-1-end)) end++
  if (start === a.length && start === b.length) return el('p','Same content')
  panel.append(literal('del',a.slice(start,a.length-end).join('\n')), literal('ins',b.slice(start,b.length-end).join('\n')))
  return panel
}

function exportCopy(path,content) {
  const link = el('a')
  link.download = path.split('/').pop()
  link.href = URL.createObjectURL(new Blob([content], {type:'text/plain;charset=utf-8'}))
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href),30000)
}

function sourceRows(csv, evidence) {
  const wrapper = el('div','','version-rows')
  const table = el('table')
  const heading = el('tr')
  heading.append(el('th','#'),...csv.headers.map(label => literal('th',label)))
  table.append(heading)
  for (const item of csv.rows) {
    if (evidence.row && item.number !== evidence.row) continue
    const tr = el('tr')
    tr.append(literal('td',item.number))
    for (const [index, cell] of item.cells.entries()) {
      const td = literal('td',cell)
      if (index === evidence.column) td.className = 'is-source'
      tr.append(td)
    }
    table.append(tr)
  }
  wrapper.append(table)
  return wrapper
}

async function request(workspace,path,id = '',update) {
  const url = `/api/workspaces/${encodeURIComponent(workspace)}/versions?` + new URLSearchParams({path,version:id})
  const response = await fetch(url,update ? {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(update)} : {})
  if (!response.ok) throw Error(response.status === 409 ? 'Document or source changed. Reload before saving.' : 'Text unavailable. Choose a saved UTF-8 file up to 512 KiB.')
  return response.json()
}

export async function downloadVersion(workspace, file, version) {
  const data = await request(workspace,file.path,version.id)
  if (data.version.id !== version.id) throw Error('Working copy unavailable')
  exportCopy(file.path,data.content)
}

async function preferenceChange(workspace, data) {
  const response = await fetch('/api/preferences/agent-memory', {method:'POST',
    headers:{'content-type':'application/json'},body:JSON.stringify({workspace_id:workspace,expected_revision:0,...data})})
  const record = await response.json()
  if (!response.ok || !record.id) throw Error(response.status === 409 ? 'Review the existing rule in Preferences.' : 'Preference could not be saved')
  return record
}

// A change is evidence. Only the user's explicit sentence becomes a preference.
export function revisionRule(host, options, version) {
  const section = el('details','','version-rule')
  section.append(el('summary','Use next time'))
  const form = el('form','','version-rule')
  const label = el('input')
  label.required = true
  label.maxLength = 120
  label.placeholder = t('Name this rule')
  label.setAttribute('aria-label',label.placeholder)
  const rule = el('textarea')
  rule.placeholder = t('What should future drafts do?')
  rule.setAttribute('aria-label',rule.placeholder)
  rule.required = true
  rule.maxLength = 4000
  const status = el('p','','status-line')
  status.setAttribute('role','status')
  const preview = literal('p','')
  const submit = el('button','Save for this MoonBook','primary-button')
  submit.type = 'submit'
  const update = () => {
    preview.textContent = label.value && rule.value ? `${label.value.trim()} · ${rule.value.trim()}` : ''
    submit.disabled = !label.value.trim() || !rule.value.trim()
  }
  label.oninput = rule.oninput = update
  update()
  form.append(literal('small',`${options.path} · ${stamp(version)}`),label,rule,preview,submit,status)
  section.append(form)
  host.append(section)
  form.onsubmit = async event => {
    event.preventDefault()
    if (submit.disabled) return
    submit.disabled = true
    status.textContent = t('Saving…')
    try {
      const record = await preferenceChange(options.workspace,{
        kind:'convention',scope:'workspace',enabled:true,label:label.value.trim(),detail:rule.value.trim(),
        source:{path:options.path,version_id:version.id,digest:version.digest,created_at:version.created_at},
      })
      options.preferencesChanged?.()
      const confirmation = el('div','','version-rule')
      const undo = action('Undo',async () => {
        undo.disabled = true
        try {
          await preferenceChange(options.workspace,{action:'forget',id:record.id,expected_revision:record.revision})
          options.preferencesChanged?.()
          confirmation.replaceChildren(el('p','Rule removed'))
        } catch (failure) {status.textContent=t(failure.message); undo.disabled = false}
      })
      const controls = el('div','','version-bar')
      controls.append(el('strong','Saved for this MoonBook'),undo)
      status.textContent = ''
      confirmation.append(controls,literal('p',record.detail),status)
      section.replaceWith(confirmation)
    } catch (failure) { status.textContent = t(failure.message); submit.disabled = false }
  }
}

export async function renderVersions(host, options) {
  const {workspace,path,run,task} = options
  const status = el('p','Loading…','status-line')
  status.setAttribute('role','status')
  const bar = el('div','','version-bar')
  const body = el('section','','version-body')
  const reload = () => renderVersions(host,options)
  host.replaceChildren(literal('strong',path),bar,status,body)
  const error = failure => {
    status.replaceChildren(el('span',failure.message),action('Reload',reload,'refresh'))
  }
  let data
  try { data = await request(workspace,path) } catch (failure) { error(failure); return }
  const records = data.versions
  const hasCopy = typeof data.content === 'string'
  const choices = records.map(v => [v.id,stamp(v) + ' · ' + v.digest.slice(0,6)])
  if (hasCopy) choices.unshift(['',t('Working copy')])
  const picker = select('Saved version',choices)
  const matched = run && records.find(v => v.run_id === run)
  if (matched) picker.value = matched.id
  if (options.version && records.some(v=>v.id===options.version)) picker.value = options.version
  let generation = 0
  const draw = async () => {
    const seq = ++generation
    const id = picker.value
    body.replaceChildren()
    bar.replaceChildren(picker)
    status.textContent = t('Loading…')
    let selected
    try { selected = id ? await request(workspace,path,id) : data }
    catch (failure) { if (seq === generation) error(failure); return }
    if (seq !== generation) return
    const text = selected.content
    status.textContent = !hasCopy ? t('Working copy unavailable') : run && !matched && !id ? t('No retained copy for this run. Showing the current file.') : ''
    bar.append(action('Export selected version',() => exportCopy(path,text),'download'))
    if (!id) bar.append(action('Keep this version',() => save(text), 'save'))
    if (id && hasCopy) {
      const compare = el('details')
      compare.append(el('summary','Compare with working copy'),compareLines(text,data.content))
      body.append(compare)
    }
    const canCheck = !id && options.editable && /^(wiki|inbox)\/.*\.(md|markdown)$/i.test(path)
    const numbers = canCheck ? occurrences(text, options) : []
    const focus = numbers.find(n => n.at === options.at && n.value === options.number) ||
      numbers.find(n => n.exact && n.value === options.number) || numbers.find(n => n.value === options.number)
    const record = focus ? receiptForNumber(records,focus,text) :
      selected.version || records.find(v => v.digest === data.digest && v.proof) || records.find(v => v.digest === data.digest)
    const proof = record?.proof
    let checkedSource
    if (proof) {
      const [saved,source] = await Promise.all([
        id ? selected : request(workspace,path,record.id).catch(()=>null),
        request(workspace,proof.path).catch(()=>null),
      ])
      if (seq !== generation) return
      checkedSource = source
      const state = compareProof(proof,source)
      const evidence = el('details','','version-evidence')
      evidence.open = state !== 'same' || !!options.number
      evidence.append(el('summary',state === 'same' ? 'Source rows unchanged' : state === 'changed' ? 'Source changed · review this passage' : 'Source unavailable · not checked'))
      evidence.append(literal('p',proof.passage),literal('small',`${proof.path} · ${proof.header} · ${stamp(record)}`))
      if (saved?.source_content) {
        const csv = parse(saved.source_content, proof.path)
        evidence.append(sourceRows(csv,proof))
        if (state === 'changed') {
          const next = parse(source.content,proof.path)
          const updated = columnEvidence(next,proof.column,proof.row)
          if (updated?.header === proof.header) evidence.append(literal('strong',`${proof.value} → ${updated.value}`))
        }
      } else evidence.append(el('p','Source unavailable · not checked'))
      body.append(evidence)
    }
    if (options.version && !id) status.textContent = t('The saved revision is unavailable.')
    if (id && proof?.original && proof.original !== proof.passage) {
      body.append(compareLines(proof.original,proof.passage))
    }
    // A reused rule references exactly the selection on screen, including an older revision.
    if (record && (id || (!options.version && !run && !options.number)) &&
        (proof?.original !== proof?.passage || records.some(v=>v.digest !== record.digest))) {
      revisionRule(body,options,record)
    }
    if (!numbers.length) { body.append(literal('pre',text)); return }
    const target = select('Number to check',numbers.map(n => [n.at,n.label]))
    const selectedNumber = focus || numbers.find(n => n.line === proof?.passage && n.value === proof.value && (proof.offset == null || proof.offset === n.before.length)) || numbers[0]
    target.value = selectedNumber.at
    target.onchange = () => {
      const next = numbers.find(n => n.at === Number(target.value))
      return renderVersions(host,{...options,at:next.at,number:next.value,context:next.line,offset:next.before.length,version:'',focusTarget:true})
    }
    const sourceInput = el('input')
    sourceInput.setAttribute('aria-label',t('Source table'))
    sourceInput.placeholder = t('CSV or TSV path in this MoonBook')
    const recent = [...new Set([proof?.path,...options.sources || [],...records.map(v=>v.proof?.path)].filter(p => p && tablePath(p)))]
    const list = el('datalist')
    list.id = 'work-source-files'
    for (const value of recent) { const option = el('option'); option.value=value; list.append(option) }
    sourceInput.setAttribute('list',list.id)
    const linked = receiptForNumber(records,selectedNumber,text)?.proof
    sourceInput.value = linked?.path || ''
    const sourceBar = el('div','','version-bar')
    const result = el('div','','version-source')
    const browser = el('div','','version-browser')
    browser.hidden = true
    const check = action('Check source',()=>inspect(),'search')
    check.hidden = !sourceInput.value
    let lookup = 0
    const toggleBrowser = (open, initial = false) => {
      browser.hidden = !open
      browse.setAttribute('aria-expanded',String(open))
      if (!open) return
      const parent = sourceInput.value.split('/').slice(0,-1).join('/')
      return browseTables(browser,workspace,parent,sourcePath=>{
        sourceInput.value = sourcePath
        check.hidden = false
        browse.focus()
        return inspect()
      }, initial)
    }
    const browse = action('Browse tables',()=>toggleBrowser(browser.hidden),'folder')
    const inspect = async (initialSource) => {
      toggleBrowser(false)
      const requestId = ++lookup
      result.replaceChildren(el('p','Loading…'))
      const sourcePath = sourceInput.value
      try {
        if (!tablePath(sourcePath)) throw Error('Choose a CSV or TSV source.')
        const source = initialSource ?? await request(workspace,sourcePath).catch(()=>null)
        if (requestId !== lookup) return
        if (typeof source?.content !== 'string') throw Error('Source file unavailable. Check the path.')
        let csv
        try { csv = parse(source.content,sourcePath) }
        catch { throw Error('Check the table format, headers and size (up to 100 rows and 32 columns).') }
        const column = select('Column',[['',t('Choose a column')],...csv.headers.map((label,i)=>[i,label])])
        const row = select('Row or sum',[[0,t('Sum of rows')], ...csv.rows.map(item=>[item.number,`#${item.number} · ${item.cells[0]}`])])
        const numeric = csv.headers.map((_,i)=>i).filter(i => columnEvidence(csv,i,0))
        if (linked?.path === sourcePath) {
          if (csv.headers[linked.column] === linked.header && (!linked.row || csv.rows.some(item=>item.number === linked.row))) {
            column.value = String(linked.column)
            row.value = String(linked.row)
          }
        } else if (numeric.length === 1) column.value = String(numeric[0])
        const columns = el('div','','version-bar')
        columns.append(column,row)
        const changes = el('div','','version-changes')
        result.replaceChildren(columns,changes)
        const preview = () => {
          const number = selectedNumber
          const index = column.value === '' ? -1 : Number(column.value)
          changes.replaceChildren(sourceRows(csv,{column:index,row:Number(row.value)}))
          if (index < 0) return
          const evidence = columnEvidence(csv,index,Number(row.value))
          if (!evidence) { changes.append(el('p','Choose a numeric cell or a complete numeric column.')); return }
          const proposal = el('textarea')
          proposal.setAttribute('aria-label',t('Revised passage'))
          const replace = value => { proposal.value = number.before + value + number.after }
          replace(evidence.value)
          const buttons = el('div','','version-bar')
          const replaceNumber = action('Use source value',()=>replace(evidence.value))
          const keepBoth = action('Keep both values',()=>replace(number.value + ' (' + evidence.header + ' ' + evidence.value + ')'))
          buttons.append(replaceNumber,keepBoth)
          const confirm = action('Save revision',() => {
            if (!proposal.value.trim()) return
            const start = number.at - number.before.length
            const next = text.slice(0,start) + proposal.value + text.slice(start + number.line.length)
            const offset = proposal.value === number.before + evidence.value + number.after ? number.before.length : undefined
            return save(next,{...evidence,path:sourcePath,digest:source.digest,passage:proposal.value,original:number.line,offset})
          })
          confirm.className = 'primary-button'
          proposal.oninput = () => {
            confirm.disabled = !proposal.value.trim()
            confirm.textContent = t(proposal.value === number.line ? 'Save source' : 'Save revision')
            replaceNumber.hidden = proposal.value === number.before + evidence.value + number.after
          }
          proposal.oninput()
          replaceNumber.addEventListener('click', proposal.oninput)
          keepBoth.addEventListener('click', proposal.oninput)
          if (number.value === evidence.value) {
            changes.append(el('strong','Values match'),confirm)
          } else {
            buttons.prepend(literal('strong',`${number.value} → ${evidence.value}`))
            changes.append(buttons,proposal,confirm)
          }
        }
        column.onchange = row.onchange = preview
        preview()
      } catch (failure) {
        if (requestId === lookup) result.replaceChildren(el('p',failure.message))
      }
    }
    sourceInput.oninput = () => {
      lookup++
      check.hidden = !sourceInput.value
      result.replaceChildren()
      toggleBrowser(!sourceInput.value, true)
    }
    sourceInput.onkeydown = event => { if (event.key === 'Enter') inspect() }
    sourceBar.append(sourceInput,list,browse,check)
    body.append(target,sourceBar,browser,result)
    if (options.focusTarget) target.focus()
    if (sourceInput.value) await inspect(linked === proof ? checkedSource : undefined)
    else await toggleBrowser(true, true)
  }
  let busy = false
  async function save(content, proof) {
    if (busy) return
    busy = true
    status.textContent = t('Saving…')
    try {
      const saved = await request(workspace,path,'',{expected_content:data.content,content,proof,task_id:task || ''})
      if (!host.isConnected || !status.isConnected) return
      options.refresh?.()
      if (!saved.retained) { status.textContent = t('File saved. Version not retained.'); return }
      generation++
      picker.disabled = true
      bar.replaceChildren(action('View versions',reload),action('Export selected version',()=> exportCopy(path,content),'download'))
      status.textContent = t('Saved version') + ' · ' + stamp(saved.version)
      body.replaceChildren(data.content === content ? literal('pre',content) : compareLines(data.content,content))
      if (proof && proof.original !== proof.passage) revisionRule(body,options,saved.version)
    } catch (failure) { error(failure) }
    finally { busy = false }
  }
  picker.onchange = draw
  await draw()
}
