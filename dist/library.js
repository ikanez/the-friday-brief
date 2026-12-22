const [episodes,people,library] = [
 [
  [
   "The last spreadsheet",
   "Senior Data Analyst",
   "Year 1, handover",
   10
  ],
  [
   "Your name is on the invitation",
   "Data Analytics Team Lead",
   "Year 1, first month",
   40
  ],
  [
   "A useful half hour",
   "Data Analytics Team Lead",
   "Year 1, month 2",
   30
  ],
  [
   "Two late files",
   "Data Analytics Team Lead",
   "Year 1, month 4",
   35
  ],
  [
   "One seat, two promises",
   "Analytics Manager",
   "Year 2, first quarter",
   40
  ],
  [
   "A Friday without overtime",
   "Analytics Manager",
   "Year 2, peak season",
   35
  ],
  [
   "The queue between teams",
   "Senior Manager, Analytics",
   "Year 3, second quarter",
   40
  ],
  [
   "Where should the analysts sit?",
   "Senior Manager, Analytics",
   "Year 3, fourth quarter",
   40
  ],
  [
   "Don’t tell my manager",
   "Head of Data and Analytics",
   "Year 4",
   45
  ],
  [
   "Who chairs while you’re away?",
   "Head of Data and Analytics",
   "Year 5",
   40
  ],
  [
   "The price of another city",
   "Director of Technology and Digital",
   "Year 6, planning round",
   45
  ],
  [
   "The people who still use the old tool",
   "Director of Technology and Digital",
   "Year 6, second half",
   45
  ],
  [
   "The uncertain first hour",
   "Chief Technology Officer",
   "Year 7",
   45
  ],
  [
   "The promise you made",
   "Chief Technology Officer",
   "Year 8",
   50
  ]
 ],
 [
  [
   "Mei Tan",
   "Senior analyst and former peer",
   "If there’s a strange number in a spreadsheet, Mei’s usually the first to spot it. She built the shop scan report and taught Iman how to check unusual orders. She’s quick, funny and sometimes so far ahead of the conversation that she finishes someone else’s point for them."
  ],
  [
   "Iman Zaki",
   "Junior analyst",
   "Iman used to pick up calls from shops. He’ll remember the one customer who waited an hour even when the dashboard says things are going well. He often covers for Jo and asks Mei to double-check his files. He’d love to try a role in Product, and he worries that admitting he’s behind will cost him the chance."
  ],
  [
   "Jo Raj",
   "Reporting specialist",
   "Jo kept the original list of shops and can usually piece together the story behind a missing order. The tricky part is getting those steps written down for someone else. A predictable shift matters more to Jo than a new title. Jo wants to train people in the regions so shops with patchy connections don’t get forgotten."
  ],
  [
   "Farah Lim",
   "Head of Data, later Operations director",
   "Farah started out as an analyst. She’s the person who’ll ask a director, “If you need that by Friday, which of these other things can wait?” She’s backed you from the start. Sometimes she steps in so quickly that the rest of the team never gets to practise handling a difficult meeting."
  ],
  [
   "Lina Kaur",
   "Product manager, later product lead",
   "Lina used to help shops get started with Tepi. Give her a customer problem in the morning and she’ll often have something to try by lunch. She trusts Iman’s read on what shops need, though she can give a lot of weight to whoever called most recently. She and Ravi often disagree about when a change is ready to go live."
  ],
  [
   "Daniel Wong",
   "Analytics lead, later manager",
   "Daniel started in quality engineering. He’s quiet in meetings, careful with numbers and very good at catching mistakes before customers see them. He’s ready to take on bigger decisions and wants a chance to show what he can do."
  ],
  [
   "Suri Aziz",
   "People Operations partner",
   "Suri used to run several locations, so she notices when two people doing the same job get very different treatment. She wants great technical people to be able to move up even if they don’t want to manage anyone. She advises Farah and can take a concern directly to Nadia."
  ],
  [
   "Ravi Pillai",
   "Engineering lead, later platform head",
   "Ravi knows what it feels like to get the call at two in the morning. He’ll stay until the service is back, and he’ll ask some blunt questions before agreeing to retire a system that works. When he needs to find out what’s happening in the shops, he calls Jo."
  ],
  [
   "Evan Lee",
   "Growth director",
   "Evan used to sell to shops in person. He’s good at reading a room, although he can hear “we’re interested” and start planning a launch. He’s worried a competitor will sign the biggest chains first. Nadia likes how quickly he moves. Salmah always asks to see the numbers."
  ],
  [
   "Salmah Idris",
   "Chief financial officer",
   "Salmah comes to a meeting with the figures ready. She’ll ask what it would cost to change your mind halfway through a project. She wants expansion to pay for itself and worries about paying for two systems indefinitely. Sometimes you’ll have to show her the extra hours that never appear on an invoice."
  ],
  [
   "Nadia Hamid",
   "Co-founder and CEO",
   "Before she co-founded Tepi, Nadia ran the day-to-day work of an online marketplace. She’ll happily spend an afternoon listening to shop owners, but has little patience for an internal debate that goes in circles. She wants Tepi to thrive after its founders leave and takes promises to partners personally."
  ],
  [
   "Mr. Ahmad",
   "Leadership coach",
   "Mr. Ahmad started as a data scientist and went on to lead growth, digital products and technology. He’ll talk through your choices with you, including the ones you wish you could take back. These conversations are private. He has no say in who gets promoted."
  ]
 ],
 {
  "path": [
   "Changing management scope",
   "Practice",
   "https://www.oreilly.com/videos/the-managers-path/9781492036432/",
   "Camille Fournier’s The Manager’s Path describes how a manager’s responsibilities change as the job grows. A useful place to start is to separate the work you used to do from the decisions someone else now needs to make."
  ],
  "grove": [
   "Managerial leverage",
   "Practice",
   "https://books.google.com/books/about/High_Output_Management.html?id=piCeCgAAQBAJ",
   "Andrew Grove calls this managerial leverage. A little of your time can change how much other people get done. To judge whether the effort pays off, count everyone’s time, including the time it takes to learn a new task."
  ],
  "debrief": [
   "Structured debrief",
   "Research-informed practice",
   "https://pubmed.ncbi.nlm.nih.gov/23516804/",
   "A structured debrief gives people a way to learn together after the work is done. Tannenbaum and Cerasoli studied how debriefs support learning. Here are four questions you can use. What did we expect? What happened? What could explain the gap? What will we try next?"
  ],
  "grow": [
   "GROW",
   "Practice",
   "https://www.performanceconsultants.com/resources/the-grow-model/",
   "GROW is a way to structure a coaching conversation. Start with the Goal the person cares about. Explore the Reality of what’s getting in the way. Talk through their Options. Finish with Will, the action they choose and when they’ll try it."
  ],
  "sbi": [
   "Situation–Behaviour–Impact with inquiry",
   "Practice",
   "https://www.ccl.org/articles/leading-effectively-article/closing-the-gap-between-intent-vs-impact-sbii/",
   "The Center for Creative Leadership suggests naming the Situation, describing the Behaviour you observed and explaining its Impact. Then ask what the person intended. That last question gives them a chance to tell you something you may have missed."
  ],
  "safe": [
   "Psychological safety",
   "Research",
   "https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Leadership/Edmondson_1999_Psychological_safety.pdf",
   "Psychological safety is the shared belief that people can take risks like questioning a decision or admitting a mistake. Amy Edmondson’s study of 51 teams found a link between psychological safety and learning behaviours. One quiet meeting alone tells you very little about how safe people feel."
  ],
  "goals": [
   "Goal-setting theory",
   "Research",
   "https://pubmed.ncbi.nlm.nih.gov/12237980/",
   "Locke and Latham’s work on goal setting helps explain why a clear target can focus effort. People also need feedback, a reason to commit and the skills to do the work. When the task is unfamiliar, start by agreeing on what to learn."
  ],
  "daci": [
   "DACI decision rights",
   "Practice",
   "https://www.atlassian.com/team-playbook/plays/daci",
   "Atlassian’s DACI framework helps you assign four roles for a particular decision. The Driver moves it along. The Approver makes the call. Contributors offer evidence or advice. The people kept Informed need to hear what was decided."
  ],
  "succ": [
   "Succession planning",
   "Practice",
   "https://www.cipd.org/en/knowledge/factsheets/succession-planning-factsheet/",
   "CIPD’s guidance on succession planning asks how important work will continue when people move on. Identify the responsibilities that need cover, find out who’s interested and give people a chance to practise before they’re on their own."
  ],
  "strategy": [
   "Strategy kernel",
   "Practice",
   "https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/the-perils-of-bad-strategy",
   "Richard Rumelt’s strategy kernel connects three things. A diagnosis explains what’s getting in the way. A guiding policy sets out how you’ll tackle it. Coherent actions are the specific things you’ll do together to make that approach work."
  ],
  "pdsa": [
   "Plan–Do–Study–Act",
   "Practice",
   "https://www.ihi.org/library/tools/plan-do-study-act-pdsa-worksheet",
   "The Institute for Healthcare Improvement’s Plan–Do–Study–Act cycle helps you test an idea on a small scale. Predict what will happen, try it under controlled conditions, compare the result with your prediction and decide what to keep, change or stop."
  ],
  "ethics": [
   "Ethical lenses",
   "Practice grounded in normative reasoning",
   "https://www.scu.edu/ethics/ethics-resources/a-framework-for-ethical-decision-making/",
   "The Markkula Center’s framework invites you to examine a decision from several angles. What consequences can you foresee? Whose rights are at stake? Would you apply the same criteria to others? Who needs extra care? Sometimes those questions lead you in different directions."
  ],
  "incident": [
   "Incident command",
   "Practice",
   "https://sre.google/workbook/incident-response/",
   "Google’s incident response guidance separates coordination, technical work and communication. People can work in parallel when they know who makes the next decision, where to record a finding and when to expect an update."
  ]
 }
];

