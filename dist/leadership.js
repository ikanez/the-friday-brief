// Lessons and reports are rebuilt from the active save. No cross-run totals.
function lessonArticle(i){
 const x=chapterLessons[i]
 return '<article class="reading">'+caption('Episode '+num(i)+' · The lesson with Mr. Ahmad')+
 '<h2>'+esc(x.title)+'</h2><p class="opening">'+esc(x.hook)+'</p>'+
 '<h3>'+esc(x.idea)+'</h3><p>'+esc(x.theory)+'</p><p>'+esc(x.mechanism)+'</p>'+
 '<div class="sample">'+caption('A worked example')+'<b>'+esc(x.exampleTitle)+'</b>'+
 x.example.split('\n\n').map(t=>'<p>'+esc(t)+'</p>').join('')+'</div>'+
 '<h3>Where it gets tricky</h3><p>'+esc(x.limit)+'</p>'+
 '<h3>Try this with your team</h3><p>'+esc(x.action)+'</p>'+
 '<div class="lessonEnd">'+caption('One thing to remember')+esc(x.takeaway)+'</div>'+
 '<h3>Explore the ideas</h3>'+lesson(i,x.refs)+'</article>'
}
function revisitLesson(i){
 return '<details class="revisit"><summary>Lesson · '+esc(chapterLessons[i].title)+'</summary>'+lessonArticle(i)+'</details>'
}
function takeaway(){
 return lessonArticle(run.i)+note('experiment','Where could you try this?','Think of one situation, a colleague and a date to check back.')+
 '<div class="bottom">'+btn('backReview','Back to my review','text')+
 btn('next',run.i===13?'See my leadership assessment':'Complete episode','primary')+'</div>'
}
function lessonText(i){
 const x=chapterLessons[i]
 return ['Episode lesson · '+x.title,x.hook,x.idea,x.theory,x.mechanism,x.exampleTitle,x.example,
 'Where it gets tricky',x.limit,'Try this with your team',x.action,'One thing to remember',x.takeaway,
 ...Object.keys(episodeNotes[i]).map(k=>{
  const {title,type,url,body}=toolNote(i,k)
  return [title+' · '+type,...body,url].join('\n\n')
 })].join('\n\n')
}

