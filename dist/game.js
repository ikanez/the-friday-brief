"use strict"
const $=q=>document.querySelector(q),app=$('#app'),panel=$('#panel')
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const art={
 sound:'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5',
 play:'M6 4.5v15L19 12z',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4.2 2.75Q12 12.4 12 14 M12 17v.1',
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',
 book:'M12 6C9 4 6 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-4-1-7 0-10 2v15',
 bag:'M3 7h18v13H3zM8 7V4h8v3M3 11q9 5 18 0M12 13v2',
 pin:'M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0m-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l4 2',
 people:'M15 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M3 20c0-8 15-8 15 0 M18 5q5 3 0 6 M19 15q3 1 3 5',
 close:'M5 5l14 14M19 5 5 19', menu:'M3 6h18M3 12h18M3 18h18',check:'M4 12l5 5L20 6',lock:'M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4',
 note:'M5 3h15v18H5zM3 7h4M3 12h4M3 17h4M10 8h6M10 12h6M10 16h4',
 file:'M4 3h10l6 6v12H4zM14 3v6h6M8 13h8M8 17h6',save:'M5 4h12l3 3v13H4V4zM8 4v6h8V4M8 20v-6h8v6',
 replay:'M3 5v6h6M3 11a9 9 0 1 1 2 7',plus:'M4 12h16M12 4v16',minus:'M4 12h16',home:'M2 11l10-8 10 8M5 9v12h14V9M10 21v-7h4v7'
}
const icon=k=>k?'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(k==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+art[k]+'"/></svg>':''
const btn=(act,label,cls='',sym='',disabled=false)=>`<button data-act="${act}" class="${cls}" ${disabled?'disabled':''}>${icon(sym)}${label}</button>`
const ib=(act,label,sym,cls='')=>`<button title="${label}" aria-label="${label}" class="icon ${cls}" data-act="${act}">${icon(sym)}</button>`
const face=k=>`<span class="face" style="background-position:${k%4*100/3}% ${Math.floor(k/4)*50}%" aria-hidden="true"></span>`
const who=(k,i)=>k===0&&i===0?'Senior analyst':k===3&&i>=8?'Operations director':k===4&&i>=10?'Product lead':k===5&&i>=8?'Analytics manager':k===7&&i>=10?'Platform head':people[k][1].split(',')[0]
const message=(id,txt)=>`<div class="msg ${id===11?'mentor':''}"><div class="by">${face(id)}<div><b>${people[id][0]}</b><small>${who(id,run.i)}</small></div></div><p>${esc(txt)}</p></div>`
const key="tepi.friday.v1",fresh=()=>({id:Date.now(),i:0,phase:"brief",history:[],started:false})
let state={runs:[fresh()],active:0},storage=true,home=true,run,cur,scene,audio,muted=true
try{const saved=JSON.parse(localStorage.getItem(key));if(saved?.runs?.[saved.active])state=saved}catch(e){storage=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state));storage=true}catch(e){storage=false}}
function sync(){
 run=state.runs[state.active]
 cur=run.history[run.i]??={sources:[],decisions:[],draft:{},notes:{}}
 scene=episode(run.i,run.history)
 restoreWeeks(run,cur)
}
sync()
function tone(hz=420,delay=0,len=.24,gain=.05){
 if(muted||!audio)return
 let t=audio.currentTime+delay,o=audio.createOscillator(),v=audio.createGain()
 o.frequency.value=hz;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(gain,t+.025);v.gain.exponentialRampToValueAtTime(.0001,t+len)
 o.connect(v);v.connect(audio.destination);o.start(t);o.stop(t+len+.1)
}
function sound(){
 if(muted){try{audio??=new AudioContext();audio.resume();muted=false;tone(329);tone(494,.08);tone(659,.17)}catch{show('Sound','Your browser does not support game audio.');return}}
 else muted=true
 const b=$('[data-act=sound]');if(b)b.outerHTML=soundButton()
}
const soundButton=()=>ib("sound",muted?"Enable sound effects":"Mute sound effects",muted?"mute":"sound","glass")
const brand=()=>`<button class="brand" aria-label="Tepi home" data-act="home"><img src="assets/mark.svg" width="34" height="34" alt="">tepi</button>`
const offset=()=>run.executive?10:0
const total=()=>run.history.filter(x=>x.done).length
const num=i=>String(i+1).padStart(2,'0')
const caption=t=>`<div class="cap">${t}</div>`
function cover(){
 return `<section class="cover"><header>${brand()}<nav>${soundButton()}${btn('help','How to play','glass','help')}${run.started?ib('runs','Saved games','save','glass'):''}</nav></header>
 <main class="hero"><div class="kicker">A leadership simulation</div><h1>The Friday<br><em>Brief</em></h1>
 <p>${!run.started?'You just got promoted. Soon you’ll be managing your friends. See how your decisions play out as you go from senior analyst to CTO.':run.phase==='end'?'Your journey to CTO is complete. Revisit your decisions and take your next step.':'Episode '+num(run.i)+' of 14 &nbsp; / &nbsp; '+'Week '+episodeWeek()+'<br>'+episodes[run.i][0]}</p>
 <div class="actions">${btn('start',!run.started?'Start game':run.phase==='end'?'View report':'Continue game','gold','play')}${btn('map','Career path','outline','map')}</div>
 ${!storage?'<p class="warning">Browser storage unavailable. Export your journal before leaving.</p>':''}</main>
 <footer><div class="meta"><span>${icon('book')}14 episodes</span><span>${icon('bag')}7 roles</span><span>${icon('clock')}Self-paced</span></div><div class="place">${icon('pin')}Kuala Lumpur, Malaysia</div></footer></section>`
}
const currentRound=()=>cur.decisions.length
const notice=()=>storage?'Saved on this browser':'Storage unavailable. Export your journal.'
function frame(inner){
 const i=run.i,ep=episodes[i],isEnd=run.phase==='end'
 return `<div class="desk"><header>${brand()}<nav>${btn('map','Career path','navText','map')}${btn('people','People','navText','people')}${btn('journal','Journal','navText','book')}${soundButton()}${ib('menu','Game menu','menu','glass')}</nav></header>
 <main class="workspace">
 <aside><div class="kicker">${isEnd?'Journey complete':'Episode '+num(i)+' / 14'}</div>
 <h1>${isEnd?'Your career at Tepi':ep[0]}</h1><p>${isEnd?'A review with Mr. Ahmad':ep[1]}</p>
 <div class="track" aria-label="${total()} completed">${episodes.map((_,k)=>`<i class="${k<offset()?'inherited':k<total()+offset()?'complete':k===i?'live':''}"></i>`).join('')}</div>
 <div class="date">${icon('clock')}${ep[2]}</div>
 ${weekBar()}
 ${!isEnd?btn("case","Case file"+(cur.sources.length?' ('+cur.sources.length+')':''),"outline","file"):''}
 <small class="status">${icon(storage?'check':'save')}${notice()}</small></aside>
 <section class="paper" aria-label="Game" tabindex="-1">${inner}</section></main></div>`
}
const note=(k,label,placeholder="Write a private note…")=>`<label class="note">${label} <small>Optional</small><textarea rows="2" maxlength="2400" data-note="${k}" placeholder="${placeholder}">${esc(cur.notes[k])}</textarea></label>`
const next=(label="Continue",action="next",off=false)=>`<div class="bottom">${btn(action,label,'primary','',off)}</div>`
function brief(){
 let promo=run.i>0&&episodes[run.i-1][1]!==episodes[run.i][1]
 return caption("Week 1 · "+(promo?"New appointment":"Incoming brief"))+`<h2>${promo?'You’re now '+episodes[run.i][1]:run.i===0?'One last report before you take the lead':'A message from '+people[scene.from][0].split(' ')[0]}</h2><p>${scene.intro}</p>`+message(scene.from,scene.msg)+'<div class="aim"><b>Your goal</b> '+workshops[run.i][1]+'</div>'+next('Investigate')
}
function gather(){
 return caption('Week 1 · Investigation')+'<h2>What would you like to check first?</h2><p>There’s time to check two things before you decide. What would help you make a better call? Anything you open stays in your case file, and you can move on whenever you’re ready.</p>'+sources(true)+next(cur.sources.length?'Make a decision':'Proceed without checking')
}
function sources(open){
 return `<div class="sourcelist">${scene.files.map(([t,v],k)=>cur.sources.includes(k)?`<div class="read"><b>${icon('check')}${t}</b><p>${v}</p></div>`:open?btn('source:'+k,t,'source','file',cur.sources.length===2):'').join('')}</div>`
}
const used=(q,a)=>q.items.reduce((s,v,j)=>s+v[1]*(a[j]||0),0)
function allowed(q,a,j){
 const [,cost,max,,need,exclude]=q.items[j]
 return used(q,a)+cost<=q.limit&&(a[j]||0)<max&&(need==null||a[need])&&(exclude==null||!a[exclude])
}
const openingQuestions=[
 'If the number changes tonight, who can fix it?',
 'How do you think Mei will feel about the plan?',
 'What would make this time worthwhile for Iman?',
 'What do you hope Iman will tell you?',
 'What would a good first Friday look like for your new hire?',
 'Which piece of work can afford to wait?',
 'What will a shop notice the next time it calls?',
 'Which team might need extra help next week?',
 'What would help Iman feel safe enough to keep talking?',
 'Who could step in if your first choice was away?',
 'What would make you question your explanation?',
 'What do you think Nadia will tell the board?',
 'Who will the shops go to for an answer?',
 'What do you think the chair will ask you next?'
]
function decision(q,transfer=false){
 const j=currentRound(),a=cur.draft.allocation||[],sel=cur.draft.choice
 let options='',valid=false
 if(q.items){
 const sum=used(q,a)
 valid=sum<=q.limit&&(q.exact?sum===q.limit:sum>0||run.i===10)
 options=`<div class="balance"><b>${q.limit-sum} ${q.unit} left</b> of ${q.limit} <progress value="${sum}" max="${q.limit}"></progress></div>`+q.items.map(([name,cost,max,desc],i)=>`<div class="allocation"><div><b>${name}</b><small>${cost} ${q.unit} each · ${desc}</small></div><div class="counter">${btn('minus:'+i,'<span>Remove '+name+'</span>','sign','minus',!a[i]||q.items.some((it,k)=>it[4]===i&&a[k]))}<b>${a[i]||0}</b>${btn('plus:'+i,'<span>Add '+name+'</span>','sign','plus',!allowed(q,a,i))}</div></div>`).join('')
 }else{
 valid=sel!=null
 options=q.options.map((o,i)=>`<button class="choice ${i===sel?'selected':''}" data-act="pick:${i}" aria-pressed="${i===sel}"><span class="letter">${i===sel?icon('check'):String.fromCharCode(65+i)}</span><span><b>${o.name}</b>${o.words}</span></button>`).join('')
 }
 return caption(transfer?'Try it again · New situation':'Week 1 · Decision '+(j+1)+' of '+scene.rounds.length)+`<h2>${q.question}</h2>`+message(q.who,q.text)+options+note('d'+j,transfer?"What would you try differently this time?":j===0?openingQuestions[run.i]:"What do you think will happen next?","Jot down why you’re leaning this way and what you’re unsure about.")+next(transfer?"Try this approach":"Go with this choice","commit",!valid)
}
function allocation(q,a,i=run.i){
 const amounts=q.items.map((v,k)=>v[1]*(a[k]||0)),left=q.limit-used(q,a)
 const name=q.items.map((v,k)=>amounts[k]?v[0]+' '+amounts[k]:null).filter(Boolean).concat(left?['Held '+left]:[]).join(' · ')+' ('+q.unit+')'
 const [x,y,z,w]=amounts
 const result={
 2:[x>=10?'You’ve had time to hear why Iman wants a few months in Product.':'You’re still guessing what Iman hopes to get from the Product role.',y>=10?'The shop that’s been waiting longest finally gets an answer.':'Jo picks up two urgent calls while you’re talking.',z>=10?'Iman tries a shorter explanation out loud and gets to the point much sooner.':'Iman still needs a chance to practise his pitch out loud.'],
 5:[x===8?'Evan can book the campaign for every region.':x?'Evan can run the campaign for existing shops. The new regions will have to wait.':'Evan has to give up the ad booking.',z?'The team fixes the cause of the reporting problem and drops the daily check.':y?'The report works again, as long as someone checks it each morning.':'The fault is still there. Someone needs to go through the report by hand.',w?'You now have a second person who can check unusual cases.':'The new hire still needs someone alongside them for unusual cases.'],
 7:[x?'Shops in North get answers to everyday questions sooner.':'On busy days, calls from North start to pile up.',y?'The South team has time to write down what it does when a shop goes offline.':'South still has to call the central team when an order looks unusual.',z>1?'The central team can help on busy days and teach people in the regions.':z?'The central team can help one region at a time when it gets busy.':'If someone calls in sick, the central team has nobody to step in.'],
 9:[amounts.filter(v=>v).length>1?'More than one person gets to practise making a decision while you watch.':'You spend all four sessions with one person.',amounts.filter(v=>v>=2).length===2?'Two leads get to try again after hearing your feedback.':'Only one lead gets a chance to try again after hearing your feedback.',z?'The South lead practises handling an outage.':'The South lead doesn’t get to practise handling an outage with you.'],
 10:[x?'You’ve secured the new city. Now you need to deal with the extra calls from those shops.':w?'You’ll get to test demand in one city, but a competitor can still sign the shops.':'A competitor takes the opportunity to open in the new city.',y?'Ravi can test changes without touching live orders.':'Ravi will need to test changes during a live shift.',z?'Shops can look up their open cases themselves.':'Support still has to sort through incoming requests one at a time.'],
 13:[!x?'The same people who produced the figures will still have to check their own work.':!y?'A shop owner working alone still won’t have anyone to double-check a pickup.':'Shops can still get duplicate messages when the system tries to send one again.',"The chair turns to you. “If that happens tomorrow, who’s responsible for taking care of it?”"]
 }[i].join(' ')
 return {name,result,skill:q.skill,words:q.question}
}
function choose(q,c){return q.items?allocation(q,c):q.options[c]}
function toolNote(i,key){
 const [title,type,url,definition]=library[key]
 const [opening,application]=episodeNotes[i][key]
 return {title,type,url,body:[opening,definition,application]}
}
function lesson(i,keys){
 return keys.map(k=>{const {title,type,url,body}=toolNote(i,k);return `<details><summary>${title}</summary><div class="lesson">${caption(type)}${body.map(t=>'<p>'+esc(t)+'</p>').join('')}<a target="_blank" href="${url}" rel="noopener noreferrer">Read the source</a></div></details>`}).join('')
}
const practice=[
"You’ve just got on the train and your phone is about to die. What two lines would you send a colleague so they can finish Monday’s report without you?",
"Evan has to call the partner in five minutes. In two sentences, tell him what you counted, what he can promise and when you’ll have another update.",
"Write down what Iman is trying to get better at, using his words. What would you ask to check you’ve understood him?",
"Write a note Iman could keep beside his screen. When should he sound the alarm, who can help if you’re away, and when will you both look at how it’s going?",
"Two colleagues who also qualified want to know how you made your decision. What can you tell them about the process while keeping Mei’s conversation private?",
"Put the work you delayed in the order you’d pick it up again. Who will take the first job and when? What would convince you to stop checking it by hand?",
"Write the note you wish you’d had at 10 this morning. Start with the oldest open case. Who can make the call, and what happens if they don’t reply?",
"Tell the two regional leads what they can decide locally and when to bring you in. What will you look at together in six weeks?",
"Pick an edit you could show Daniel. Write the message you’d send him about what you saw and how you’ll follow up. Could you do it without identifying who spoke to you?",
"Imagine you’re away tomorrow. Give two different leads a decision they can each make without you. Which decision should wait?",
"Write a short note for Finance. What do you think is going wrong, what did you fund, what did you turn down and what might make you change your mind?",
"Nadia has time for a few lines. What’s moved to the new service? Who could still be affected if it fails? When will you check again?",
"Write a message a shop owner could use with a customer waiting. Say what you know, what’s still unclear, what to do now and when you’ll be back in touch.",
"Write what you’d like the board to record. Who will look after the risk you couldn’t fund? Who can question the figures? What should you be able to show in 90 days?"
]
function reflection(){
 return caption('Private reflection')+'<h2>Look back before moving on</h2><p>'+scene.reflect+'</p>'+'<div class="quote"><b>What would you actually say?</b><p>'+practice[run.i]+'</p>'+note('practice','Your draft')+'</div>'+note('reflection','What did you learn?','What surprised you once you saw how it played out?')+'<h3>What mattered most to you?</h3>'+['Protecting the outcome','Developing someone','Keeping trust','Something else'].map((t,i)=>btn('reason:'+i,t,cur.reason===i?'chip selected':'chip')).join('')+next('Meet Mr. Ahmad','next',cur.reason==null)
}
function mentor(){
 let probe=['What would have to happen for you to say, “I’m okay with missing this deadline”?','Did the person get a say in how they learned?','Who else was counting on you, and what would you say to them about the choice you made?','What else was on your mind? Imagine a colleague you respect disagrees with you. What would they say?'][cur.reason]
 return caption('Private coaching')+'<h2>With Mr. Ahmad</h2>'+message(11,scene.coach)+'<p>'+probe+'</p>'+note('reply','Your response')+'<h3>Tools for this decision</h3>'+lesson(run.i,scene.tools).replace('<details>','<details open>')+next('See a worked example')
}
function log(e,i,notes=false){
 return e.decisions.map((v,k)=>`<div class="entry">${caption(v.skill)}<b>${esc(v.name)}</b><p>${esc(v.result)}</p>${badge(assess(i,k,e).level)}<p>${esc(assess(i,k,e).why)}</p>${notes&&e.notes['d'+k]?'<blockquote>'+esc(e.notes['d'+k])+'</blockquote>':''}</div>`).join('')
}
function review(){
 return caption('Episode '+num(run.i)+' · '+episodes[run.i][0])+'<h2>Your review with Mr. Ahmad</h2>'+episodeReview(run.i,cur)+'<h3>Could you explain your decision to a colleague?</h3><p>Try telling them what you did, why you did it and how you’d know if it worked. How much of that can you explain right now? Only you see this self-check.</p>'+['I’m still unsure','I can explain part of it','I can explain all three'].map((v,k)=>btn('rate:'+k,v,cur.rating===k?'chip selected':'chip')).join('')+note('lesson','What would you do differently?')+'<h3>Revisit the tools</h3>'+lesson(run.i,scene.tools)+next('Read the episode lesson')
}
function content(){
 switch(run.phase){
 case 'week':return weeklyBrief()
 case 'weekResult':return weeklyResult()
 case 'weekClose':return weekClose()
 case 'brief':return brief()
 case 'gather':return gather()
 case 'round':return decision(scene.rounds[currentRound()])
 case 'result':return feedbackReceipt()
 case 'example':return workedExample()
 case 'drill':return drill()
 case 'reflect':return reflection()
 case 'mentor':return mentor()
 case 'transfer':return decision(scene.transfer,true)
 case 'review':return review()
 case 'takeaway':return takeaway()
 case 'end':return report()
 }
}
function render(keep=false,focus=''){
 sync()
 document.body.classList.toggle('playing',!home)
 if(keep&&!home&&$('.paper'))$('.paper').innerHTML=content()
 else app.innerHTML=home?cover():frame(content())
 if(keep&&!home&&$('[data-act=case]'))$('[data-act=case]').innerHTML=icon('file')+'Case file'+(cur.sources.length?' ('+cur.sources.length+')':'')
 if(!keep){window.scrollTo(0,0);$('.paper')?.focus({preventScroll:true})}
 if(focus)document.querySelector('[data-act="'+focus+'"]')?.focus({preventScroll:true})
}
function update(phase,keep=false,focus=''){
 run.phase=phase
 if(phase==='review'&&cur.score==null)recordScore(run,run.i)
 save();render(keep,focus)
}
function show(title,html){
 panel.innerHTML=`<div class="modalbar"><h2 id="paneltitle">${title}</h2>${ib('close','Close','close')}</div><div class="modalbody">${html}</div>`
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
}
function mapView(){
 let rows=''
 episodes.forEach(([t,role,when,m],i)=>{
 if(i<offset())return
 const e=run.history[i],done=e?.done,current=i===run.i&&!done,locked=!current&&!done
 if(!i||episodes[i-1][1]!==role)rows+='<h3>'+role+'</h3>'
 const score=e?.score!=null?'<strong class="mapScore">'+scoreText(e.score)+'</strong>':''
 const label=done?'Review and lesson':current&&score?'Finish your review':when+' · 4 simulated weeks'
 const row=btn(done?'reviewScore:'+i:'start',`<b>${num(i)}</b><span>${t}<small>${label}</small></span>${score||icon(current?'play':'lock')}`,'maprow','',locked)
 rows+=done?'<div class="scoredRow">'+row+ib('replay:'+i,'Replay episode '+num(i),'replay','replayIcon')+'</div>':row
 })
 show("Career path",(run.phase==='end'?btn('start','Overall score · '+scoreText(careerAssessment().score)+' · View report','secondary'):'')+'<p>'+total()+' of '+(14-offset())+' complete. Choose a completed episode to read your feedback and lesson. Use the replay arrow to try it again in a separate save.</p>'+rows+btn('executive','Practise the executive episodes','secondary','bag'))
}
function directory(){
 show('People at Tepi','<p>Tepi helps people in Kuala Lumpur reserve things online and pick them up at a local shop. Product decides what we publish, Operations makes sure the shops can deliver what we promise, and Growth negotiates the deals. Here’s who you’ll be working with.</p>'+people.map(([name,role,bio],i)=>`<details><summary>${face(i)}<span>${name}<small>${who(i,run.i)}${i===0&&run.history[4]?.decisions[1]?.choice===2?' · Former employee':''}</small></span></summary><p>${bio}</p></details>`).join(''))
}
function journal(){
 show('Decision journal','<p>Saved privately in this browser. Your writing is never graded automatically. The journal export includes your private notes.</p>'+run.history.map((e,i)=>e.inherited?'':'<details><summary>'+num(i)+' · '+episodes[i][0]+'</summary>'+log(e,i,true)+weekLog(i,e)+(e.done||i===run.i&&run.phase==='takeaway'?revisitLesson(i):'')+(e.score!=null?'<details><summary>Mr. Ahmad’s review · '+scoreText(e.score)+'</summary>'+episodeReview(i,e)+'</details>':'')+Object.entries(e.notes).filter(([k])=>!/^d\d+$/.test(k)).map(([k,v])=>'<p><b>'+k+'</b> '+esc(v)+'</p>').join('')+((e.done||i===run.i&&['mentor','example','drill','transfer','review','takeaway','end'].includes(run.phase))?lesson(i,episode(i,run.history).tools):'')+'</details>').join('')+btn('download','Export private journal','primary','book'))
}
function download(){
 const plain=run.history.map((e,i)=>e.inherited?'':[num(i)+' — '+episodes[i][0],episodes[i][1],e.score!=null?reviewExport(i,e):'',...e.decisions.map((v,k)=>v.name+' — '+v.words+'\n'+(e.notes['d'+k]?'My expectation: '+e.notes['d'+k]+'\n':'')+v.result+exportFeedback(i,e,k)),weekExport(i,e),e.done?exportPractice(i,e):'',e.done||i===run.i&&run.phase==='takeaway'?lessonText(i):'',...Object.entries(e.notes).filter(([k])=>!/^d\d+$/.test(k)).map(([k,v])=>k+': '+v),e.done?'Workplace practice: '+episode(i,run.history).task:'',e.rating!=null?'Self-assessment: '+['I’m still unsure','I can explain part of it','I can explain all three'][e.rating]:''].join('\n\n')).join('\n\n———\n\n')
 let link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['THE FRIDAY BRIEF\nPrivate leadership journal\n\n'+(run.phase==='end'?assessmentBody(careerAssessment(),true)+'\n\nMy action, reviewer and review date\n'+(cur.notes.plan||'')+'\n\n':'')+plain],{type:'text/plain;charset=utf-8'}));link.download='Friday-Brief-Journal.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000)
}
function runs(){
 show("Saved games","<p>Progress stays in this browser. Clearing browser data will erase these saves. Switch between different routes below.</p>"+state.runs.map((r,i)=>'<div class="saveRow">'+btn('switch:'+i,'<span>Run '+(i+1)+(i===state.active?' · Current':'')+'<small>'+episodes[r.i][0]+' · Week '+episodeWeek(r)+' · '+r.history.filter(x=>x.done).length+' complete</small></span>','text')+btn('delete:'+i,'Delete','text danger')+'</div>').join('')+btn('new','New game','primary','plus'))
}
function switchTo(i){
 state.active=i;sync();run.started=true;panel.close();home=false;update(run.phase)
}
function create(i=0,replay=false){
 const r=fresh()
 r.i=i;r.executive=!!(i&&run.executive);r.history=JSON.parse(JSON.stringify(run.history.slice(0,i)))
 if(replay)r.history.push({sources:[],decisions:[],draft:{},notes:{},comparison:previousOutcomes(i,run.history[i])})
 state.runs.push(r);switchTo(state.runs.length-1)
}
function handle(act){
 const [a,arg]=act.split(':'),k=Number(arg),j=currentRound()
 if(weeklyAction(act,a,k))return
 if(tutorAction(a,k))return
 switch(a){
 case 'close':panel.close();break
 case 'sound':sound();break
 case 'home':panel.close();home=true;render();break
 case 'start':panel.close();home=false;run.started=true;tone(440);tone(659,.13);update(run.phase);break
 case 'map':mapView();break
 case 'people':directory();break
 case 'journal':journal();break
 case 'download':download();break
 case 'print':window.print();break
 case 'runs':runs();break
 case 'switch':switchTo(k);break
 case 'new':create();break
 case 'executive':show('Executive practice','<p>Start a separate four-episode run as Director of Technology and Digital. You inherit an exception-based review rule, a deputy who chairs partner meetings and a South lead who has practised incident recovery.</p><p>Only your four episodes count towards the report. You can return to the main story in Saved games.</p>'+btn('advanced','Start as director','primary'));break
 case 'advanced':{
 const r=fresh();r.i=10;r.executive=true
 r.history=Array.from({length:10},()=>({inherited:true,sources:[],decisions:[],notes:{}}))
 r.history[1].decisions=[{choice:1},{choice:1}]
 r.history[9].decisions=[{choice:[1,1,2]},{choice:1},{choice:0}]
 state.runs.push(r);switchTo(state.runs.length-1);break
 }
 case 'delete':show('Delete run '+(k+1)+'?', '<p>All decisions and private notes in this run will be permanently removed from this browser.</p>'+btn('remove:'+k,'Delete this run','primary')+btn('runs','Cancel','text'));break
 case 'remove':state.runs.splice(k,1);if(!state.runs.length)state.runs=[fresh()];state.active=Math.min(state.runs.length-1,Math.max(0,state.active-(k<state.active?1:0)));sync();save();home=true;render();runs();break
 case 'reviewScore':{
  const e=run.history[k]
  if(!e?.done||e.score==null)break
  show('Episode '+num(k),btn('map','Back to career path','text','map')+'<h3>'+esc(episodes[k][0])+'</h3>'+revisitLesson(k)+episodeReview(k,e)+btn('replay:'+k,'Replay this episode','secondary','replay')+btn('map','Career path','text','map'))
  break
 }
 case 'replay':show('Replay episode '+num(k)+'?', '<p>Your original run will stay intact. Choose where to restart “'+episodes[k][0]+'”.</p>'+btn('fork:'+k,'Replay from Week 1','primary','replay')+'<h3>Keep the opening decisions</h3>'+(run.history[k].weeks?.length?run.history[k].weeks.map((v,n)=>replayWeekButton(k,n)).join(''):replayWeekButton(k,0,'Play Weeks 2–4'))+btn('map','Cancel','text'));break
 case 'fork':create(k,true);break
 case 'menu':show('Game menu','<div class="menu">'+[['map','Career path','map'],['people','People','people'],['journal','Decision journal','book'],['help','How to play','help'],['runs','Saved games','save'],['home','Title screen','home']].map(([ac,l,s])=>btn(ac,l,'text',s)).join('')+'</div><p>'+notice()+'</p>');break
 case 'case':show(episodes[run.i][0],'<p>'+scene.intro+'</p>'+message(scene.from,scene.msg)+sources(false)+log(cur,run.i,true)+weekLog(run.i,cur));break
 case 'help':show('How to play','<p>You start as a senior data analyst at Tepi. Across eight years and seven roles, you’ll take responsibility for decisions that affect other people.</p><h3>Week 1 · Investigate</h3><p>Open up to two sources before acting. A source may reveal information or secure a commitment. Revisit what you know in the case file.</p><h3>Make the call</h3><p>Select a response or allocate resources. Predict who will benefit and who will carry the cost. Once committed, choices become part of your history.</p><h3>Weeks 2–4 · See what follows</h3><p>Each week brings evidence of what happened after your last decision. Compare it with your prediction, then choose how to respond. At the end of Week 4, look back at what lasted.</p><p>Mr. Ahmad will tell you what he thinks of each choice and why. He looks at what you knew when you made the call. Sometimes you’ll take a risk and get lucky. Your private notes are yours alone and don’t affect his feedback.</p><p><b>Strong</b> means you made good use of what you knew. <b>Defensible</b> means your choice makes sense, but there’s a downside you’ll need to manage. <b>Risky</b> means you’ve left a problem you could have prevented. <b>Misstep</b> means you missed a key fact or went against an agreement.</p><h3>Practise and compare</h3><p>Compare responses, study the worked example, then try two new decisions. Retry practice freely. The final application counts in your career history. Open your journal to review feedback.</p><h3>Your episode score</h3><p>At the end of each episode, Mr. Ahmad gives you a score out of 10. His lesson takes you through the idea behind the decision, a worked example and a way to try it at work. You can reopen both the review and lesson in Career path.</p><p>'+scoreRule+'</p><h3>Your leadership assessment</h3><p>At the end, Mr. Ahmad compares decisions across your career, explains your strengths and picks two skills for a 90-day development plan. Every completed episode counts equally towards your overall score. Print your report or export it with your lessons and private notes.</p><h3>Pause or replay</h3><p>Play at your own pace. Each episode spans four simulated weeks. Advance whenever you are ready. For a shorter run, choose executive practice at the bottom of Career path.</p><p>Progress saves on this browser. Choose an episode in Career path or a week in your journal to replay it in a separate save. Use Saved games to switch or delete runs. Private notes stay local unless you export them.</p><p>All events and colleagues are fictional. The report supports learning and is unsuitable for employment decisions.</p>'+btn('close','Got it','primary'));break
 case 'source':if(cur.sources.length<2&&!cur.sources.includes(k)){cur.sources.push(k);tone(490);update('gather',true)}break
 case 'pick':cur.draft.choice=k;tone(380);update(run.phase,true,act);break
 case 'plus':case 'minus':{
  let q=scene.rounds[j],v=cur.draft.allocation??=q.items.map(()=>0)
  if(a==='plus'&&allowed(q,v,k))v[k]++
  if(a==='minus'&&v[k])v[k]--
  tone(290+used(q,v)*20);update('round',true,act);break
 }
 case 'reason':cur.reason=k;update(run.phase,true,act);break
 case 'rate':
  cur.rating=k;save()
  document.querySelectorAll('.paper [data-act^="rate:"]').forEach(b=>{
   b.classList.toggle('selected',b.dataset.act===act)
   b.setAttribute('aria-pressed',String(b.dataset.act===act))
  })
  break
 case 'commit':{
  let q=scene.rounds[j]||scene.transfer,c=q.items?cur.draft.allocation||q.items.map(()=>0):cur.draft.choice
  if(c==null)return
  cur.decisions.push({...choose(q,c),choice:c})
  cur.draft={};tone(392);tone(523,.12);update('result');break
 }
 case 'reportPart':document.getElementById('report-'+k)?.focus();break
 case 'backReview':update('review');break
 case 'next':{
  if(run.phase==='review'){update('takeaway');break}
  if(run.phase==='takeaway'){
   cur.done=true;tone(392);tone(494,.14);tone(587,.28)
   if(run.i===13)update('end')
   else{run.i++;run.phase='brief';sync();update('brief')}
  }else update(({brief:'gather',gather:'round',result:j<scene.rounds.length?'round':j===scene.rounds.length?'reflect':'review',reflect:'mentor'})[run.phase])
  break
 }
 }
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&!b.disabled)handle(b.dataset.act)})
app.addEventListener('input',e=>{if(e.target.dataset.note){cur.notes[e.target.dataset.note]=e.target.value;save()}})
panel.addEventListener('click',e=>{if(e.target===panel&&e.target.getBoundingClientRect().left>e.clientX||e.target===panel&&e.clientX>panel.getBoundingClientRect().right)panel.close()})

// Older saves contain snapshots of the old dialogue. Refresh the text from
// the same choices, leaving notes, attempts and progression alone.
function refreshCopy(r){
 r.history.forEach((e,i)=>{
  if(e.inherited||!e.decisions.length)return
  const story=episode(i,r.history)
  e.decisions.forEach((v,j)=>{
   const q=story.rounds[j]||story.transfer
   const copy=q.items?allocation(q,v.choice,i):q.options[v.choice]
   Object.assign(v,{name:copy.name,words:copy.words,result:copy.result})
  })
  if(!e.weeks?.length)return
  const {weeks}=arc(i,e)
  e.weeks.forEach((v,j)=>Object.assign(v,weeks[j].options[v.choice],{title:weeks[j].title}))
 })
}
state.runs.forEach(refreshCopy)
loadScores()
render()
