// Keep follow-ups separate from opening choices so bookmarks, old saves and evidence rules stay valid.
function episodeWeek(r=run){
 const e=r.history[r.i]
 if(!e)return 1
 if(r.phase==='week')return 2+(e.weeks?.length||0)
 if(r.phase==='weekResult')return 1+e.weeks.length
 if(e.weeks?.length===3||e.done)return 4
 return 1
}
function weekBar(){
 if(run.phase==='end')return ''
 const w=episodeWeek(),reviewed=cur.weeks?.length===3&&run.phase!=='weekResult'
 return '<div class="weekbar" aria-label="Four simulated weeks">'+[1,2,3,4].map(k=>
 '<span class="'+(k<w||reviewed?'past':k===w?'now':'')+'" '+(k===w?'aria-current="step"':'')+'><i>'+(k<w||reviewed?icon('check'):'')+'</i>Week '+k+'</span>').join('')+'</div>'
}
function lastWeek(i,e,n){
 const c=arc(i,e),last=n?e.weeks[n-1]:e.decisions[c.anchor]
 return {name:last.name,result:n?last.later:c.signal,prediction:e.notes[n?'week'+(n+1):'d'+c.anchor]}
}
function weeklyBrief(){
 const n=cur.weeks.length,q=arc(run.i,cur).weeks[n],last=lastWeek(run.i,cur,n),selected=cur.weekPick
 return caption('Week '+(n+2)+' · '+['Monday','Wednesday','Friday'][n])+'<h2>'+q.title+'</h2>'+
 '<div class="echo">'+caption('What happened after your last choice')+'<b>'+esc(last.name)+'</b><p>'+esc(last.result)+'</p>'+
 (last.prediction?'<details><summary>Revisit your prediction</summary><p>'+esc(last.prediction)+'</p></details>':'')+'</div>'+
 message(q.who,q.quote)+'<div class="record"><b>'+icon('file')+q.file+'</b><p>'+q.evidence+'</p></div>'+
 '<h3>Knowing that, what would you do now?</h3>'+q.options.map((v,k)=>'<button class="choice '+(selected===k?'selected':'')+'" data-act="weekPick:'+k+'" aria-pressed="'+(selected===k)+'"><span class="letter">'+(selected===k?icon('check'):String.fromCharCode(65+k))+'</span><span><b>'+v.name+'</b>'+v.words+'</span></button>').join('')+
 note('week'+(n+2),n===2?'How will you know if it’s working?':'What do you think will change by next week?','What could someone show you that would change your mind?')+next('Go with this choice','weekCommit',selected==null)
}
function weeklyAlternatives(q,x){
 return '<details class="compare"><summary>Compare the other responses</summary>'+q.options.filter((_,k)=>k!==x.choice).map(o=>'<div class="entry">'+badge(o.level)+'<b>'+o.name+'</b><p>'+o.words+'</p><p>'+o.why+'</p></div>').join('')+'</details>'
}
function weeklyResult(){
 const n=cur.weeks.length-1,x=cur.weeks[n],q=arc(run.i,cur).weeks[n]
 return caption('Week '+(n+2)+' · Immediate response')+'<h2>'+x.name+'</h2><p class="result">'+x.reply+'</p>'+verdictBox(x)+
 weeklyAlternatives(q,x)+
 next(n===2?'See what lasted':'Advance to Week '+(n+3))
}
function canSeeLater(i,e,k){
 return e.done||e.weeks.length>k+1||run.i!==i||run.phase!=='weekResult'
}
function replayWeekButton(i,n,label){
 return btn('weekReplay:'+i+':'+n,label||'Replay Week '+(n+2),'text smallBtn','replay')
}
function weekLog(i,e,withReplay=true){
 if(!e.weeks?.length){
  return e.done&&withReplay?'<div class="sample">This save predates the follow-ups. Play them in a separate run using your original opening decisions.'+replayWeekButton(i,0,'Play Weeks 2–4')+'</div>':''
 }
 return '<details><summary>Weekly decisions and consequences</summary>'+e.weeks.map((v,n)=>{
  const info=lastWeek(i,e,n)
  return '<div class="entry">'+caption('Week '+(n+2)+' · '+v.title)+'<p>'+esc(info.result)+'</p>'+badge(v.level)+'<b>'+v.name+'</b><p>'+v.words+'</p><p>'+v.why+'</p>'+(canSeeLater(i,e,n)?'<p><b>Later</b> '+v.later+'</p>':'')+(withReplay?replayWeekButton(i,n):'')+'</div>'
 }).join('')+'</details>'
}
function previousOutcomes(i,e){
 if(!e?.weeks?.length)return
 const c=arc(i,e)
 const first={name:e.decisions[c.anchor].name,later:c.signal}
 return [first,...e.weeks.filter((v,n)=>canSeeLater(i,e,n)).map(({name,later})=>({name,later}))]
}
function compareRun(items,prior){
 if(!prior?.length)return ''
 const changes=prior.map((v,j)=>{
  const now=items[j]
  if(v.name===now.name&&v.later===now.later)return ''
  return '<div class="entry">'+caption('Week '+(j+1))+'<b>On your earlier run · '+esc(v.name)+'</b><p>'+esc(v.later)+'</p><b>This time · '+esc(now.name)+'</b><p>'+esc(now.later)+'</p></div>'
 }).join('')
 return '<h3>What changed on replay?</h3>'+(changes||'<p>The recorded decisions and consequences match your earlier run for the weeks you can compare.</p>')
}
function weekClose(){
 const n=cur.weeks.length-1,x=cur.weeks[n],c=arc(run.i,cur)
 const items=[{name:cur.decisions[c.anchor].name,later:c.signal},...cur.weeks]
 const prior=cur.comparison
 return caption('Week 4 · Follow-up')+'<h2>What’s changed since Week 1?</h2><div class="sample"><b>'+x.name+'</b><p>'+x.later+'</p></div>'+
 '<div class="history">'+items.map((v,j)=>'<div>'+caption('Week '+(j+1))+'<b>'+esc(v.name)+'</b>'+(j<3?'<p>'+esc(v.later)+'</p>':'')+'</div>').join('')+'</div>'+
 compareRun(items,prior)+
 (cur.notes.week4?'<div class="quote"><b>Your prediction</b><p>'+esc(cur.notes.week4)+'</p></div>':'')+
 note('reconsider','Which earlier call would you now change?','Think of something you missed, or a downside you’d be willing to accept again.')+
 next(cur.resumePhase?'Resume my chapter':'Reflect')
}
function weekReport(){
 const examples=[]
 run.history.forEach((e,i)=>{
  if(!e.done||!e.weeks?.length)return
  const c=arc(i,e),chain=[{...e.decisions[c.anchor],...assess(i,c.anchor,e),later:c.signal},...e.weeks]
  const recovery=chain.findIndex((v,k)=>k>0&&v.level>=2&&chain[k-1].level<2)
  const k=recovery<0?3:recovery
  examples.push({i,k,prior:chain[k-1],current:chain[k],recovery})
 })
 if(!examples.length)return ''
 const focus=examples.filter(x=>x.recovery>0).slice(-2)
 if(!focus.length)focus.push(examples.at(-1))
 return '<h3>How you responded over time</h3>'+focus.map(({i,k,prior,current,recovery})=>
 '<div class="sample">'+caption('Episode '+num(i)+' · Weeks '+k+' and '+(k+1))+'<b>'+episodes[i][0]+'</b><p>'+esc(prior.name)+'. '+esc(prior.later)+'</p><p><b>'+(recovery>0?'You changed course':'Your follow-up')+'</b> · '+current.name+'</p><p>'+current.later+'</p></div>').join('')
}
function weekExport(i,e){
 return (e.weeks||[]).map((v,n)=>['Week '+(n+2)+' — '+v.title,'Earlier outcome: '+lastWeek(i,e,n).result,v.name+' — '+v.words,v.reply,'Mr. Ahmad — '+levels[v.level]+'\n'+v.why,canSeeLater(i,e,n)?'Later: '+v.later:'Follow-up pending'].join('\n')).join('\n\n')
}
function forkWeek(i,n){
 const base=run.history[i],r=fresh(),count=episode(i,run.history).rounds.length
 if(base?.inherited||!base||base.decisions.length<count||n<0||n>2||n>(base.weeks?.length||0))return
 r.executive=run.executive;r.i=i;r.phase='week'
 r.history=JSON.parse(JSON.stringify(run.history.slice(0,i+1)))
 const e=r.history[i]
 const notes=Object.fromEntries(Object.entries(e.notes).filter(([key])=>
  /^d\d+$/.test(key)&&Number(key.slice(1))<count||/^week[23]$/.test(key)&&Number(key.slice(4))<n+2))
 r.history[i]={sources:e.sources,decisions:e.decisions.slice(0,count),weeks:(e.weeks||[]).slice(0,n),notes,draft:{},
  comparison:previousOutcomes(i,base)}
 state.runs.push(r);switchTo(state.runs.length-1)
}
function weeklyAction(act,a,k){
 if(a==='weekReplay'){
  const n=Number(act.split(':')[2])
  show('Start from Week '+(n+2)+'?','<p>You’ll keep your earlier decisions from “'+episodes[k][0]+'” and play from this week in a new save. Your original run stays available under Saved games.</p>'+btn('weekFork:'+k+':'+n,'Start a separate run','primary','replay')+btn('close','Cancel','text'))
  return true
 }
 if(a==='weekFork'){forkWeek(k,Number(act.split(':')[2]));return true}
 if(run.phase==='week'){
  const q=arc(run.i,cur).weeks[cur.weeks.length]
  if(a==='weekPick'&&q.options[k]){cur.weekPick=k;tone(380);update('week',true,act);return true}
  if(a==='weekCommit'){
   const choice=cur.weekPick,v=q.options[choice]
   if(!v)return true
   cur.weeks.push({...v,title:q.title,choice});delete cur.weekPick
   tone(392);tone(523,.12);update('weekResult');return true
  }
 }
 if(a!=='next')return false
 if(run.phase==='result'&&currentRound()===scene.rounds.length){
  cur.weeks=[];update('week');return true
 }
 if(run.phase==='weekResult'){update(cur.weeks.length===3?'weekClose':'week');return true}
 if(run.phase==='weekClose'){
  const dest=cur.resumePhase||'reflect';delete cur.resumePhase;update(dest);return true
 }
 return false
}
// A saved player who already reached the lessons resumes that exact exercise after the new weeks.
function restoreWeeks(r,e){
 if(e.done||e.weeks)return
 if(['reflect','mentor','example','drill','transfer','review'].includes(r.phase)||
    (r.phase==='result'&&e.decisions.length>scene.rounds.length)){
   e.resumePhase=r.phase;e.weeks=[];r.phase='week'
 }
}