function careerAssessment(){
 const chapters=[],groups={}
 let count=0,open=0
 run.history.forEach((e,i)=>{
  if(!e.done||e.inherited)return
  const [opening,weeks,last]=decisionTopics[i]
  const {rows}=evaluateEpisode(i,e)
  chapters.push({i,score:e.score})
  count+=rows.length
  for(const v of rows){
   if(v.open){open++;continue}
   const key=v.n!=null?weeks[v.n]:v.j===e.decisions.length-1?last:opening[v.j]
   const group=groups[key]??=[]
   group.push({...v,i})
  }
 })
 const span=rows=>new Set(rows.map(v=>v.i)).size
 const skills=Object.entries(groups).map(([key,rows])=>{
  const strong=rows.filter(v=>v.level===3),weak=rows.filter(v=>v.level<2)
  const avg=rows.reduce((sum,v)=>sum+v.points,0)/rows.length
  return {...leadershipTopics[key],key,rows,avg,strong,weak,span:span(rows),riskSpan:span(weak),strongSpan:span(strong)}
 }).sort((a,b)=>b.avg-a.avg||b.rows.length-a.rows.length)
 const strengths=skills.slice(0,2)
 // Break ties in favour of the skill where setbacks recurred in more episodes.
 const priorities=skills.slice(2).sort((a,b)=>a.avg-b.avg||b.riskSpan-a.riskSpan||b.rows.length-a.rows.length).slice(0,2)
 const tenths=chapters.reduce((sum,c)=>sum+Math.round(c.score*10),0)
 return {chapters,skills,strengths,priorities,count,open,score:Math.round(tenths/chapters.length)/10}
}
function decisionRef(v){
 return 'Episode '+num(v.i)+' · '+v.label+' · '+v.points+'/10'
}
function skillReading(s,positive){
 const {rows,strong,weak,strongSpan,riskSpan}=s
 const strongest=strong.length?strong:rows.filter(v=>v.level===2)
 const opportunities=rows.filter(v=>v.points<10)
 const showBest=positive&&strongest.length>0
 const pool=showBest?strongest:opportunities.length?opportunities:rows
 const pick=showBest?pool.at(-1):pool.reduce((a,b)=>b.points<=a.points?b:a)
 let read
 if(showBest){
  read=strong.length?(strongSpan>1?'I saw strong choices in '+strongSpan+' different episodes. '+s.strength:
    'I’d build on this moment. The strong choices here came from just one episode, so I’d like to see how you handle a similar call in a different setting.'):
    'There’s a judgement call here you can build on. You had a reasonable case for your choice, even though another approach could have left you with less to manage.'
  if(weak.length)read+=' You also had '+weak.length+' lower-rated '+(weak.length===1?'decision':'decisions')+' in this area. I’d look closely at what changed between situations.'
 }else if(weak.length){
  read=(riskSpan>1?'I’d put this near the top of your list. Risky choices or missteps came up in '+riskSpan+' different episodes. ':
    'I’d revisit this situation before drawing a bigger conclusion. The risky choices or missteps here were confined to one episode. ')+s.risk
 }else{
  read=(opportunities.length?'The points you gave up here came from defensible choices. I’d use this as a chance to explore the cost of a trade-off. ':'You earned full marks here. Let’s make the next attempt a little harder. ')+s.stretch
 }
 const second=showBest?rows.find(v=>v.i!==pick.i&&v.level<2)||strongest.find(v=>v.i!==pick.i):
   rows.find(v=>v.i>pick.i&&v.level===3)||weak.find(v=>v.i!==pick.i)||strong.find(v=>v.i!==pick.i)
 const compare=second?(second.level===3?'Another strong choice':second.level===2?'Another judgement call':'A decision worth revisiting')+' · Episode '+num(second.i)+' · '+second.name+'\n'+second.why:''
 const alt=pick.alt
 const change=!showBest&&pick.points<10?[
  pick.advice,alt&&alt.name,alt&&!alt.plan&&alt.words,alt&&alt.why
 ].filter(Boolean).join('\n'):''
 return {read,pick,change,compare}
}
function skillSummary(s){
 return scoreText(s.avg)+' · '+s.rows.length+' '+(s.rows.length===1?'decision':'decisions')+(s.span>1?' across ':' in ')+s.span+' '+(s.span===1?'episode':'episodes')
}
// Compare the first and last observations in two roles, without inferring a trend from two cases.
function careerPair(skills,covered){
 const candidates=skills.filter(s=>episodes[s.rows[0].i][1]!==episodes[s.rows.at(-1).i][1])
 const gap=s=>s.rows.at(-1).i-s.rows[0].i
 const s=candidates.sort((a,b)=>Number(covered.includes(a))-Number(covered.includes(b))||gap(b)-gap(a))[0]
 if(!s)return
 const first=s.rows[0],last=s.rows.at(-1)
 const question={
  C:'Who got a chance to try something difficult again after hearing what needed to change?',
  D:'If you were unavailable, who knew exactly what they could approve and where they needed help?',
  E:'Which piece of evidence could have changed your mind before you committed?',
  P:'Who would have had to rearrange their week to make your promise possible?',
  T:'How could someone with less authority have challenged the decision safely?',
  R:'Could the next person on duty have spotted when it was unsafe to carry on?',
  M:'What would the person who received your message have done next?'
 }[s.key]
 return {s,first,last,question}
}
function assessmentBody(data,plain=false){
 const {chapters,skills,strengths,priorities,count,open,score}=data
 const parts=[]
 const put=(tag,text,cls='')=>{
  if(text)parts.push(plain?text:'<'+tag+(cls?' class="'+cls+'"':'')+'>'+esc(text)+'</'+tag+'>')
 }
 const markup=html=>{if(!plain)parts.push(html)}
 let section=0
 const heading=t=>parts.push(plain?t:'<h3 class="sectionHead" id="report-'+(section++)+'" tabindex="-1">'+esc(t)+'</h3>')
 const p=t=>put('p',t)
 const label=t=>put('div',t,'cap')
 const bold=t=>put('b',t)
 const all=skills.flatMap(s=>s.rows)
 const wins=all.filter(v=>v.level===3).length
 const slips=all.filter(v=>v.level<2).length
 const broad=chapters.length===14
 const [top]=strengths,[low]=priorities
 const flat=skills.every(s=>s.avg===top.avg)
 if(plain)parts.push('Mr. Ahmad’s leadership assessment · '+scoreText(score))
 else markup('<div class="scoreCard"><div class="by">'+face(11)+'<span><b>Mr. Ahmad</b><small>Overall score</small></span><strong class="scoreNumber">'+score.toFixed(1)+'<span> / 10</span></strong></div></div>')
 p('I went back through your '+count+' decisions across '+(broad?'all 14 episodes.':'the '+chapters.length+' episodes you played. I left out the career history you inherited in executive practice.')+
  ' I found '+wins+' strong '+(wins===1?'call':'calls')+' and '+slips+' '+(slips===1?'choice':'choices')+' I’d flag as risky or a misstep. The rest involved judgement calls.')
 p(flat?'Your averages are tied across the skills I could assess. I’ve picked a few examples to explore with you.':
  'Your highest average was in '+top.title.toLowerCase()+' ('+scoreText(top.avg)+'). I’d start your next round of practice with '+low.title.toLowerCase()+' ('+scoreText(low.avg)+'). '+(slips?'As you read, notice who had to deal with the consequences once you’d left the room.':'You avoided risky choices and missteps. I’d use the plan below to test whether your judgement holds up when the circumstances change.'))
 markup('<details class="scoreHelp"><summary>How I calculated your score</summary>')
 p('Each episode carries the same weight. I added the '+chapters.length+' episode scores shown in your career path, divided by '+chapters.length+' and rounded to one decimal place. '+scoreRule)
 p('For each skill I averaged the decision points assigned to that skill. '+(open?'I kept '+open+' automatic full-credit '+(open===1?'dilemma':'dilemmas')+' in your episode scores and left them out of the skill averages. ':'')+'A skill with just a few examples tells us less. This review describes your choices at Tepi. It can’t tell me how you perform at work.')
 if(chapters.some(c=>!run.history[c.i].weeks?.length))p('Some episodes came from an earlier save. I counted only the decisions you actually faced.')
 markup('</details>')
 const pair=careerPair(skills,[...strengths,...priorities])
 const hasRisks=priorities.some(s=>s.weak.length)
 const links=['Skills','Strengths','Priorities',...(pair?['Then and now']:[]),'90-day plan']
 markup('<nav class="reportLinks" aria-label="Report sections">'+links.map((name,i)=>btn('reportPart:'+i,name,'text smallBtn')).join('')+'</nav>')
 heading('Your leadership skills')
 if(!plain)p('Open a skill to see exactly which decisions counted towards it.')
 for(const s of skills){
  markup('<details class="markRow"><summary><span>'+esc(s.title)+'<small>'+s.rows.length+' '+(s.rows.length===1?'decision':'decisions')+' · '+s.span+' '+(s.span===1?'episode':'episodes')+'</small></span><strong>'+scoreText(s.avg)+'</strong></summary>')
  if(plain)parts.push(s.title+' · '+skillSummary(s))
  for(const v of s.rows){
   if(plain)parts.push(decisionRef(v)+' · '+v.name)
   else markup('<div class="entry">'+caption(decisionRef(v))+'<b>'+esc(v.name)+'</b><p>'+esc(v.why)+'</p></div>')
  }
  markup('</details>')
 }
 markup('<div class="bottom">'+btn('map','Your episode scores and lessons','secondary','map')+'</div>')
 for(const positive of [true,false]){
  heading(positive?(wins?'Leadership strengths to build on':'Where I’d look for a foothold'):(hasRisks?'Weaknesses and areas for improvement':'Where I’d stretch your judgement'))
  for(const s of positive?strengths:priorities){
   const {pick,change,read,compare}=skillReading(s,positive)
   markup('<section class="reading">')
   put('h4',s.title)
   label(skillSummary(s))
   p(read)
   markup('<div class="sample">')
   label(decisionRef(pick))
   bold(pick.name)
   p(pick.result||pick.reply)
   if(pick.later)p(pick.later)
   p(pick.why)
   markup('</div>')
   if(change){bold('How I’d approach it');p(change)}
   if(compare)p(compare)
   markup('</section>')
  }
 }
 if(pair){
  const {first,last,s,question}=pair
  heading('The same skill in two different jobs')
  p('I’d like you to compare your first and last decisions about '+s.title.toLowerCase()+'. Here’s the question I’d ask about both of them.')
  put('div',question,'lessonEnd')
  for(const v of [first,last]){
   label(decisionRef(v))
   bold(episodes[v.i][1]+' · '+v.name)
   p(v.why)
  }
  p(last.points>first.points?'You handled the later case more effectively. What did you do differently that you could take back to that first situation?':
   last.points<first.points?'You handled the earlier case more effectively. When the stakes went up, what made it harder to apply the same judgement?':
   last.points===10?'Both choices held up well. If you were coaching your successor, what detail would you teach them to notice first?':
   'I gave both decisions the same score. What could you do before the next meeting to make that question easier to answer?')
 }
 heading('Your 90-day development plan')
 p('I’d take two habits into your next three months. Pick a colleague who’ll see you try them, put three short reviews on the calendar and bring a real example to each one. Ask what they noticed before you share your own view.')
 for(const [stage,field] of [['Days 1–30 · Find a starting point','first'],['Days 31–60 · Practise with feedback','repeat'],['Days 61–90 · Try it in a different setting','transfer'],['Day 90 · Review the evidence','measure']]){
  markup('<section class="planStage">')
  put('h4',stage)
  for(const s of priorities){
   bold(s.aim)
   if(field==='first')label(s.title+' · '+scoreText(s.avg))
   p(s[field])
   if(field==='measure')p('Ask your colleague, “'+s.ask+'”')
  }
  markup('</section>')
 }
 p('At the last review, compare your first attempt with your latest one. Which decision can someone else now handle more confidently? If the evidence is mixed, change one thing and repeat the exercise before you call it a habit.')
 return parts.join(plain?'\n\n':'')
}
function report(){
 const data=careerAssessment()
 return caption('Private report · '+data.chapters.length+' episodes')+'<h2>Your leadership assessment</h2>'+
 assessmentBody(data)+note('plan','My action, reviewer and review date')+
 '<details><summary>Revisit your practice and weekly decisions</summary>'+summaryReport()+weekReport()+'</details>'+
 '<div class="bottom">'+btn('download','Export journal','secondary','book')+btn('print','Print report','primary')+'</div>'+
 btn('map','Replay a chapter','text','replay')+btn('home','Return home','text','home')
}
