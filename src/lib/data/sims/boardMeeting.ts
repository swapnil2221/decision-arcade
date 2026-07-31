import type { Simulation } from "@/lib/engine/types";

export const boardMeetingSimulation: Simulation = {
  id: "board-meeting",
  title: "The Board Meeting",
  category: "Leadership",
  description:
    "You're three quarters behind plan and walking into a board meeting in an hour. One board member is gunning for your job. Two are on the fence. The lead investor is silent.",
  longDescription:
    "Board dynamics are a language unto themselves. Navigate a high-stakes quarterly review where your performance, your narrative, and your political standing all intersect. The wrong word at the wrong moment can end your tenure.",
  duration: "25 min",
  difficulty: "Hard",
  decisions: 6,
  initialState: {
    money: 55,
    time: 40,
    energy: 60,
    trust: 55,
    growth: 40,
    cash: 0,
    revenue: 0,
    costs: 0,
    customers: 0,
    satisfaction: 50,
    awareness: 60,
    teamEnergy: 60,
    operationalQuality: 60,
    weeksRemaining: 4,
  },
  rounds: [
    {
      id: "prepare-narrative",
      week: 1,
      title: "Prepare Your Narrative",
      situation:
        "You have one hour before the board meeting. The results are what they are — three quarters behind plan. The question now is how you frame what happened and where you're going.",
      context:
        "Board meetings are a communication exercise as much as a performance review. Boards have seen bad results before. What they haven't always seen is a CEO who understands why the results happened and has a credible path forward.",
      choices: [
        {
          id: "own-the-miss",
          label: "Lead with full ownership — explain what went wrong and why",
          description:
            "Open by taking direct ownership of the miss. No excuses, no macro deflection. What happened, why, and what you learned.",
          immediateEffects: { trust: 12, growth: 5, energy: -5, money: 3, satisfaction: 5 },
          delayedEffects: [
            {
              roundIndex: 1,
              effects: { trust: 8, growth: 5 },
              message:
                "The board's tone shifted after your opening. Marcus, the skeptic, uncrossed his arms within five minutes. Ownership opened the room.",
            },
          ],
          traits: { ethics: 0.9, assertiveness: 0.7, people: 0.6 },
          explanation:
            "Boards lose trust in CEOs who don't understand why they missed. They keep trust in CEOs who understand precisely why and have thought clearly about it.",
          consequence:
            "You open with: 'I want to start by saying clearly — I own this miss. Here's what I thought would happen, here's what actually happened, and here's what I learned.' The room is attentive.",
        },
        {
          id: "blame-macro",
          label: "Frame it as a macro environment issue — conditions changed",
          description:
            "Attribute the miss to market conditions, competitive pressures, and factors outside your control.",
          immediateEffects: { trust: -10, growth: -5, energy: 3, money: -5, satisfaction: -5 },
          traits: { risk: 0.6, caution: 0.3, analytical: 0.3 },
          explanation:
            "Boards hear macro deflection constantly. They've usually pre-researched the market conditions. If competitors hit their numbers in the same environment, the argument collapses.",
          consequence:
            "Marcus immediately notes that two competitors hit their targets this quarter. The macro frame evaporates in the room. You've damaged your credibility in the first five minutes.",
        },
        {
          id: "lead-with-forward",
          label: "Skip the analysis — lead with the recovery plan",
          description:
            "Don't dwell on the past. Open immediately with what you're going to do to close the gap.",
          immediateEffects: { trust: -5, growth: 8, energy: 3, money: 3, awareness: 5 },
          traits: { growth: 0.7, speed: 0.6, assertiveness: 0.5 },
          explanation:
            "Boards without diagnosis feel like spin. If you can't explain what caused the miss, your recovery plan has no credibility — because you might miss again for the same reason.",
          consequence:
            "Your lead investor, who has been silent, asks: 'Before the recovery plan — what specifically caused the miss?' You weren't ready for the backward question.",
        },
        {
          id: "share-data",
          label: "Lead with a precise data walkthrough — let the numbers do the talking",
          description:
            "Open with a crisp data package: what the plan was, what happened, variance by segment, and the leading indicators going forward.",
          immediateEffects: { trust: 8, money: 5, growth: 5, operationalQuality: 8, time: -3 },
          traits: { analytical: 0.9, caution: 0.6, longTerm: 0.5 },
          explanation:
            "Data-led presentations signal analytical rigor. Boards who trust your numbers trust your diagnosis.",
          consequence:
            "The data package is tight. Three board members are nodding and following along. Marcus is writing notes. You've established a factual floor before the narrative begins.",
        },
      ],
    },
    {
      id: "open-meeting",
      week: 1,
      title: "Open the Meeting",
      situation:
        "You're in the room. Six board members, your CFO at the table, and two observers. Marcus — the one gunning for your job — is seated directly across. Your lead investor, Elena, is at the far end. How do you open?",
      context:
        "The opening frames the entire meeting. Experienced board members read tone before content. They're watching how you hold the room as much as they're listening to your words.",
      choices: [
        {
          id: "calm-authority",
          label: "Open with calm authority — unhurried, clear, in control",
          description:
            "Start with: 'Let's walk through what happened, what we learned, and where we go from here.' Slow, deliberate, confident.",
          immediateEffects: { trust: 10, energy: -3, growth: 5, satisfaction: 5, awareness: -3 },
          traits: { assertiveness: 0.7, caution: 0.5, people: 0.5 },
          explanation:
            "Calm in adversity is a leadership signal. The CEO who is visibly rattled in a hard meeting loses the room before the content is delivered.",
          consequence:
            "The room settles. Even Marcus leans back slightly — not agreement, but attention. You've earned the next 10 minutes.",
        },
        {
          id: "show-humility",
          label: "Open by acknowledging the difficulty of the moment explicitly",
          description:
            "Name what's in the room: 'I know this is a hard quarter to be presenting. I'm not going to minimize that.'",
          immediateEffects: { trust: 8, energy: -3, growth: 3, satisfaction: 8, awareness: 3 },
          traits: { ethics: 0.8, people: 0.7, caution: 0.5 },
          explanation:
            "Naming the elephant in the room with composure demonstrates emotional intelligence. It clears the air and gives the board permission to engage directly.",
          consequence:
            "The tension drops a notch. Elena nods. Marcus still looks skeptical but less hostile. You've established honesty as the operating mode of this meeting.",
        },
        {
          id: "take-questions-first",
          label: "Start by inviting questions: 'Before I begin — what do you most want to understand?'",
          description:
            "Let the board drive the opening. Find out what their real concerns are before you've run through your prepared deck.",
          immediateEffects: { trust: 12, time: -5, energy: -5, growth: 3, awareness: 5 },
          traits: { collaborative: 0.8, people: 0.6, assertiveness: 0.5 },
          explanation:
            "Inviting questions first signals confidence and adaptability. It also surfaces Marcus's agenda before you've wasted an hour on the wrong narrative.",
          consequence:
            "Marcus immediately says: 'I want to understand your confidence in the Q4 plan.' You've learned what the meeting is really about — now you can address it directly.",
        },
        {
          id: "rush-through",
          label: "Move through the deck quickly to get to Q&A as fast as possible",
          description:
            "Keep the presentation short. Get to the conversation — that's where the real meeting happens.",
          immediateEffects: { time: 5, energy: 3, trust: -5, growth: -3, awareness: -3 },
          traits: { speed: 0.7, risk: 0.5, caution: 0.2 },
          explanation:
            "Rushing a board presentation in a difficult quarter reads as avoidance. Board members mark time spent on a slide as a signal of your own confidence in its content.",
          consequence:
            "You're through the deck in 14 minutes. The board has questions that the deck would have answered. The Q&A becomes reactive.",
        },
      ],
    },
    {
      id: "handle-hostile-questions",
      week: 2,
      title: "Handle Hostile Questions",
      situation:
        "Marcus asks: 'Given three consecutive misses, why should this board believe the recovery plan isn't just another set of numbers we'll miss?' The room is watching for your answer.",
      context:
        "Hostile questions in board meetings are political as much as analytical. A good answer isn't just accurate — it demonstrates how you hold pressure, which is what board members are actually evaluating.",
      choices: [
        {
          id: "answer-directly",
          label: "Answer directly: acknowledge the pattern and explain what's different now",
          description:
            "Don't deflect. 'Fair question. Three consecutive misses means I owe you more than another number. Here's what I got wrong, what's changed, and why I believe this is different.'",
          immediateEffects: { trust: 12, growth: 8, energy: -5, money: 5, satisfaction: 5 },
          traits: { assertiveness: 0.8, ethics: 0.7, analytical: 0.6 },
          explanation:
            "A direct, self-aware answer to a hostile question demonstrates leadership resilience. It's what boards test for when they ask hard questions.",
          consequence:
            "Marcus is briefly quiet. Elena says: 'That's a fair answer.' One of the fence-sitters visibly relaxes. You moved the room.",
        },
        {
          id: "deflect-diplomatically",
          label: "Redirect: 'I'd like to address that — let me first walk through the Q4 assumptions'",
          description:
            "Buy time by redirecting to your prepared content before answering directly.",
          immediateEffects: { trust: -5, energy: 3, growth: -3, satisfaction: -5, time: 3 },
          traits: { caution: 0.6, people: 0.5, risk: 0.4 },
          explanation:
            "Deflection on hostile questions in board settings reads as evasion. If Marcus is already skeptical, redirecting confirms his concern.",
          consequence:
            "Marcus interrupts: 'I asked you a direct question.' The room has now watched you avoid it. You've confirmed a concern he had.",
        },
        {
          id: "turn-it-around",
          label: "Turn it back: 'What would you need to see to have confidence? Let's build to that.'",
          description:
            "Flip the frame. Ask Marcus what would actually change his view — then address it directly.",
          immediateEffects: { trust: 8, growth: 8, energy: -3, money: 3, awareness: 5 },
          traits: { assertiveness: 0.7, growth: 0.6, analytical: 0.6 },
          explanation:
            "Asking what would change someone's view transforms an adversarial question into a collaborative problem. It also surfaces the real underlying concern.",
          consequence:
            "Marcus pauses. He wasn't expecting the question turned back. He says: 'I'd need to see your pipeline by segment, not just top-line projection.' Now you know exactly what to show him.",
        },
        {
          id: "involve-board",
          label: "Bring the full board in: 'I'd like to hear if others share this concern before I respond'",
          description:
            "Broaden the conversation. Find out whether Marcus is alone or whether others feel the same way.",
          immediateEffects: { trust: 5, growth: 3, energy: -3, awareness: 8, satisfaction: 3 },
          traits: { collaborative: 0.8, people: 0.6, caution: 0.5 },
          explanation:
            "Broadening hostile questions reveals the true distribution of concern. If Marcus is alone, the answer looks different than if others share it.",
          consequence:
            "Two board members nod. Marcus isn't alone — but he's the loudest. You now have a clearer map of the room before you answer.",
        },
      ],
    },
    {
      id: "present-recovery-plan",
      week: 2,
      title: "Present the Recovery Plan",
      situation:
        "You've navigated the opening. Now you present the Q4 recovery plan. The board wants to understand why this plan will succeed where the last three didn't.",
      context:
        "Recovery plans are credible when they're specific, limited in scope, and connect clearly to what the CEO believes went wrong. Plans that add new initiatives usually reflect the wrong diagnosis.",
      choices: [
        {
          id: "focused-plan",
          label: "Present a focused, narrow plan — three priorities only",
          description:
            "Your recovery plan has three specific initiatives, each with a named owner, a specific number, and a clear assumption about why it will work this quarter.",
          immediateEffects: { trust: 12, growth: 10, money: 5, energy: -5, satisfaction: 5 },
          delayedEffects: [
            {
              roundIndex: 3,
              effects: { trust: 5, growth: 5, money: 5 },
              message:
                "The focused plan gave the board a way to track you. Two board members specifically cited the narrow scope as what made it credible.",
            },
          ],
          traits: { analytical: 0.8, caution: 0.6, longTerm: 0.6 },
          explanation:
            "Focused recovery plans demonstrate that the CEO identified the specific problem rather than adding more things to solve more problems.",
          consequence:
            "The plan has three lines. Each has a number, a name, and a date. Elena says: 'This is the most specific recovery plan I've seen from you.' That's a compliment.",
        },
        {
          id: "broad-plan",
          label: "Present a comprehensive multi-front plan",
          description:
            "Show you're attacking the problem from every angle — sales, marketing, product, operations. Demonstrate urgency through breadth.",
          immediateEffects: { trust: -5, growth: 5, money: 3, energy: -5, satisfaction: -3 },
          traits: { growth: 0.6, risk: 0.4, analytical: 0.4 },
          explanation:
            "Broad recovery plans signal confusion about root cause. Boards have seen too many multi-front plans that amount to 'we'll try harder.' They don't fund urgency; they fund precision.",
          consequence:
            "Marcus counts the initiatives: 'Twelve action items. Which three actually matter?' You don't have a good answer. The breadth has undermined the credibility.",
        },
        {
          id: "customer-evidence",
          label: "Lead with customer evidence for the recovery — quotes, pipeline, proof",
          description:
            "Don't lead with projections. Show actual customer signals: deals in progress, signed LOIs, customer quotes about why they're buying now.",
          immediateEffects: { trust: 10, growth: 8, satisfaction: 8, money: 5, energy: -3 },
          traits: { analytical: 0.7, people: 0.6, longTerm: 0.5 },
          explanation:
            "Customer evidence is the most credible form of recovery validation. Board members can't argue with signed contracts the way they can argue with projections.",
          consequence:
            "You show three signed LOIs worth $340k. Marcus's expression changes. 'That's real.' Elena leans forward. The room changes with evidence.",
        },
        {
          id: "pivot-strategy",
          label: "Present a strategic pivot — the current model isn't working, here's what is",
          description:
            "Don't defend the existing plan. Present a modified strategy that reflects what you've learned across three quarters.",
          immediateEffects: { trust: 5, growth: 12, money: 5, energy: -8, time: -5 },
          traits: { risk: 0.6, growth: 0.7, assertiveness: 0.6 },
          explanation:
            "Pivots can be credible if they're built on clear learning. They require the CEO to accept that the original thesis was partially wrong — which not every CEO can do in front of their board.",
          consequence:
            "The board is surprised by the pivot. Elena says: 'I want to understand what changed in your thesis.' It's a real question, not a hostile one. You have a chance.",
        },
      ],
    },
    {
      id: "manage-vote",
      week: 3,
      title: "Manage the Vote",
      situation:
        "The board goes into closed session without you. You're in the hallway. Fifteen minutes later, Elena comes out and tells you the board is split 4–2 in favor of you staying — with conditions. Marcus wants an interim COO installed to oversee operations.",
      context:
        "This is the political moment. The vote is in your favor, but the conditions change the nature of your role. How you respond to this moment determines whether you leave stronger or weakened.",
      choices: [
        {
          id: "accept-with-grace",
          label: "Accept the COO condition gracefully — it's a reasonable support structure",
          description:
            "Tell Elena you support bringing in operational support. Frame it as additive, not a vote of no-confidence.",
          immediateEffects: { trust: 10, money: 5, growth: 5, satisfaction: 5, energy: 3 },
          traits: { people: 0.7, ethics: 0.6, caution: 0.5 },
          explanation:
            "Accepting conditions gracefully is different from accepting defeat. A CEO who can take support without ego keeps the board's trust.",
          consequence:
            "Elena looks relieved. 'I was hoping you'd see it that way.' You've just passed the real test — not the numbers, but the response to accountability.",
        },
        {
          id: "negotiate-conditions",
          label: "Negotiate the conditions — suggest an alternative: an advisor instead",
          description:
            "Accept the spirit of the condition but propose a different mechanism: a senior advisor to the CEO rather than an interim COO.",
          immediateEffects: { trust: 8, growth: 5, money: 5, energy: -5, time: -3 },
          traits: { assertiveness: 0.7, analytical: 0.6, longTerm: 0.5 },
          explanation:
            "Negotiating board conditions is legitimate if done from a position of earned trust. It signals confidence, not arrogance, when you have the standing to do it.",
          consequence:
            "Elena takes it back in. Ten minutes later: 'Advisory structure, reviewed at 60 days.' You got something without getting nothing.",
        },
        {
          id: "push-back-firmly",
          label: "Push back firmly — an interim COO signals no confidence",
          description:
            "Tell Elena this is a line you're not willing to cross: an interim COO undermines your ability to lead the organization.",
          immediateEffects: { trust: -8, growth: 3, energy: -5, money: -5, satisfaction: -5 },
          traits: { assertiveness: 0.9, risk: 0.6, ethics: 0.5 },
          explanation:
            "Pushing back on board conditions in a 4–2 vote is only a safe move when you have the lead investor's unconditional support. You don't know yet if you do.",
          consequence:
            "Elena goes back in. She comes out 20 minutes later with a harder expression. 'The vote is now 3–3. We'll revisit next quarter.' You've bought time but lost trust.",
        },
        {
          id: "ask-for-specifics",
          label: "Ask what the COO would oversee specifically — get precise before responding",
          description:
            "Don't react to the condition. Ask Elena to define exactly what scope the interim COO would have before you respond.",
          immediateEffects: { trust: 8, time: -3, energy: -3, growth: 5, operationalQuality: 5 },
          traits: { analytical: 0.8, collaborative: 0.6, caution: 0.5 },
          explanation:
            "Precise questions before reactions demonstrate executive maturity. You can't know whether a condition is acceptable until you know what it actually means.",
          consequence:
            "Elena describes a narrow operational scope. It's more limited than you feared. You accept it — and you look thoughtful rather than reactionary in doing so.",
        },
      ],
    },
    {
      id: "aftermath-conversation",
      week: 4,
      title: "Aftermath: The Investor Conversation",
      situation:
        "The board meeting is over. You've survived. Elena — your lead investor — pulls you aside for a private conversation. She tells you that Marcus is not going away and that your next quarter is effectively your last chance.",
      context:
        "Post-meeting investor conversations are the real board meeting. This is where the real relationship is tested and where the real terms of continued support are negotiated.",
      choices: [
        {
          id: "ask-for-honest-feedback",
          label: "Ask Elena for completely honest feedback — what do you need to change?",
          description:
            "Before she gives advice, ask a direct question: 'What did you see in that meeting that you didn't like? What would change your confidence in me?'",
          immediateEffects: { trust: 12, growth: 8, energy: -5, money: 5, satisfaction: 8 },
          delayedEffects: [
            {
              roundIndex: 5,
              effects: { trust: 8, growth: 5, money: 5 },
              message:
                "Elena said later that asking for feedback was the moment she decided to keep backing you. 'Most CEOs in your position defend — you asked to learn.'",
            },
          ],
          traits: { people: 0.8, ethics: 0.7, collaborative: 0.7 },
          explanation:
            "Investors back CEOs who learn. The ability to ask for hard feedback in a vulnerable moment is a leadership signal that transcends any single metric.",
          consequence:
            "Elena tells you three specific things. Two you already knew. One surprises you. It's the most valuable 10 minutes of the entire quarter.",
        },
        {
          id: "reaffirm-plan",
          label: "Reaffirm your commitment to the Q4 plan and ask for her support",
          description:
            "Use this moment to close Elena's support. 'I need to know I have your backing as I execute.' Get her commitment explicitly.",
          immediateEffects: { trust: 8, money: 5, growth: 5, energy: 3, satisfaction: 5 },
          traits: { assertiveness: 0.6, growth: 0.5, caution: 0.4 },
          explanation:
            "Securing investor commitment after a hard meeting converts the meeting's outcome from 'survived' to 'supported.' There's a meaningful difference.",
          consequence:
            "Elena says: 'I'm with you for Q4. But I mean it — this is the quarter that determines the next conversation.' That's honest and you can work with it.",
        },
        {
          id: "explore-marcus",
          label: "Ask Elena directly about Marcus — what's his actual agenda?",
          description:
            "Get the intelligence. Ask Elena what Marcus actually wants and whether there's a version of the relationship that works.",
          immediateEffects: { awareness: 12, trust: 5, growth: 5, energy: -3, money: 3 },
          traits: { people: 0.7, collaborative: 0.6, analytical: 0.5 },
          explanation:
            "Understanding your opposition's actual motivation is strategic intelligence. Sometimes Marcus wants a specific outcome that isn't your removal.",
          consequence:
            "Elena is candid: 'Marcus wanted to be more involved in the pivot decision last year. He felt bypassed.' That's useful information. There's a relationship to repair, not just politics to survive.",
        },
        {
          id: "discuss-exit-scenario",
          label: "Have an honest conversation about what an exit would look like if Q4 misses",
          description:
            "Get clarity on the downside. If Q4 doesn't hit, what happens? Is it a sudden removal or a managed transition?",
          immediateEffects: { trust: 5, money: 5, energy: 3, growth: 3, satisfaction: 3 },
          traits: { analytical: 0.7, caution: 0.5, longTerm: 0.4 },
          explanation:
            "Understanding the downside scenario reduces anxiety and allows clear-eyed decision-making. CEOs who know exactly what the trigger for removal looks like often perform better.",
          consequence:
            "Elena is surprised by the question but respects it. She outlines the scenario clearly: 'Managed transition, not a firing. 90 days notice.' Knowing this, you can execute Q4 with clarity rather than fear.",
        },
      ],
    },
  ],
  resultRules: [
    {
      id: "retained-and-backed",
      label: "Retained and Backed",
      description:
        "You walked into a boardroom with three quarters of misses and walked out with your job and your investor's confidence. That's exceptional performance under the hardest kind of pressure.",
      condition: (s) => s.trust >= 75 && s.growth >= 65,
      priority: 1,
    },
    {
      id: "conditional-support",
      label: "Conditional Support",
      description:
        "The board is with you — with conditions. That's survivable and normal. Execute Q4, reduce the conditions, and build back trust. You have the quarter you need.",
      condition: (s) => s.trust >= 60 && s.money >= 60,
      priority: 2,
    },
    {
      id: "bought-time",
      label: "Bought Time",
      description:
        "You made it through. The board didn't vote you out, but they're watching closely. Use this quarter to change the score, not just the narrative.",
      condition: (s) => s.trust >= 55 && s.energy >= 55,
      priority: 3,
    },
    {
      id: "survived-quarter",
      label: "Survived the Quarter",
      description:
        "You're still standing. Not every board meeting ends well — this one ended with you in the chair. That matters.",
      condition: (s) => s.trust >= 45,
      priority: 4,
    },
    {
      id: "lost-room",
      label: "Lost the Room",
      description:
        "The board lost confidence not just in the numbers but in your ability to explain them. The narrative collapsed before the plan did. Communication is a CEO skill — not a soft one.",
      condition: (s) => s.trust < 40,
      priority: 5,
    },
    {
      id: "fired",
      label: "The Board Acted",
      description:
        "Three misses and a fourth quarter with no credible path — the board made the decision most of them were reluctant to make. The lesson: boards can tolerate bad results. They can't tolerate not understanding them.",
      condition: (s) => s.trust < 35 && s.money < 40,
      priority: 6,
    },
    {
      id: "default",
      label: "Survived the Quarter",
      description:
        "Board meetings under pressure are winnable. You made it through.",
      condition: () => true,
      priority: 7,
    },
  ],
  scoring: {
    dimensions: [
      { key: "trust", weight: 0.40 },
      { key: "growth", weight: 0.30 },
      { key: "money", weight: 0.20 },
      { key: "energy", weight: 0.10 },
    ],
  },
  visibleMetrics: [
    { label: "Board Trust", stateKey: "trust", format: "score" },
    { label: "Strategic Direction", stateKey: "growth", format: "score" },
    { label: "Financial Credibility", stateKey: "money", format: "score" },
    { label: "Leadership Energy", stateKey: "energy", format: "score" },
  ],
};