// Each concept keeps its source and definition in the library. The opening
// and application belong to the episode being read, including archived reviews.
const episodeNotes=[
 { // 01 · The last spreadsheet
  grove:[
   "You’ve got 25 minutes before your train. Lina needs a chart she can explain tonight. Mei needs to know why her total changes when she removes cancelled orders. Which part of that work will someone have to do all over again next Friday?",
   "I’d ask Mei to open the file on her own laptop and walk me through one cancellation. If she can’t even open the tab, we’ve learnt something pretty useful in a minute. Fix that first. If the slide still needs work, tell Lina which number she can use tonight and when you’ll check the rest."
  ],
  path:[
   "The promotion email arrived on Friday. You’ve still got three weeks to hand over the spreadsheet. That’s enough time to find out what people need from you when the numbers don’t agree.",
   "Try finishing this sentence together. “When two orders have the same ID, Mei can ___. She’ll call me if ___.” Now ask Jo what to do with a cancellation that comes in late. If their answers differ, you’ve found a decision that still lives in your head. Give them a chance to make it while you’re there to help."
  ]
 },
 { // 02 · Your name is on the invitation
  daci:[
   "On Friday, someone has to explain why Growth is saying 92% and Operations is saying 84%. Someone also has to decide what to offer the partner. It’s easy to hand both jobs to whoever happens to be presenting.",
   "Take the wording of the slide first. Mei could bring the reports together, Jo could check the pilot records and you could approve what the numbers mean. Tell Evan which figure he can use. He owns the offer, and Operations still has to approve any extra shops. Ask the presenter how they’d answer if the partner wanted a commitment on the spot."
  ],
  safe:[
   "Imagine hearing your new team lead call 92% of orders “collected” in front of a partner. You built the report. You know the number counts scans. How easy would it be to interrupt your boss?",
   "Before the meeting, ask Mei whether she’d like to explain the difference herself or have you do it. If a slide needs correcting, try saying, “Thanks for catching that. Let’s put the two labels side by side before we send this out.” Afterwards, show her the corrected version. She should be able to see what changed because she spoke up."
  ],
  grove:[
   "Jo can cover the phones while Iman prepares for Friday, but that would cost Jo a training session. If all you look at is whether the presentation got done, that cost disappears.",
   "I’d spend ten minutes having the presenter explain what happened to the 80 scanned orders without a confirmed pickup. Let the next reviewer try the same explanation. If the labels still confuse them, fix the slide once for everyone. And if Jo moved training, put the replacement session on the calendar while you still have the rota open."
  ]
 },
 { // 03 · A useful half hour
  grow:[
   "Iman’s asked to cancel your catch-up for the third time. You could spend the whole half hour working through his inbox and never find out what he wanted help with. I’d start with “What would make it worth keeping this time today?”",
   "Suppose he wants to explain a shop problem to the Product panel. Ask where the shop owner lost track of his explanation. Would he rather practise the first sentence or hear a colleague try it? Let him choose, then book a second attempt. If the calls keep coming, agree who’ll cover them so he can actually practise."
  ],
  goals:[
   "A shop owner asks, “Can I give this customer the parcel?” Iman knows how the records are stored. He could explain the whole system perfectly and still leave her standing there with the parcel in her hand.",
   "Give Iman a call to practise. By the end, can the shop owner tell you what to do next and why? Try a second case where the evidence is incomplete. This time, asking for a check might be the best possible answer. If you only reward shorter calls, he has a good reason to guess."
  ]
 },
 { // 04 · Two late files
  sbi:[
   "Both files missed the four o’clock deadline. Tuesday’s file reached Iman at 4:08. Wednesday’s was available at two. What would Iman learn if you opened the conversation with “You’ve got to be more reliable”?",
   "I’d try this privately. “On Wednesday the file was ready at two. Operations didn’t get a warning and spent 48 minutes calling six shops. When did you first think you might miss four?” Give him a moment. If he thought the warning only applied to late arrivals, try a case where the file is ready but three urgent requests get in the way."
  ],
  goals:[
   "“Get every file out by four” sounds beautifully clear. What’s Iman supposed to do when the file itself arrives eight minutes after the deadline? He still has a chance to help Operations plan around the delay.",
   "Agree on an early warning time, who needs to receive the message and who to call if nobody replies. For the next two shifts, check both when the file arrived and when Operations heard from Iman. If he warned them in time and the alert went to an unattended inbox, you’ve found a problem the two of you can fix together."
  ],
  debrief:[
   "On Tuesday, Operations knew a delay was coming. On Wednesday, the team ended up ringing six shops. Both days look exactly the same if you only put a red mark beside “late”.",
   "Ask Iman and someone from Operations to write down their timelines separately. Mark the first moment each person knew the deadline was at risk. Compare the two accounts before you decide what happened. Then send a test warning on the next shift and check who actually receives it. Keep any discussion of Iman’s individual performance private."
  ]
 },
 { // 05 · One seat, two promises
  ethics:[
   "Mei has another offer. You’d like to keep her, and two colleagues also qualify for the principal role. Imagine sitting down with one of them tomorrow. What could you tell them about how you reached your decision?",
   "Try separating two questions. Who should be paid for the extra work they’re doing today? What should all three people have a chance to demonstrate before the panel decides? Suri can arrange temporary pay and a common review date. That still leaves a real risk that Mei walks away. Be honest about that risk while keeping her private conversation out of the panel’s explanation."
  ],
  safe:[
   "The senior reviewer caught a double refund. That’s a great save. Meanwhile, the analyst who got cut off had spotted a separate problem with the tax calculation. If you were that analyst, would you try a second time once everyone started thanking the reviewer?",
   "Here’s what I’d say in the room. “Thanks for catching the refund. Before we sign off, I want to go back to the point we interrupted. What else should we check?” If the analyst would rather show you privately, make time before approval. Tell them what you found. When you assess someone for the principal role, notice whether they help other people catch mistakes too."
  ],
  sbi:[
   "The panel needs to know whether a principal analyst can help someone else review a file. “Great with numbers, difficult with people” leaves the panel guessing. What did you actually see in the refund review?",
   "Try this with the reviewer in private. “You caught a refund error today. Three times, the new analyst started to explain a concern and you spoke over them. We finished without hearing their point. What were you trying to get sorted first?” If the refund was urgent, agree how to pause it quickly and then give the floor back. Watch for both parts at the next review."
  ]
 },
{ // 06 · A Friday without overtime
  goals:[
   "Imagine telling Growth, “We hit Friday’s deadline.” Now add, “It took six hours of somebody’s Saturday to finish the checks.” Would you still promise the same thing next week?",
   "With 12 days of team time, I’d write down which shops will be ready, who will check the unusual orders and what will move if the work takes longer. On Monday, compare the hours you planned with the hours people actually worked. Ask about the weekend explicitly. An empty slot on a timesheet can hide a very full Saturday."
  ],
  pdsa:[
   "The team wants to stop checking the report by hand. Everyone’s tired of doing it. What’s one example that would make you glad somebody still looked?",
   "Pick a small batch that includes an awkward order the old check caught. Predict which cases the repaired report should flag. Have a reviewer compare the two results before anything goes out. If the new report misses one, keep the check in place and investigate. If the results agree, try a busier batch before you give that time back to Growth."
  ],
  grove:[
   "Four days will get the report running with a daily check. Three more days could remove that job. Those same three days could give the new hire time beside a reviewer. Both sound like a good investment. Which one buys you more breathing room?",
   "Ask the reviewer to walk you through yesterday. How much time went into the routine check? How much went into helping with unusual orders? A repair won’t teach the new hire to handle an exception. Training won’t make a broken report work. Use the answer to decide where to spend the days, then check whose workload actually fell."
  ]
 },
 { // 07 · The queue between teams
  daci:[
   "Order 771 was confirmed at 9:01 in the morning. It waited until 4:30 for a manual review. Imagine owning the support call while two teams discuss whose queue it belongs in.",
   "For a disputed pickup, ask Daniel to collect the evidence and get a decision by an agreed time. Name the person in Operations who can approve what Support tells the shop. Bring in a technical colleague if a record is missing. Tell the caller when to expect an answer and who can decide if the approver is away. Test the handover on the oldest open order."
  ],
  goals:[
   "Both teams met their targets. A customer confirmed order 318 at 10:06, yet Support couldn’t see it until noon. What would the targets look like if the person waiting on the phone got to write them?",
   "Follow five calls from the first question to an answer the shop can rely on. Record time spent waiting for evidence separately from time spent waiting for approval. For order 624, a delayed scan arrived without a customer confirmation. Rewarding speed alone might encourage someone to call it collected. Check how often the shop had to ring back for a correction."
  ]
 },
 { // 08 · Where should the analysts sit?
  daci:[
   "North wants a different way to count orders for a seasonal partner. South worries that the change will affect the national ranking. Those are two decisions. Who has the authority to make each one?",
   "One arrangement I’d try is to let North propose a clearly labelled local view and show a few real orders. South and a central reviewer can explain how those orders would affect comparisons. You approve any change to the national measure. Send both regions a worked example, a date to revisit the exception and the name of the person who can end it."
  ],
  grove:[
   "You’ve put two analysts in each of three groups. That leaves two people. One analyst in North could answer a lot of straightforward questions. A central reviewer could teach several people to resolve the same issue. How would you compare the two?",
   "Take a recurring request and count everyone’s time until the shop has a usable answer. Include corrections, help from the central team and the first few coaching sessions. If a regional analyst can handle the next case alone, you’ve gained something. If a central reviewer still rewrites each reply, the work may simply have moved."
  ],
  debrief:[
   "The first reply now takes two days instead of five. That sounds promising until you see that six of 20 replies needed correcting, up from two. I’d be curious about the four extra corrections before making anyone’s move permanent.",
   "Ask each region to bring a corrected reply and one that worked first time. Let the local analyst and the central reviewer describe what they knew when the answer went out. Did someone need a technical check, a local detail or permission to act? Agree on one change to try with similar cases in the remaining weeks."
  ],
  pdsa:[
   "You’ve got eight analysts and a short trial. Suppose the problem is that regional staff have to wait too long for someone to check their work. What would you expect to see if a central reviewer joined them for two mornings?",
   "Pick similar requests on mornings with and without that help. Compare how long shops waited for a correct answer and how many central checks were delayed elsewhere. Ask whether the regions can now handle the next case alone. A quiet morning could flatter either arrangement, so repeat the comparison on a busy day before moving anyone permanently."
  ]
 },
 { // 09 · Don’t tell my manager
  safe:[
   "Iman wants to talk about a concern that disappeared from Daniel’s review notes. He asks you to keep his name out of it. What can you honestly promise before he tells you more?",
   "I’d explain who might need to help and why, then offer a private conversation with Suri. Even a quote with the name removed can give someone away. You can check when objections were recorded without identifying the people who raised them. After the review, ask privately whether anything changed in their work or how they’re treated."
  ],
  sbi:[
   "Daniel took two objections out of the final notes. One repeated a point that was already there. The other raised a separate problem. Calling both edits an attempt to silence the team would skip an important question.",
   "Use a draft you can discuss without identifying a colleague. “In this version there’s an open question. In the approved version it’s gone, and the next reviewer can’t tell how we resolved it. Can you walk me through that edit?” Listen, check the records and agree how an unresolved concern will stay visible. If the example could identify someone, speak to Suri first."
  ],
  daci:[
   "Daniel wants to lead reviews again. Think about a routine technical decision, a disputed staffing decision and a complaint about Daniel himself. Would you send all three through the same person?",
   "Daniel could lead a technical review while a colleague observes how he handles a challenge. If there’s a restriction on his staffing role, only Suri can lift it. Keep a separate route to her for sensitive concerns. Explain the boundaries to the team without repeating a private complaint. Then ask someone how they’d raise a concern about the chair."
  ]
 },
 { // 10 · Who chairs while you’re away?
  succ:[
   "You’ll be away for six weeks. The North lead knows the contract. The South lead has rehearsed restoring service. Daniel wants a chance to negotiate. Which parts of the job have you actually seen each person do?",
   "Make a short list of decisions that can’t wait for your return. Against each one, note who wants to try it and what you’d still need to watch them do. Use a rehearsal to test the biggest gap. Be clear about how long the arrangement lasts and ask what each person wants to keep doing when you come back."
  ],
  grow:[
   "Your deputy knows the partner’s request is above the usual RM500 limit. The harder part might be saying so while the partner is looking straight at you. That’s a great moment to rehearse together.",
   "Ask, “What do you want to settle on the call? Where did you get stuck when they asked for RM900? What could you still agree today? Which line do you want to try again?” Finance has to approve the extra RM400. Explain that boundary up front, then let the deputy find their own words for keeping the conversation going."
  ],
  grove:[
   "You’ve got four half-days to watch people practise. If everyone gets one turn, you’ll see more people. If someone gets a second turn, you’ll find out whether your feedback helped. Which uncertainty worries you most about being away?",
   "I’d use one session to watch a lead handle a partner who rejects the first offer. Give feedback on the point where they looked to you for help. Next time, change the request and wait for their answer. If you jump in at the first uncomfortable silence, you’ll learn very little about how the meeting will go without you."
  ]
 },
{ // 11 · The price of another city
  strategy:[
   "Orders grew 12%, yet the amount Tepi keeps per pickup fell from 42 sen to 27. Evan wants to open in another city. Before you commit any of the RM6 million, how would opening there help explain or fix that gap?",
   "Take one possible explanation. Failed collections are driving up support costs. If that’s the main problem, you might fund reliability work first and pilot the expansion later. But eight of the missing 15 sen went on incentives. Ask Finance what happens to the proposal if the new shops need the same discounts. Which part of your budget would you change?"
  ],
  ethics:[
   "A large chain wants a lower price. Suppose a smaller shop hears about it and asks Evan, “We’ve been with you for years. Why are we paying more?” What could he say that you’d be comfortable sharing with every partner?",
   "If a minimum volume really brings down your cost, show how you calculated it and what terms another shop could qualify for. Find out who loses support if the chain needs more calls than expected. A short trial gives you a chance to check that cost. Tell both sides when you’ll review it and what might end the offer."
  ],
  goals:[
   "Eighty shops say they’re interested in the new city. Only 24 have estimated their orders. If the team gets rewarded for collecting more letters of interest, what will you actually know about demand by Friday?",
   "Ask Growth to get firm order commitments from a small group. Ask Finance what you’d keep per pickup after discounts and support, and ask the service team who could take the extra calls. Agree which answers would justify a bigger launch. Set a date to compare the first month’s actual orders and calls with those estimates."
  ]
 },
 { // 12 · The people who still use the old tool
  pdsa:[
   "The test worked with 40 orders, two staff and a good connection. Saturday could bring 600 orders. Twelve busy shops have just one person on duty. Which part of that first test would you be most nervous about relying on?",
   "Rehearse a lost connection with one person at the counter and someone ready to stop the exercise. Predict how long it should take to reach help. Time the call, watch how the person checks the pickup and record what happens to the queue. If it only works with an extra engineer answering calls, include that shift in the cost before expanding."
  ],
  daci:[
   "Nadia’s about to tell the board that 90% of shops have moved. They account for 62% of orders. Which decision are you asking her to support today? Moving another group of shops and switching off the old system carry different risks.",
   "For a restart, you could ask Ravi to collect the test results, shop staff to explain where they got stuck and Operations to give the go-ahead. Let the shops know who can pause service again. Finance needs a separate update on when overnight cover can actually end. Ask everyone which decision they think the meeting settled."
  ],
  safe:[
   "Imagine being the only person on duty at a shop when the project team announces a successful trial. You couldn’t get through to the helpline. Would you feel comfortable being the person who asks everyone to wait?",
   "Before announcing that a region is ready, ask a person who worked alone to walk you through their last difficult pickup. Offer a private way to flag a failed check. If you hear about an unanswered call, try the number together on a busy shift. Go back to that person and explain what changed in the rollout decision."
  ]
 },
 { // 13 · The uncertain first hour
  incident:[
   "Two shops report duplicate messages. Ravi needs to check the software. Shop staff need instructions now. Nadia has ten minutes before an investor call. If all three conversations need you at once, which one will end up waiting?",
   "One way to divide the work is for Farah to coordinate, Ravi to trace the messages and Lina to update shops. You can decide which pickups can safely continue and brief Nadia. Put the confirmed facts, unresolved reports and next update time in one place. When the shift changes, ask the incoming lead to name every shop still waiting for a call."
  ],
  ethics:[
   "A shop is holding food that could spoil. Letting a parcel go twice could cost the owner money too. Imagine working alone behind that counter while three different people tell you to be careful. What help would make a difference right now?",
   "If a second check is needed, give the shop a person it can reach. Where nobody can verify a pickup, explain what to hold and when you’ll call back. Record any loss and tell the owner who can review it. Evan can help document a claim without promising a payment he has no authority to approve."
  ],
  debrief:[
   "The software caught the duplicate in the rehearsal. The person at the counter still couldn’t find the number to call. If the engineers finish the review before the shop joins, which of those two results will make it into the report?",
   "Reconstruct one disputed order with the shop. Put the messages beside the receipts and check how many parcels actually left the counter. Ask what the person on duty expected to happen when they needed help. Then have someone on a different shift find the number and make a test call. Give each outstanding claim an owner while that work continues."
  ]
 },
 { // 14 · The promise you made
  strategy:[
   "The board can fund two changes. You have three proposals on the table. Do you need a way to spot misleading reports, help for a person working alone in a shop, or a fix for duplicate messages? There’s a good case for each.",
   "Try explaining the two proposals together. If the biggest danger is that a shop can’t get help and the board won’t hear about it, extra cover and independent checks fit together. Duplicate messages are still a risk. Who will track them, what temporary protection is available and what would bring the unfunded proposal back to the board?"
  ],
  ethics:[
   "The board sees an on-time rate of 98%, up from 70%. Saturday corrections have tripled. The chair wants a name in the minutes, and you helped approve the way the figure was calculated. What would a fair account of your part sound like?",
   "I’d explain what I approved, preserve the receipts and ask someone outside the reporting team to compare the original times with the entries around the deadline. A late entry could reflect an offline shop. It could also affect a reward. Give the people involved a chance to explain the difference before assigning blame. Tell the board what you’ll correct straight away."
  ],
  succ:[
   "Suppose a regional lead spots a misleading figure the day after a new CTO takes over. The new CTO thinks the number is fine. How does the lead get the evidence in front of the board without relying on a personal relationship with you?",
   "Let a regional representative attach an unresolved concern to the report. Agree who will compare it with the receipts and when the board will hear the result. Include the proposal that didn’t get funded and the date for its 90-day review. Hand those instructions to someone outside your office and ask them to trace a challenge from start to finish."
  ]
 }
]
