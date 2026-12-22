// Save-version independent review. Rebuild feedback from the original evidence snapshot.
function badge(level){
 return '<span class="verdict v'+level+'">'+['×','!','≈','✓'][level]+' '+levels[level]+'</span>'
}
function verdictBox(grade){
 return '<div class="verdictBox v'+grade.level+'"><div class="by">'+face(11)+'<b>Mr. Ahmad</b>'+badge(grade.level)+'</div><p>'+esc(grade.why)+'</p></div>'
}
function compareOptions(i,j,e,q){
 if(q.items){
  const c=e.decisions[j].choice
  const other={
    2:[[2,2,2],[3,1,2]],5:[[1,1,1,0],[1,1,0,1]],7:[[1,0,1],[0,1,1]],
    9:[[2,1,1],[0,2,2]],10:[[0,1,1,1],[1,0,1,0]],13:[[1,1,0],[1,0,1],[0,1,1]]
  }[i].filter(a=>String(a)!==String(c))
  return '<details class="compare"><summary>Compare another allocation</summary>'+other.map(a=>{
    const g=assess(i,j,e,a)
    return '<div class="entry">'+badge(g.level)+'<b>'+a.map((n,t)=>n?q.items[t][0]+' '+n*q.items[t][1]:'').filter(Boolean).join(' · ')+' ('+q.unit+')</b><p>'+esc(g.why)+'</p></div>'
  }).join('')+'</details>'
 }
 const options=q.options.map((o,c)=>({...o,c,...assess(i,j,e,c)})).filter(o=>o.c!==e.decisions[j].choice).sort((a,b)=>b.level-a.level)
 return '<details class="compare"><summary>Compare the other responses</summary>'+options.map(o=>'<div class="entry">'+badge(o.level)+'<b>'+esc(o.name)+'</b><p>'+esc(o.words)+'</p><p>'+esc(o.why)+'</p></div>').join('')+'</details>'
}
function feedbackReceipt(){
 const j=currentRound()-1,e=cur.decisions[j],transfer=j===scene.rounds.length
 return caption(transfer?'Application · Outcome':'Decision '+(j+1)+' · Outcome')+'<h2>'+esc(e.name)+'</h2><p class="result">'+esc(e.result)+'</p>'+
 verdictBox(assess(run.i,j,cur))+compareOptions(run.i,j,cur,scene.rounds[j]||scene.transfer)+
 (cur.notes['d'+j]?'<div class="quote"><b>Your prediction</b><p>'+esc(cur.notes['d'+j])+'</p></div>':'')+
 next(transfer?'See Mr. Ahmad’s review':j===scene.rounds.length-1?'Advance to Week 2':'Continue')
}
function workedExample(){
 const w=workshops[run.i]
 return caption('Worked example')+'<h2>'+w[0]+'</h2><p>'+w[2]+'</p>'+
 (cur.notes.practice?'<div class="quote"><b>Your draft</b><p>'+esc(cur.notes.practice)+'</p></div>':'')+
 '<div class="sample"><b>One way to say it</b><p>“'+w[3]+'”</p></div><h3>Check your approach</h3><p>Mark what your draft or intended response already covers. Only you review your writing.</p>'+
 w[4].split('|').map((t,j)=>'<label class="checkrow"><input type="checkbox" data-check="'+j+'" '+(cur.checks?.[j]?'checked':'')+'>'+t+'</label>').join('')+
 note('revised','My revised version','Try it again in your own words…')+next('Practise under pressure')
}
function drillGrade(i,n,c){
 const data=workshops[i][5+n][3+c], [words,why]=data.slice(2).split('|')
 return {level:Number(data[0]),words,why}
}
function drill(){
 const w=workshops[run.i], n=cur.turn||0, [speaker,context,prompt,...options]=w[n+5],tries=cur.drills?.[n]||[],done=cur.showPractice
 let s=caption('Practice '+(n+1)+' of 2 · '+(n?'Changed conditions':'Initial situation'))+'<h2>'+prompt+'</h2>'+message(speaker,context)
 if(!done)return s+'<p class="smallPrint">Choose a response for immediate coaching. You can try these as often as you like. Your earlier decisions stay the same.</p>'+options.map((o,k)=>'<button class="choice" data-act="try:'+k+'"><span class="letter">'+String.fromCharCode(65+k)+'</span><span>'+drillGrade(run.i,n,k).words+'</span></button>').join('')
 const grade=drillGrade(run.i,n,tries.at(-1))
 return s+'<h3>Your response</h3><p>'+grade.words+'</p>'+verdictBox(grade)+
 '<details class="compare"><summary>Review all responses</summary>'+options.map((_,k)=>{const g=drillGrade(run.i,n,k);return '<div class="entry">'+badge(g.level)+'<b>'+g.words+'</b><p>'+g.why+'</p></div>'}).join('')+'</details>'+
 '<div class="bottom">'+btn('again','Try again','secondary','replay')+btn('next',n?'Apply on the job':'Change the conditions','primary')+'</div>'
}
function drillsSummary(i,e){
 if(!e.drills)return ''
 return '<details><summary>Practice feedback</summary>'+e.drills.map((tries,n)=> {
  const last=drillGrade(i,n,tries.at(-1)),first=drillGrade(i,n,tries[0])
  return '<div class="entry"><b>'+workshops[i][5+n][2]+'</b><p>'+last.words+'</p>'+badge(last.level)+'<p>'+last.why+'</p>'+(tries.length>1?'<small>First attempt · '+levels[first.level]+' · '+tries.length+' attempts</small>':'')+'</div>'
 }).join('')+'</details>'
}
function tutorAction(a,k){
 if(a==='try'&&run.phase==='drill'&&!cur.showPractice){
  cur.drills??=[];const attempts=cur.drills[cur.turn||0]??=[]
  attempts.push(k);cur.showPractice=true;update('drill');return true
 }
 if(a==='again'&&run.phase==='drill'){cur.showPractice=false;update('drill');return true}
 if(a!=='next')return false
 if(run.phase==='mentor'){update('example');return true}
 if(run.phase==='example'){cur.turn=0;cur.showPractice=false;update('drill');return true}
 if(run.phase==='drill'){
  cur.showPractice=false
  if(!cur.turn){cur.turn=1;update('drill')}else update('transfer')
  return true
 }
 return false
}
function summaryReport(){
 const rows=[],practiceResults=[]
 run.history.forEach((e,i)=>{
  if(!e.done)return
  e.decisions.forEach((v,j)=>rows.push({i,j,...v,...assess(i,j,e)}))
  e.drills?.forEach((attempts,n)=>practiceResults.push({i,n,count:attempts.length,first:drillGrade(i,n,attempts[0]),last:drillGrade(i,n,attempts.at(-1))}))
 })
 run.history.forEach((e,i)=>{if(e.done)(e.weeks||[]).forEach((v,k)=>rows.push({...v,i,name:'Week '+(k+2)+' · '+v.name}))})
 const priorities=rows.slice().sort((a,b)=>a.level-b.level||b.i-a.i)
 const highlight=priorities.at(-1), weak=priorities[0]
 const follow=practiceResults.find(v=>v.last.level>v.first.level)||practiceResults.find(v=>v.last.level<2)
 const card=v=>badge(v.level)+' <b>Episode '+num(v.i)+' · '+v.name+'</b><p>'+v.why+'</p>'
 return '<h3>What’s worth doing again?</h3>'+card(highlight)+'<h3>'+(weak.level<2?'Where to practise next':'Something to think through again')+'</h3>'+card(weak)+'<p>'+episode(weak.i,run.history).task+'</p>'+
 (follow?'<div class="quote"><b>Practice · '+workshops[follow.i][0]+'</b><p>'+workshops[follow.i][5+follow.n][1]+'</p><p>'+(follow.count>1?'First response · '+levels[follow.first.level]+'<br>':'')+'Your response · '+levels[follow.last.level]+'</p><p>'+follow.last.words+'</p><p>'+follow.last.why+'</p></div>':'')
}
function exportFeedback(i,e,j){
 const g=assess(i,j,e)
 return '\nMr. Ahmad — '+levels[g.level]+'\n'+g.why
}
function exportPractice(i,e){
 return [workshops[i][2], 'Example: '+workshops[i][3],...(e.drills||[]).map((attempts,n)=>[workshops[i][5+n][2],...attempts.map(c=>{const g=drillGrade(i,n,c);return g.words+' — '+levels[g.level]+'. '+g.why})].join('\n'))].join('\n')
}
document.addEventListener('change',event=>{
 if(event.target.dataset.check==null)return
 cur.checks??=[];cur.checks[+event.target.dataset.check]=event.target.checked;save()
})
