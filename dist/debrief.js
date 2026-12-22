// Each letter follows a choice in the opening week and the player's last follow-up.
// Older saves may have the opening and application only.
function coachLetter(i,e){
 const pick=(j,...lines)=>lines[e.decisions[j].choice]
 const finish=(a,b)=>e.weeks?.length===3?[a,b][e.weeks[2].choice]:''
 const has=s=>e.sources.includes(s)
 const choice=j=>e.decisions[j].choice
 let opening,closing,dilemma,example
 switch(i){
 case 0:
  opening=pick(0,'You gave Lina a slide she could use straight away. The message on the train tells us what that bought you. People could read the answer, but only you could change it.','You gave Jo a checklist. I’m glad Jo tried it, because that’s how you discovered the step nobody else could do from the shared folder.','You let Mei run the check herself. That gave you something a checklist alone couldn’t tell you. You knew someone else could get the same answer.')
  closing=finish('By the last Friday, Jo could handle an unfamiliar case and knew when to call Farah. That’s the part of the handover I’d trust.','By the last Friday, you were still the person everyone needed to reach. Two calls during induction are a good clue about what to change first.')
  dilemma='If a partner needs a verified number in ten minutes, I’d send it myself. If Mei has already flagged two different totals, I’d settle that difference before making the slide prettier. Those are very different kinds of urgency.'
  example='I’d give Mei one late receipt and one brand-new reservation. Ask her to update the first and explain why the second needs Farah. Then have Jo repeat the check with your laptop shut. If Jo gets stuck, fix that step while you’re still together.'
  break
 case 1:
  opening=pick(4,'You paused the expansion at 87%. That protected the shops from a promise you couldn’t back up.','You asked for ten shops at 87%. '+(has(1)?'Your earlier call to Evan made that smaller deal possible.':'Without an earlier reservation, those ten places had already gone.'),'You waited for the late file. It brought 20 more confirmations, which still left you ten short. You didn’t know that at 10:35, so I’d judge the decision by what you gave up to wait.')
  closing=finish('Your first rule then went into training unchanged. Someone joining next month won’t know which part was a one-off response to that Friday.','I like that you put examples and a review date into the training note. Now you’ve seen how easily a local copy can lose the part people need most.')
  dilemma='The partner needed 900 confirmed pickups. A scan could never settle that question. The real judgement call was whether ten additional shops were worth daily checks and a missed training session.'
  example='I’d put “870 confirmed out of 1,000” in the first line. Then I’d ask Evan to confirm the ten places and Jo to name a backup. If either falls through, pause and give the partner a date for another look. Have Mei check the wording in the copy the regions actually receive.'
  break
 case 2:
  opening=pick(0,'Asking Iman what he wanted gave you a specific goal. He wanted to explain a shop’s problem without someone finishing his sentences.','Listening to the call together helped Iman hear the question beneath the conversation. The shop owner needed to know if she could hand over a parcel.','Four shops got an answer when you helped clear the queue. The cost was easy to miss. Iman was already talking about waiting six months for another chance.')
  closing=finish('Asking Lina to watch him handle an interruption gave you a way to see whether he could do that on his own.','Counting calls per hour tells you he can move faster. It still leaves you guessing whether the person at the other end knew what to do.')
  dilemma='Sometimes the oldest call really can’t wait. I’d take it first if a customer was stuck at the counter. When every busy morning cancels the same person’s development time, that person learns that asking for help changes nothing.'
  example='With 30 minutes, I’d try ten listening to Iman, ten on the oldest calls and ten practising an interruption. Ask him to start with the answer the shop needs. On the next call, listen for whether the owner can explain the next step back to him.'
  break
 case 3:
  opening=pick(1,'Keeping Iman on the shift let you see what he could do on his own. One early warning turned out to be unnecessary. Another saved four calls.','Both files arrived on time with Mei alongside Iman. That tells you the pair can do it. You still need an example of Iman making the call himself.','Giving the shift to Jo made service steadier. It also left Iman wondering whether he was being punished and what would earn the shift back.')
  closing=finish(e.weeks?.[1]?.choice===0?'Restoring solo duty made sense once you had seen the corrected route work twice.':'Giving him the shift back before testing the address meant he could follow the guide exactly and still lose an alert.','Checking a real receipt before handing the shift back gave him a clear finish line. The extra shift had a cost for Jo, too.')
  dilemma='I’d treat the two delays differently. Tuesday’s file reached Iman after four. On Wednesday he had it by two. He could still warn Operations even if he couldn’t promise an on-time finish. A missing message also deserves a check of the address before you assume someone ignored the rule.'
  example='I’d say, “If four o’clock looks doubtful at 3:30, send the warning. If nobody confirms it, phone the backup. We’ll compare your log with Operations in two weeks.” Try it once with Iman and apply the same test to Mei.'
  break
 case 4:
  opening=pick(0,'You hired A, who caught all four mistakes. Put yourself in Jo’s shoes the next morning. The numbers are right, but the file gives you no clue how to check the next one.','You hired B, who left a test Jo could run. That’s a useful way to spread expertise. It also means the whole team could repeat the same mistake if nobody adds the missing fourth check.')
  closing=finish('You gave the new hire permission to sign off before you’d tested that gap. I’d bring a second person back in for the next report.','By asking for one accurate report that a second person could reproduce, you tested the very thing the hiring exercise left open.')
  dilemma='I could make a case for either hire. If a wrong refund could reach customers today and nobody can review it, I’d lean towards A. If someone can supervise the next release and Mei keeps getting called back, I’d lean towards B. '+(has(2)&&has(3)?'You had both work samples in front of you. That’s what makes this a considered trade-off.':'I’d want both samples side by side before deciding how much of a risk I was taking.')
  example=pick(0,'Give A a new file and ask for a short guide to the four checks. Have Jo use it on a different file without A in the room. If Jo misses one, rewrite that step together before handing over approval.','Ask B to work through the missed calculation with Jo, then add it to the test. Put a similar mistake in a fresh practice file. Have each person run the check independently and explain why the number is wrong before letting B sign off alone.')
  break
 case 5:
  opening=choice(0)[2]?'You found room for the permanent repair. That saves people a daily check, but that time had to come from training or the campaign.':choice(0)[1]?'You got the report running again. Every day someone still has to check it by hand, so part of next week’s calendar is already spoken for.':'You left the report without a patch. Whoever checks it next is carrying work that doesn’t show up in the launch plan.'
  closing=finish(e.weeks?.[1]?.choice===1?'The matched runs gave you a reason to retire the extra check and move that person into training.':'When you removed the check without matching the two runs, a whole region went missing from the report.','Keeping the extra check for one more run bought time. The important part is agreeing what would let Ravi stop doing it.')
  dilemma='There were 18 days of work and 12 days available. Even a very good plan disappoints somebody. I’d ask whether the bigger loss is another month of manual checks or another launch with nobody trained to cover a reviewer.'
  example='One workable plan is four days on existing shops, four on the patch and three on training. Use the last day to plan the permanent fix with Ravi. If the fault keeps affecting customers, I’d spend those three training days on the repair instead and explicitly keep sign-off with an experienced reviewer.'
  break
 case 6:
  opening=pick(0,'You put scans and confirmations on one screen. Now Support can explain why a scanned parcel might still be waiting.','You shortened the time before Support sees a new record. For order 318 that matters. For order 624 the shop was offline, so there was no new record to show.')
  closing=finish('Asking the incoming shift to confirm who had the case made it much harder for a shop to disappear between two teams.','The chat message let the outgoing shift move on. It didn’t establish that another person had actually taken the case.')
  dilemma='A faster screen helps when the customer has confirmed and the data is late. A clearer description helps when the two teams disagree about what a scan means. Neither fixes order 771 sitting in a review queue until 4:30.'
  example='I’d take yesterday’s oldest order into the morning meeting and ask where it spent the most time. Before ten, agree who will call the shop and when. Tomorrow, check whether that call actually happened and which delay you can remove.'
  break
case 7:{
  const [north,south,central]=choice(0)
  opening='You put '+(2+north)+' analysts in North, '+(2+south)+' in South and '+(2+central)+' on central review. '+(central===2?'You gained room to train people, but both local queues still have just two analysts.':central?'You kept someone available to cover a gap. I’d check what that means for the region that didn’t gain a person.':'Two central reviewers can do the required checks until one of them takes a day off.')
  closing=finish('Making the change permanent halfway through the trial meant you judged it before you had comparable results from both regions.','You kept the trial open long enough to compare how long shops waited and how often somebody had to correct the first answer.')
  dilemma='North could use another person to answer a large number of routine requests. South needs somebody who understands what happens when a shop loses its connection. The same average waiting time could hide two very different problems.'
  example='I’d keep one extra person available centrally and put the other where shops wait longest for a correct answer. Agree on a six-week test. Check waiting times, corrections and what happens when someone takes leave before making the move permanent.'
  break
 }
 case 8:
  opening=pick(2,'You let Daniel keep leading reviews while another manager checked a sample. Seeing an objection in the notes is a start. I’d also want to know when the team first heard it.','You moved disputed staff decisions to another lead. That gave people a way to ask for help without asking Daniel to judge a complaint about himself.','You settled a disagreement by taking over the meetings. Then all three managers started sending you routine edits. That’s a lot of responsibility to take on without learning how Daniel handles a challenge.')
  closing=finish('You kept the recommendation within what someone actually saw. Daniel can practise a specific skill while Suri looks after the independent process.','You recommended Daniel for full authority on the strength of his releases. Those releases can’t tell Suri whether a colleague felt able to challenge him.')
  dilemma='Daniel caught real mistakes. He also removed a valid objection. Both can be true. And the other analyst’s request to work with customers tells us very little about Daniel’s behaviour. I wouldn’t count it as a second complaint.'
  example='I’d open the shared review log with Daniel and ask, “When did you hear this concern, and what did you do with it?” Have a peer watch the next two meetings. Keep a private route to Suri open, and leave anything that could identify the speaker out of the conversation.'
  break
 case 9:{
  const lead=['Daniel','the North lead','the South lead'][choice(1)],sessions=choice(0)[choice(1)]
  opening='You gave '+lead+' the partner meeting '+(sessions===0?'without a practice session first. That’s a tough place to discover what somebody thinks they’re allowed to offer.':sessions===1?'after one practice session. That gave you a first look, but no chance to see how they used feedback before facing the partner.':'after '+sessions+' practice sessions. You had a chance to see what changed after the first attempt.')
  closing=finish('Letting a second person take the call while South practised an outage showed you what would happen if two things went wrong together.','Your first choice got another turn. I’d still want to see a second person handle the call without asking Farah to step in.')
  dilemma='Giving somebody the meeting means letting them make real decisions. That includes sitting through an awkward silence. It doesn’t mean giving them permission to spend money you can’t authorise yourself.'
  example='I’d give the deputy these words to try. “I can agree to RM500 today. I’ll ask Finance about the extra RM400 and get back to you tomorrow. In the meantime, let’s settle the two service changes.” Then ask another lead to try it with a different amount.'
  break
 }
 case 10:
  opening=pick(0,'You suspected shops were leaving because pickups failed. '+(choice(1)[1]?'Funding the repair gave you a way to test that explanation.':'The budget left that repair out, so it’ll be hard to learn whether it would have kept those shops.'),'You thought a cluster of shops could share support costs. '+(choice(1)[3]?'A trial gives you a chance to see how many orders those shops actually send.':choice(1)[0]?'You committed to the launch before most interested shops had given you an order estimate.':'You didn’t fund the trial or the launch. How will you find out whether those shops would actually place enough orders?'),'You wanted to know how much we keep from an order after costs. '+(choice(1)[0]?'Putting RM4 million into the launch before answering that question made the gamble much bigger.':'That’s a useful question to settle before asking a new city to sign up.'))
  closing=finish('By the end you were asking for both the money left on each order and a team able to support it.','Signed orders are useful evidence of demand. On their own they tell you very little about what’s left after paying for support.')
  dilemma='The fall from 42 sen to 27 sen has two parts. Discounts cost another 8 sen and support costs another 7. Either could be worth paying if it keeps enough good business. The 12% rise in orders alone can’t answer that.'
  example='I’d compare a small group of trial shops with similar existing shops. Track what’s left after support and discounts, how many shops stay and how many calls they generate. Agree on the minimum return with Finance and a staffing limit with Operations before you release more money.'
  break
 case 11:
  opening=pick(1,'You paid to keep both systems staffed through a busy-day test. That gave shops a way back, at the cost of delaying a feature.','You kept a way back for the busiest district. For everyone else, the plan depended on someone being able to check an order by hand.','You kept a copy of the open orders and closed the old service. That copy can help with yesterday’s cases. It can’t process the next pickup during an outage.')
  closing=finish('Giving every shop the go-ahead went further than the tests could support. I’d correct that message before the next busy shift.','Naming the specific shops you could cover made the promise much easier for a shop owner to rely on.')
  dilemma='It’s fair to celebrate moving 90% of shops. It’s also true that the new service handles just 62% of orders. The savings depend on how much work still needs the old system. Both figures belong in the conversation.'
  example='I’d tell Nadia, “We’ve moved 1,080 shops, and the 120 still to go handle 38% of orders.” Before counting all the savings, time a busy shift with a shop working offline. Have one staff member try to verify a parcel and reach the backup without help from the project team.'
  break
 case 12:
  opening=pick(1,'You paused pickups across the affected regions. That reduced the chance of handing out a second parcel. It also left food sitting behind counters while the team checked the records.','You asked for a second person to check each pickup. A shop with one person on duty can only follow that instruction if somebody else answers the phone.','You reached for the backup plan you’d put in place earlier. The practical question for each shop was whether that plan could verify a new order or only tell them about an old one.')
  closing=finish('You kept the field work open long enough to test a callback and give each claim an owner. That’s a useful definition of recovery.','The software passed its test, but a shop still needed help with a claim. Closing the whole incident at that point left the shop to chase us.')
  dilemma='Two messages don’t prove that two parcels left the shop. I’d pause wherever we can’t verify a pickup. Where we can verify it independently, keeping the shop closed also has a real cost. The right call can differ from one counter to the next.'
  example='I’d tell shops, “If you can’t match the receipt, hold the parcel and call the duty lead. We’ll check back at 9:30 even if we’re still investigating.” Give someone the food and claims calls, then match the receipts to the records before clearing each disputed order.'
  break
 case 13:{
  const [audit,cover]=choice(1)
  opening=!audit?'You funded the software repair and a second checker for shops. Who gets to question a reassuring report when the people who wrote it are also checking it?':!cover?'You funded the repair and independent checks. The person alone behind the counter still needs somebody to call during an outage.':'You funded independent checks and help for the shops. That gives people a better chance to catch a duplicate, but the system can still send one.'
  closing=finish('Putting every objection through your office makes the next CTO the person who decides which criticism of their own work gets seen.','Giving a regional lead a direct route to the board means a concern can survive even if the next CTO disagrees with it.')
  dilemma='Every pair of investments leaves one real risk. I wouldn’t mark you down just because I might have picked a different pair. What matters is making the gap visible and giving somebody the right to act on it.'
  example='Here’s the line I’d put in the minutes. “'+(!audit?'A director outside the delivery team will compare a sample of original shop receipts with the weekly report.':!cover?'Operations will name a duty contact for every shop working alone and test a call during a busy shift.':'Engineering will track every repeat notice that reaches a shop and bring the repair back for funding if the checks miss one.')+' In 90 days the board will hear directly from a shop about whether this worked.”'
  break
 }
 }
 return {opening,closing,dilemma,example}
}
// These three questions deliberately have no risk-free option. Other ties
// can be the result of missing evidence, so the usual scale still applies.
const equallyValid=new Set(['7:3','11:3','13:1'])
const scoreRule='Each career decision counts equally. Strong earns 10 points, Defensible 7, Risky 3 and Misstep 0. In three dilemmas, every option involves an unavoidable trade-off. I give full credit for those choices and explain why in the individual review. I average the points and round once to one decimal place. Practice, notes and your self-check don’t change the score.'
function validPlans(q,a=[]){
 const j=a.length
 if(j<q.items.length)return Array.from({length:q.items[j][2]+1},(_,k)=>validPlans(q,[...a,k])).flat()
 const total=used(q,a)
 if(q.exact?total!==q.limit:total>q.limit||(!total&&q.unit!=='RM m'))return []
 if(a.some((k,t)=>k&&((q.items[t][4]!=null&&!a[q.items[t][4]])||(q.items[t][5]!=null&&a[q.items[t][5]]))))return []
 return [a]
}
function decisionPoints(level,open){return open?10:[0,3,7,10][level]}
function scoreText(value){return value.toFixed(1)+'/10'}
function episodeMarks(i,e,history){
 const rows=e.decisions.map((v,j)=>{
  const grade=assess(i,j,e,v.choice,history)
  const open=equallyValid.has(i+':'+j)
  return {...v,...grade,open,j,points:decisionPoints(grade.level,open),label:'Week 1 · Decision '+(j+1)}
 })
 const last=rows.pop()
 last.label='Final application'
 for(const [n,v] of (e.weeks||[]).entries()){
  rows.push({...v,n,points:decisionPoints(v.level,false),label:'Week '+(n+2)})
 }
 rows.push(last)
 return rows
}
function episodeScore(rows){
 return Math.round(10*rows.reduce((s,r)=>s+r.points,0)/rows.length)/10
}
function recordScore(r,i){
 const e=r.history[i]
 if(!e||e.inherited||e.decisions.length!==episode(i,r.history).rounds.length+1)return
 e.score=episodeScore(episodeMarks(i,e,r.history))
}
function loadScores(){
 let changed=false
 for(const r of state.runs)r.history.forEach((e,i)=>{
  if(!e.inherited&&(e.done||(r.i===i&&r.phase==='review'))&&e.score==null){
   recordScore(r,i)
   if(e.score!=null)changed=true
  }
 })
 if(changed)save()
}
function compareDecision(i,e,row,scene,follow){
 let options,question
 if(row.n!=null){
  const q=follow.weeks[row.n]
  question=q.title
  options=q.options.map((v,c)=>({...v,c}))
 }else{
  const j=row.j,q=scene.rounds[j]||scene.transfer
  question=q.question
  const choices=q.items?validPlans(q):q.options.map((v,c)=>c)
  options=choices.map(c=>{
   const v=q.items?allocation(q,c,i):q.options[c]
   return {...v,...assess(i,j,e,c),c,plan:!!q.items}
  })
 }
 const others=options.filter(v=>String(v.c)!==String(row.choice))
 const best=Math.max(...options.map(v=>v.level))
 const top=others.filter(v=>v.level===best)
 // Prefer the nearest equally well-rated feasible plan for a limited budget.
 if(options[0].plan){
  const distance=o=>o.c.reduce((sum,x,k)=>sum+Math.abs(x-row.choice[k]),0)
  top.sort((a,b)=>distance(a)-distance(b))
 }
 const alt=top[0]
 let advice=''
 if(row.open)advice='There’s no single best answer here. Every option leaves a real cost to manage, so each gets full credit.'
 else if(row.level<best)advice=top.length>1?'I see more than one stronger way to handle this. Here’s one I’d try.':'Here’s the approach I’d favour with the information you had.'
 else if(alt)advice='There’s more than one reasonable answer here. I’d give this other approach the same score. The difference is which risk you’re prepared to take.'
 if(best===2&&!row.open){
  const hints={
   '1:0':'Check with Mei about presenting or confirm who can take Iman’s calls before asking either of them to lead.',
   '1:1':'I’d check Jo’s pilot export before releasing a draft. It shows exactly what each figure counts.',
   '1:6':'A rehearsal with Iman and a named backup would make it easier to let the team publish without you.',
   '4:0':'I’d compare both work samples before the vote. Accuracy matters right away, while a reusable test can help every person on the next shift.'
  }
  const tip=hints[i+':'+row.j]
  if(tip)advice+=' '+tip
 }
 return {...row,question,alt,advice}
}
function evaluateEpisode(i,e){
 const story=episode(i,run.history),follow=e.weeks?.length?arc(i,e):null
 const rows=episodeMarks(i,e,run.history).map(v=>compareDecision(i,e,v,story,follow))
 const focus=rows.reduce((a,b)=>b.points<a.points?b:a)
 const strength=rows.filter(r=>r!==focus&&r.level===3).at(-1)
 return {rows,focus,strength,letter:coachLetter(i,e),story,total:rows.reduce((sum,r)=>sum+r.points,0)}
}
function otherApproach(row){
 const alt=row.alt
 return (row.advice?'<p>'+esc(row.advice)+'</p>':'')+(alt?
 '<div class="another"><b>'+esc(alt.name)+'</b>'+(alt.plan?'':'<p>'+esc(alt.words)+'</p>')+'<p>'+esc(alt.why)+'</p></div>':'')
}
function detailedDecision(v){
 return '<details class="markRow"><summary><span><small>'+esc(v.label)+'</small>'+esc(v.name)+'</span><strong>'+v.points+'/10</strong></summary>'+
 '<div class="markBody">'+badge(v.level)+'<p><b>'+esc(v.question)+'</b></p>'+(Array.isArray(v.choice)?'':'<p>'+esc(v.words)+'</p>')+
 '<b>What happened</b><p>'+esc(v.result||v.reply)+'</p>'+(v.later?'<p>'+esc(v.later)+'</p>':'')+
 '<b>My take</b><p>'+esc(v.why)+'</p>'+otherApproach(v)+'</div></details>'
}
function scoreCard(e,data){
 const {rows,total}=data
 return '<div class="scoreCard"><div class="by">'+face(11)+'<span><b>'+esc(people[11][0])+'</b><small>Episode score</small></span><strong class="scoreNumber">'+e.score.toFixed(1)+'<span> / 10</span></strong></div>'+
 '<div class="pointTrack" aria-hidden="true">'+rows.map(v=>'<i class="mark'+v.level+'"></i>').join('')+'</div>'+
 '<div class="scoreKey">'+[3,2,1,0].map(level=>{const n=rows.filter(v=>v.level===level).length;return n?'<span class="mark'+level+'">'+n+' '+levels[level]+'</span>':''}).join('')+'</div></div>'+
 (e.weeks?.length?'':'<p class="smallPrint">This earlier save covers the original decisions only. The three follow-up weeks weren’t part of that episode yet.</p>')+
 '<details class="scoreHelp"><summary>How I scored your decisions</summary><p>'+scoreRule+'</p><p>'+total+' points ÷ '+rows.length+' decisions = '+scoreText(e.score)+'</p></details>'
}
function episodeReview(i,e){
 const data=evaluateEpisode(i,e)
 const {rows,letter,focus:v,strength,story}=data
 const cost=v.points<10
 return '<div class="reviewBody">'+scoreCard(e,data)+
 '<h3>What stood out to me</h3><p>'+esc(letter.opening)+'</p>'+(letter.closing?'<p>'+esc(letter.closing)+'</p>':'')+
 (cost?'<h3>'+(v.level<2?'Where I’d change course':'A trade-off worth a closer look')+'</h3><div class="turningPoint">'+caption(v.label)+badge(v.level)+' <b>'+esc(v.name)+'</b><p>'+esc(v.later||v.result||v.reply)+'</p><p>'+esc(v.why)+'</p>'+otherApproach(v)+'</div>':
 '<p>You earned full credit on every decision here. I’d keep an eye on what happens when the circumstances change.</p>')+
 (strength?'<h3>What I’d keep doing</h3><p><b>'+esc(strength.label)+' · '+esc(strength.name)+'</b></p><p>'+esc(strength.why)+'</p>':'')+
 '<h3>Where judgement comes in</h3><p>'+esc(letter.dilemma)+'</p><div class="sample"><b>How I’d handle it</b><p>'+esc(letter.example)+'</p></div>'+
 '<h3>Walk through your decisions</h3><p class="smallPrint">Open any choice to see what followed, why it earned those points and where another approach could work.</p>'+rows.map(detailedDecision).join('')+
 '<details><summary>What else could you have found out?</summary>'+story.files.map(([t,v],k)=>e.sources.includes(k)?'':'<div class="entry"><b>'+esc(t)+'</b><p>'+esc(v)+'</p></div>').join('')+'</details>'+
 drillsSummary(i,e)+'<h3>Try this at work</h3><p>'+esc(story.task)+'</p></div>'
}
function reviewExport(i,e){
 const {rows,letter,total}=evaluateEpisode(i,e)
 return [people[11][0]+' — Episode score '+scoreText(e.score),total+' points / '+rows.length+' decisions',scoreRule,
  letter.opening,letter.closing,letter.dilemma,letter.example,...rows.map(v=>[
    v.label+' · '+v.name+' · '+v.points+'/10',v.advice,v.alt&&v.alt.name,v.alt&&!v.alt.plan&&v.alt.words,v.alt&&v.alt.why
  ].filter(Boolean).join('\n'))].filter(Boolean).join('\n\n')
}
