// Read only. Supply the installed host and two distinct, unrelated Book IDs.
// Optional fourth argument is the corresponding local library root.
// Does not print paths, IDs, titles, conversations or file contents.
import {readdirSync,readFileSync} from 'node:fs'
import {join,resolve} from 'node:path'
const [host, a, b, root] = process.argv.slice(2)
if (!host || !a || !b || a === b) {
  throw Error('Usage: node check-scope.mjs http://127.0.0.1:PORT BOOK_A BOOK_B [LIBRARY_ROOT]')
}
const folders = new Map()
if(root) {
  const jobs=join(root,'.moonsuite/products/moonclaw/jobs')
  for(const name of readdirSync(jobs).filter(n=>n.startsWith('run-'))) {
    try {
      const {run_id,source_workspace}=JSON.parse(readFileSync(join(jobs,name,'run.json'),'utf8'))
      if(name===run_id && source_workspace) folders.set(name,resolve(source_workspace))
    } catch { /* Missing metadata is reported as unknown. */ }
  }
}
async function inspect(book) {
  const url=new URL('/api/moonclaw/runs',host)
  url.searchParams.set('workspace',book)
  const response=await fetch(url,{signal:AbortSignal.timeout(15000)})
  if(!response.ok) throw Error('Run listing returned HTTP '+response.status)
  const rows=await response.json()
  if(!Array.isArray(rows)||rows.some(r=>!r.run_id)) throw Error('Unexpected run listing')
  const ids=new Set(rows.map(r=>r.run_id))
  const summary={rows:rows.length,unique:ids.size,labelledAsSelected:rows.filter(r=>r.book_id===book).length,
    distinctTitles:new Set(rows.map(r=>r.summary)).size,noVisibleFiles:rows.filter(r=>r.artifacts?.length===0).length}
  if(root) {
    const scope={library:0,selectedFolder:0,other:0,unknown:0}
    for(const id of ids) {
      const source=folders.get(id)
      // A folder-name comparison is only a diagnostic hint. Registration may use aliases.
      if(!source) scope.unknown++
      else if(source===resolve(root)) scope.library++
      else if(source===resolve(root,'books',book.replace(/^book-/,''))) scope.selectedFolder++
      else scope.other++
    }
    summary.sourceHints=scope
  }
  return {summary,ids}
}
const left=await inspect(a)
const right=await inspect(b)
const shared=[...left.ids].filter(id=>right.ids.has(id)).length
console.log(JSON.stringify({first:left.summary,second:right.summary,shared},null,2))
