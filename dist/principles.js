// Assign the question, not the chosen answer, to a consistent skill.
// In each episode the columns are opening questions, follow-up weeks and final application.
const decisionTopics=[
 ['C','CDC','D'],
 ['DETMPC','MCD','D'],
 ['CCP','CCE','C'],
 ['ECT','CER','T'],
 ['ETC','TTC','M'],
 ['PPE','PPR','P'],
 ['EDM','EDR','R'],
 ['PDM','RME','P'],
 ['TET','TDC','E'],
 ['CDD','DDR','D'],
 ['EPP','EPP','E'],
 ['MRR','EPR','M'],
 ['DRMR','EMR','R'],
 ['TPEM','ETT','T']
]

// Development activities are practice suggestions. The game does not assess workplace performance.
const leadershipTopics={
 C:{
  title:'Coaching and development',
  aim:'Give people a second attempt',
  strength:'You made choices that gave someone else a chance to learn a difficult part of the job. A manager can usually finish a task faster than a learner. The payoff comes on the next shift, when the learner can explain what they did and handle a slightly different case.',
  risk:'I’d pay attention to what the other person actually gets to practise. A well-intentioned rescue can take away the few minutes when you’d have seen where they were stuck. The next deadline then depends on you again.',
  stretch:'I’d make practice a little less predictable. Give the learner a case with one important detail changed and see whether they can still tell you why their answer makes sense.',
  first:'Ask a colleague to pick a task they’d like to handle alone. Watch one attempt without stepping in unless a customer could be affected. Write down the first place they needed a hint.',
  repeat:'Arrange two short practice sessions with different examples. Let the learner talk first, agree on one change together and leave time for a second attempt. Arrange cover so the sessions actually happen.',
  transfer:'Ask the learner to teach a third person using a fresh example. Watch where the explanation breaks down and let them revise it before you offer your version.',
  measure:'Track how many prompts were needed and whether the learner recognised when to ask for help. Aim for two fresh examples handled correctly without a prompt.',
  ask:'What did I take over that you wanted to try yourself?'
 },
 D:{
  title:'Delegation and ownership',
  aim:'Hand over a real decision',
  strength:'You found ways to let someone else make a call while keeping an important limit clear. That can save a team hours of waiting. It also lets a colleague find out how their judgement holds up when you’re out of the room.',
  risk:'A handover can leave both sides frustrated. One person thinks they gave away a decision. The other thinks they’re only allowed to prepare a recommendation. When a case falls outside the usual rules, the gap finally becomes visible.',
  stretch:'Try the handover again when the usual deputy is unavailable. A second person should be able to find the limit, the reason behind it and the name of someone who can approve an exception.',
  first:'Pick a decision people keep bringing back to you. Separately, write down what you and a deputy believe they can approve. Compare your notes and agree on one example that needs a second opinion.',
  repeat:'Let the deputy run two real meetings. Agree in advance when you’ll intervene. After each one, compare who actually made the decision with who was meant to make it.',
  transfer:'Ask a second colleague to cover the same decision for a day. Give them one routine case and one exception. Stay reachable for genuine escalation and ask what the handover left unclear.',
  measure:'Count routine decisions that came back to you and exceptions that reached the right person. Aim for three routine decisions handled independently and every exception raised before a commitment.',
  ask:'When did you wait for my approval even though you thought you could act?'
 },
 E:{
  title:'Evidence and judgement',
  aim:'Test the story behind the number',
  strength:'You made good use of opportunities to check what the figures actually represented. Finding the order, timestamp or missing group behind a headline can change a decision while there’s still time to do something about it.',
  risk:'A plausible explanation is especially tempting when a meeting is about to start. If the group being counted has changed, or a key record is missing, a team can make a precise calculation and still answer the wrong question.',
  stretch:'Ask someone outside the team to make the best case for a different explanation. Decide together what observation would settle the disagreement before you look at the next result.',
  first:'Take one headline from your weekly report. Write down who is counted, who is missing and what decision it supports. Trace a typical case and an unusual one back to their original records.',
  repeat:'Before two decisions, write down your leading explanation and one plausible alternative. Ask a colleague to find an example that could change your mind. Record what you kept or changed and why.',
  transfer:'Give the next report to a colleague outside your team. Ask them to explain the measure and the decision they would make. Revise any wording that led them to a different conclusion.',
  measure:'Keep three short decision notes. In each, identify the relevant group, an exception and the evidence that could reverse your recommendation. Check whether a colleague can reproduce the conclusion.',
  ask:'What fact did I treat as settled before we had checked it?'
 },
 P:{
  title:'Strategy and priorities',
  aim:'Make the cost of a commitment visible',
  strength:'Your stronger calls connected the promise you made to the people, time or money needed to keep it. That gives a colleague a fair chance to point out a missing cost before it lands on someone’s weekend.',
  risk:'An attractive plan can quietly assume that a reviewer, a training day or a support team is available twice. When nobody names the displaced work, somebody else has to decide what slips, usually at the worst possible moment.',
  stretch:'Ask what would change your mind after the first week of delivery. A good plan includes a way to release people and money if the original assumption stops making sense.',
  first:'Choose a live initiative. List the hours, budget and support it needs, including work after launch. Ask one person doing the work what the plan leaves out. Name the commitment that would have to move.',
  repeat:'Take two proposals to a planning meeting. For each, explain what you expect to improve, what will wait and the smallest useful test you can afford. Agree on a date and a reason to stop or expand.',
  transfer:'Compare the original estimates with actual hours, costs and customer results. Invite the team whose work moved to challenge your recommendation before you renew the commitment.',
  measure:'Review two commitments. For each, record the displaced work, its owner and the return date. Count unplanned hours and check that the promised customer outcome was measured.',
  ask:'What did my plan assume you could squeeze into time that was already spoken for?'
 },
 T:{
  title:'Fairness and speaking up',
  aim:'Make it safer to disagree',
  strength:'You made room for people to question decisions and for evidence to matter even when a senior colleague had a strong opinion. That can bring out a second problem everyone would otherwise have missed.',
  risk:'When a deadline is close, it’s easy to give more weight to the person everyone already trusts. A quieter colleague may then have to choose between challenging a senior person in public and letting an important concern go unheard.',
  stretch:'Look beyond who spoke. Check whether a concern could actually change the decision, and whether the person who raised it heard what happened without having to chase you.',
  first:'Pick one recurring review. Ask a colleague privately how someone could correct a mistake in it. Agree on a channel outside the decision maker for sensitive concerns and clarify who may see what.',
  repeat:'Run two meetings where people can submit concerns before the most senior person speaks. Record the substance of each challenge and how it was resolved, leaving identifying details out of shared notes.',
  transfer:'Ask a colleague outside the team to review two anonymised decisions against the same criteria. Follow up privately with the people affected and check whether they had a real chance to respond.',
  measure:'For two reviews, check whether criteria were agreed beforehand and each concern had a response and an owner. A quiet room on its own tells you very little about whether people felt safe.',
  ask:'Which question was hardest to raise, and what did I do that made it easier or harder?'
 },
 R:{
  title:'Risk and service continuity',
  aim:'Test the fallback before you need it',
  strength:'You looked beyond getting the system back up and considered what a person could safely do next. A shop can still be stuck even after a dashboard turns green. A live check at the counter helps catch that gap.',
  risk:'A plan can sound complete until you ask the person on the smallest shift to carry it out. Missing cover, an unanswered number or an unchecked receipt can leave that person making a decision nobody prepared them for.',
  stretch:'Try your backup plan at a less convenient time, with one fewer person available. Ask the person handling the customer to tell you when they would pause and what would let them safely resume.',
  first:'Choose a service that customers rely on. Ask the person on duty to walk through a failure. Write down the exact point where work should pause, who can help and how that person is reached.',
  repeat:'Run two safe, simulated drills. In the second, take the usual contact out of the exercise. Time how long it takes to reach a backup and check what evidence the team uses before resuming.',
  transfer:'Rehearse the revised process with a different shift. Give someone outside the response team the open cases and ask them to find any customer still waiting for help.',
  measure:'For each drill, record time to reach a qualified backup, evidence of safe restart and any case without an owner. Aim for two drills in which every unresolved case has an owner and a follow-up time.',
  ask:'At which step would you have had to guess what to do for the customer?'
 },
 M:{
  title:'Communication and alignment',
  aim:'Check what the listener heard',
  strength:'You made it easier for people with different responsibilities to work from the same facts. That matters most when one person has to explain the news to a customer and another has to decide whether to commit resources.',
  risk:'A message can be accurate and still lead two people to take different actions. The confusion often comes from what’s left unsaid, especially who should act next or which part of a headline is still uncertain.',
  stretch:'See what happens when your update gets forwarded without you. Would the second reader understand what changed, what remains uncertain and what they’re meant to do next?',
  first:'Choose an update that goes to two audiences. Ask one person from each what they think is confirmed and what they’ll do next. Write down the first point where their answers differ.',
  repeat:'Send two updates with a short opening that names the known facts, remaining question, owner and next update time. Ask the recipient to tell you in their own words what they will do.',
  transfer:'Have a colleague forward your next update to someone new. Compare that person’s interpretation with the action you intended. Adjust the template and try it once more.',
  measure:'Save the intended action and each reader’s interpretation for three updates. Aim for both readers to identify who acts next and when, without a follow-up explanation.',
  ask:'Which part of my message did you have to translate before you could use it?'
 }
}
