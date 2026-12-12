// Offline design sample. No workspace APIs or writes.
const $ = id => document.getElementById(id)
const tasks = [
  {id:'weekly', title:'研讨会周报',file:'weekly.md',icon:'review'},
  {id:'slides', title:'讲稿导出',file:'slides.pdf',icon:'failed'},
  {id:'notes', title:'整理现场笔记',file:'notes.md',icon:'edit'},
  {id:'lesson', title:'课程提纲',file:'outline.md',icon:'book'},
  {id:'feedback', title:'课后反馈',file:'feedback.csv',icon:'files'}
]
const initial = () => ({id:'weekly',version:'latest',decision:'',fixed:false,panel:true,positions:{}})
const railMode = matchMedia('(max-width:900px)')
const sheetMode = matchMedia('(max-width:690px)')
let state = initial()
let showRail = !railMode.matches
let timer
const task = () => tasks.find(t=>t.id===state.id)
const position = () => state.id+'/'+state.version
const remembered = new Map()
function icons() {
  for(const node of document.querySelectorAll('[data-icon]')) {
    if(node.querySelector('img')) continue
    const image = document.createElement('img')
    image.alt = ''
    image.src = '../../../ui/rabbita-desk/assets/ui-icons/'+node.dataset.icon+'.svg'
    node.prepend(image)
  }
}
function notices(text) {
  clearTimeout(timer)
  $('live').textContent = text
  timer = setTimeout(()=>{ $('live').textContent='' },2400)
}
function status(t) {
  if(t.id==='weekly') return state.decision ? '已核对' : '待核对'
  if(t.id==='slides') return state.fixed ? '已导出' : '导出失败'
  return {notes:'草稿',lesson:'昨天',feedback:'周一'}[t.id]
}
const pending = t => ['待核对','导出失败'].includes(status(t))
function list() {
  const q = $('query').value.toLowerCase().trim()
  const shown = tasks.filter(t=>(t.title+t.file+(t.id==='slides'?'slides.tex':t.id==='weekly'?'attendance.csv':'')+status(t)).toLowerCase().includes(q))
  const row = t => {
    const isPending = pending(t)
    return `<button data-task="${t.id}" ${t.id===state.id?'aria-current="true"':''} title="${t.file}">
      <span data-icon="${isPending?t.icon:['weekly','slides'].includes(t.id)?'complete':t.icon}"></span>
      <span class="name">${t.title}</span><small class="${isPending?'warn':''}">${status(t)}</small></button>`
  }
  $('items').innerHTML = [true,false].map(attention=>{
    const group = shown.filter(t=>pending(t)===attention)
    return group.length ? `<h2>${attention?'待处理':'最近工作'}</h2>`+group.map(row).join('') : ''
  }).join('') || '<p class="empty">没有匹配的任务或文件</p><button data-action="clear">清除搜索</button>'
  icons()
}
function layout() {
  const side = state.panel && ['weekly','slides'].includes(state.id)
  $('layout').className = [showRail?'':'hide-rail',side?'show-side':''].join(' ')
  $('rail').hidden=!showRail
  $('sidebar').setAttribute('aria-expanded',String(showRail))
  $('inspector').hidden=!side
  $('inspector').inert = railMode.matches && showRail
  $('stage').inert = (sheetMode.matches && side) || (railMode.matches && showRail)
  $('tools').querySelector('button[data-action="side"]')?.setAttribute('aria-pressed',String(side))
}
const versions = {latest:'12 月 12 日',early:'12 月 5 日',saved:'核对后草稿'}
function toolbar() {
  const t = task()
  $('taskName').textContent=t.title
  const entries = state.decision ? ['saved','latest','early'] : ['latest','early']
  const version = t.id==='weekly' ? `<select id="version" aria-label="查看版本">${entries.map(id=>`<option value="${id}" ${id===state.version?'selected':''}>${versions[id]}</option>`).join('')}</select>` : ''
  const review = t.id==='weekly' ? '核对来源' : '导出详情'
  $('tools').innerHTML = `<strong class="name">${t.id==='slides'&&!state.fixed?'slides.tex':t.file}</strong>${version}<span class="spacer"></span>
    ${['weekly','slides'].includes(t.id)?`<button data-action="side" data-icon="${t.id==='weekly'?'compare':'info'}" title="${review}" aria-label="${review}" aria-controls="inspector">${review}</button>`:''}
    <button data-action="download" data-icon="download" title="下载当前示例文本" aria-label="下载当前示例文本"></button>`
}
function table(head,rows) {
  return '<table><thead><tr>'+head.map(h=>`<th scope="col">${h}</th>`).join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(s=>`<td>${s}</td>`).join('')+'</tr>').join('')+'</tbody></table>'
}
function weekly() {
  const old = state.version==='early'
  const revised = state.version==='saved'
  const total = old?24:revised?state.decision:32
  const value = old ? '24 人参加研讨会' : revised && state.decision==='32' ? '32 人报名，28 人到场' : revised ? '28 人参加研讨会' : '<button class="mention" data-action="cite" aria-label="核对 32 人对应的签到表">32 人</button>参加研讨会'
  return `<h1>一杯知识 · 第${old?'一':'二'}周回顾</h1>
    <div class="byline">周六工作坊　${old?'上周定稿':revised?'修订稿':'本周原稿'}</div>
    <p>本周共有 ${value}。${old?'大家带来了各自的研究问题，分组整理了资料。':'我们把现场记录交给没来过的同事，请他们仅凭这份材料复述讨论中的关键判断。'}</p>
    <h2>${old?'第一次讨论':'哪些地方最难复述？'}</h2>
    <p>${old?'大家先列出已知结论，再互相追问证据。最常见的问题是找不到支持原句的材料。':'读者能说清我们选择了什么方案，却很难解释为什么放弃另外两种。原来的讲稿只留下了最后一次投票，关键的反例还散落在白板照片里。'}</p>
    ${table(['环节',old?'上周':'本周','记录方式'],[['案例复盘',old?'20 分钟':'15 分钟','讲稿'],['分组讨论',old?'25 分钟':'35 分钟','白板照片'],['交叉核对',old?'15 分钟':'10 分钟','录音摘记']])}
    <h2>下次怎么改</h2>
    <p>${old?'换一组同事试读，先找出需要原作者补充说明的句子。':'每组交稿时附上一条被否决的方案和当时的理由。下一位读者可以从同一页直接找到原始材料。'}</p>`
}
function content() {
  const paper=$('paper')
  let body
  switch(state.id){
    case 'weekly': body=weekly();break
    case 'slides':body=state.fixed?
      '<h1>第二场研讨会</h1><div class="byline">讲稿摘录 · 已模拟导出</div><h2>怎样写好一份能独立阅读的记录？</h2><p>从同事无法复述的一次讨论开始。请读者圈出结论，然后找回支持结论的原始材料。</p>':
      '<h1>第二场研讨会</h1><div class="byline">讲稿源文件 · 草稿已保留</div><pre>16  &#92;begin{frame}{交叉核对}\n17    &#92;centering\n<mark>18    &#92;includegraphics{board.png}</mark>\n19  &#92;end{frame}</pre>';break
    case 'notes':body='<h1>现场笔记</h1><div class="byline">工作坊 · 周六</div><h2>第一轮试读</h2><p>读者在第三页停下来，问为什么没有选择最早提出的方案。补充白板照片和现场讨论摘录。</p><h2>待补充</h2><p>请两位没有参会的同事试读，不给他们发幻灯片。</p>';break
    case 'lesson':body='<h1>从口头讨论到独立成稿</h1><h2>第一节 · 还原决策</h2><p>把现场录音中的论点、反例和被否决的方案放在一起。</p><h2>第二节 · 交叉核对</h2><p>将稿件交给没有参加过讨论的人，记录第一次需要口头补充的位置。</p>';break
    case 'feedback':body='<h1>课后反馈</h1><div class="byline">12 月 7 日 · 匿名反馈</div>'+table(['分组','有效反馈','建议增加案例'],[['第一组','8','5'],['第二组','7','6'],['第三组','6','4']]);break
  }
  paper.innerHTML='<article>'+body+'</article>'
  paper.scrollTop=state.positions[position()]||0
}
function panel() {
  const issue=state.id==='slides'
  const title=issue?'导出详情':state.version==='early'?'签到记录':'参会人数'
  $('inspector').setAttribute('aria-label',title)
  let body
  if (issue) {
    body=state.fixed?'<h3 class="ok">模拟导出完成</h3><p>沿用了原稿与已保存的图片。</p><button data-task="weekly" data-icon="history">回到周报</button>':
      '<h3>缺少 board.png</h3><p>第 18 行引用了已移动的图片。原稿和上一次预览已保留。</p><div class="change"><small>找到同名文件</small><strong>figures/board.png</strong></div><button class="primary" data-action="fix">改用此路径并重试</button>'
  } else if (state.version==='early') {
    body='<h3>上周签到 24 人</h3><p>与原稿一致。</p><button data-action="latest" data-icon="history">回到本周</button>'
  } else {
    const selected=state.decision
    body=`<h3>${selected?'已核对参会人数':'参会人数有出入'}</h3>
      <p>${selected?'已另存草稿，原稿未更改。':'原稿把报名人数写成了到场人数。'}</p>
      <div class="change"><div><span>本周原稿</span><span><del>32 人</del></span></div>
        <div><span>${selected?'核对后草稿':'按实际签到'}</span><ins>${selected==='32'?'32 人报名，28 人到场':'28 人'}</ins></div></div>
      <details open><summary>attendance.csv</summary>
        ${table(['场次','报名','签到'],[['上午','18','16'],['下午','14','12'],['合计','32','28']])}
        <small>12 月 12 日　签到记录</small>
      </details>
      ${selected?`<div class="actions"><button data-action="switch" data-icon="compare">${state.version==='saved'?'对照原稿':'查看核对后草稿'}</button><button data-action="undo">撤销核对</button></div>`:
        '<div class="actions"><button data-action="use" class="primary">改为 28 人</button><button data-action="keep">同时写入报名数</button></div>'}`
  }
  $('inspector').innerHTML=`<div class="panel-title"><h2>${title}</h2><button data-icon="close" data-action="close" aria-label="关闭详情" title="关闭详情"></button></div><div class="body">${body}</div>`
}
function render() {
  list();toolbar();content();panel();icons();layout()
}
function jump(id,version,side) {
  clearTimeout(timer);$('live').textContent=''
  state.positions[position()]=$('paper').scrollTop
  remembered.set(state.id,state.version)
  Object.assign(state,{id,version,panel:side})
  if(railMode.matches) showRail=false
  remembered.set(id,version)
  render()
  if(sheetMode.matches && !$('inspector').hidden) $('inspector').querySelector('button').focus()
  else $('paper').focus({preventScroll:true})
}
function closePanel(){
  state.panel=false;layout()
  $('tools').querySelector('[data-action="side"]')?.focus()
}
$('sidebar').onclick=()=>{
  showRail=!showRail;layout()
  if(showRail) $('query').focus()
}
$('reset').onclick=()=>{
  remembered.clear();$('query').value='';state=initial();showRail=!railMode.matches
  state.panel=!sheetMode.matches;render();notices('已还原示例')
}
$('query').oninput=list
$('tools').onchange=e=>jump('weekly',e.target.value,state.panel)
document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b) return
  if(b.dataset.task) {
    const id=b.dataset.task
    jump(id,remembered.get(id)||'latest',!sheetMode.matches && ['weekly','slides'].includes(id))
    return
  }
  switch(b.dataset.action){
    case 'close':closePanel();break
    case 'cite':
      state.panel=true;layout()
      $('inspector').querySelector('details').open=true
      $('inspector').querySelector('summary').focus()
      break
    case 'side':
      if(state.panel) closePanel()
      else {state.panel=true;layout();$('inspector').querySelector('button').focus()}
      break
    case 'use': case 'keep':
      state.decision=b.dataset.action==='use'?'28':'32'
      state.positions['weekly/saved']=$('paper').scrollTop
      jump('weekly','saved',!sheetMode.matches)
      notices('已保存核对后的示例草稿');break
    case 'switch':jump('weekly',state.version==='saved'?'latest':'saved',true);break
    case 'latest':jump('weekly',state.decision?'saved':'latest',true);break
    case 'undo':state.decision='';jump('weekly','latest',true);break
    case 'fix':state.fixed=true;jump('slides','latest',!sheetMode.matches);notices('已用示例图片模拟导出');break
    case 'clear':$('query').value='';list();$('query').focus();break
    case 'download':{
      const a=document.createElement('a')
      const url=URL.createObjectURL(new Blob([$('paper').innerText],{type:'text/plain;charset=UTF-8'}))
      a.href=url;a.download=task().title+'-'+(state.id==='weekly'?versions[state.version]:'示例')+'.txt';a.click()
      setTimeout(()=>URL.revokeObjectURL(url),2000)
    }
  }
})
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape') return
  if(railMode.matches&&showRail) {showRail=false;layout();$('sidebar').focus()}
  else if(state.panel) closePanel()
})
railMode.onchange=()=>{showRail=!railMode.matches;layout()}
sheetMode.onchange=()=>{state.panel=!sheetMode.matches;layout()}
state.panel=!sheetMode.matches
render()
