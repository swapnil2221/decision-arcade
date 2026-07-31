import type { Simulation } from "@/lib/engine/types";

export const negotiateRaiseSimulation: Simulation = {
  id: "negotiate-raise",
  title: "Negotiate Your Raise",
  category: "Career",
  description:
    "You've been underpaid for two years. A competing offer has landed in your inbox. This is your moment — but how you play it determines everything.",
  longDescription:
    "Navigate the high-stakes world of salary negotiation. You have a competing offer, a loyal relationship with your manager, and a strong performance record. Every word choice, every moment of silence, and every concession carries consequences. Do you play hardball or build trust? Go fast or go slow?",
  duration: "25 min",
  difficulty: "Hard",
  decisions: 6,
  initialState: {
    money: 60,
    time: 70,
    energy: 75,
    trust: 75,
    growth: 30,
    cash: 0,
    revenue: 0,
    costs: 0,
    customers: 0,
    satisfaction: 70,
    awareness: 30,
    teamEnergy: 80,
    operationalQuality: 70,
    weeksRemaining: 6,
  },
  rounds: [
    {
      id: "prepare-case",
      week: 1,
      title: "Prepare Your Case",
      situation:
        "You've got the competing offer in hand — 20% above your current salary. Before you say anything, you need to decide how to walk into this conversation.",
      context:
        "Preparation determines negotiating range. Going in without data leaves you reactive. Going in too aggressively risks the relationship before it starts.",
      choices: [
        {
          id: "research-data",
          label: "Research salary data and build a case",
          description:
            "Spend the week pulling market comps from Levels.fyi, Glassdoor, and LinkedIn, and document your revenue impact with specific numbers.",
          immediateEffects: { trust: 3, energy: -5, time: -5, growth: 5 },
          delayedEffects: [
            {
              roundIndex: 2,
              effects: { money: 8, trust: 3 },
              message:
                "Your preparation pays off — you walk into the conversation grounded in data and your manager can't easily dismiss your ask.",
            },
          ],
          traits: { analytical: 0.8, caution: 0.6, longTerm: 0.6 },
          explanation:
            "Data-backed negotiators get 18% more than those who anchor on feelings alone.",
          consequence:
            "You build a document that quantifies your contributions. It's time-consuming but you feel confident walking into the conversation.",
        },
        {
          id: "schedule-immediately",
          label: "Schedule the conversation immediately",
          description:
            "Don't overthink it. Get the meeting on the calendar today and negotiate from instinct and relationship.",
          immediateEffects: { energy: 5, time: 3, trust: -5, money: -5 },
          traits: { speed: 0.8, assertiveness: 0.7, risk: 0.5 },
          explanation:
            "Speed signals confidence, but without preparation you're negotiating blind against someone with more information.",
          consequence:
            "You move fast and your manager respects the directness. But when pressed on why you deserve more, you struggle to answer with specifics.",
        },
        {
          id: "talk-to-mentor",
          label: "Talk to a mentor who knows the company",
          description:
            "Reach out to a former colleague who left the company last year. They know your manager's style and what the budget situation looks like.",
          immediateEffects: { trust: 8, time: -8, energy: -3, growth: 3 },
          delayedEffects: [
            {
              roundIndex: 1,
              effects: { trust: 5, money: 3 },
              message:
                "Your mentor's intelligence is useful — you know exactly how to frame the ask for your manager's communication style.",
            },
          ],
          traits: { collaborative: 0.8, people: 0.7, caution: 0.5 },
          explanation:
            "Insider knowledge of decision-maker preferences is often worth more than market data.",
          consequence:
            "Your mentor gives you a realistic picture of what your manager can actually approve versus what requires escalation. That context is gold.",
        },
        {
          id: "ask-colleague",
          label: "Ask your closest colleague what they make",
          description:
            "Have a candid conversation with your most trusted teammate about salary transparency. You might learn more than you expected.",
          immediateEffects: { trust: -5, energy: 3, time: 2, growth: 2 },
          traits: { collaborative: 0.6, risk: 0.4, people: 0.5 },
          explanation:
            "Peer salary data is useful but carries relationship risk — and the number you learn may anchor you incorrectly.",
          consequence:
            "You learn your colleague earns $12k more than you. That's motivating but also creates awkwardness between you two that lingers.",
        },
      ],
    },
    {
      id: "open-conversation",
      week: 2,
      title: "Open the Conversation",
      situation:
        "You've requested a one-on-one with your manager. You're two minutes in. Now you need to decide how to open the salary topic.",
      context:
        "The opening sets the entire tone. Lead with the relationship and you sound soft. Lead with the offer and you might sound threatening. The framing matters more than the number.",
      choices: [
        {
          id: "share-offer-directly",
          label: "Share the competing offer directly",
          description:
            "Be transparent: tell your manager you've received an offer at X and that you'd rather stay if the numbers can work.",
          immediateEffects: { money: 10, trust: -5, growth: 5 },
          traits: { assertiveness: 0.8, risk: 0.6, speed: 0.6 },
          explanation:
            "Using a competing offer creates real leverage but changes the nature of the relationship — you're now negotiating rather than growing together.",
          consequence:
            "Your manager is surprised but not shocked. The number focuses the conversation. It also means they know you've been looking, which shifts the dynamic.",
        },
        {
          id: "express-commitment",
          label: "Express commitment first, then ask about compensation",
          description:
            "Open by saying how much you value working here and your long-term ambition at the company — then transition to the compensation conversation.",
          immediateEffects: { trust: 8, money: 3, energy: -3 },
          delayedEffects: [
            {
              roundIndex: 3,
              effects: { trust: 5, money: 3 },
              message:
                "Your manager remembers you led with loyalty. When the final offer comes, they stretch to keep you.",
            },
          ],
          traits: { people: 0.7, ethics: 0.6, longTerm: 0.6 },
          explanation:
            "Managers are more generous when they believe you're choosing to stay, not just extracting money before leaving.",
          consequence:
            "Your manager listens carefully and nods. 'I'm glad you see a future here,' she says. 'Let's talk about what that looks like.' The room stays warm.",
        },
        {
          id: "ask-feedback-first",
          label: "Ask for performance feedback before raising compensation",
          description:
            "Open with: 'I wanted to get your honest sense of how I'm doing before I share something I've been thinking about.'",
          immediateEffects: { trust: 10, money: -5, time: -8 },
          traits: { people: 0.7, collaborative: 0.7, caution: 0.5 },
          explanation:
            "Soliciting feedback before asking creates reciprocity — managers who've just praised your work find it harder to refuse a raise.",
          consequence:
            "Your manager gives you strong feedback. You use it as the bridge: 'Given what you've just said, I'd love to talk about compensation.' It flows naturally.",
        },
        {
          id: "state-salary-direct",
          label: "State your desired salary without context",
          description:
            "Cut straight to it: 'I'd like to discuss bringing my salary to $X.' No preamble, no relationship framing.",
          immediateEffects: { money: 8, trust: -15, energy: -5 },
          traits: { assertiveness: 0.8, speed: 0.6, risk: 0.5 },
          explanation:
            "Directness is efficient but without relationship framing it can feel transactional — especially with managers who value loyalty.",
          consequence:
            "Your manager pauses. The number hangs in the air. She asks how you arrived at it and you scramble. The conversation never fully recovers its warmth.",
        },
      ],
    },
    {
      id: "handle-counteroffer",
      week: 3,
      title: "Handle the Counteroffer",
      situation:
        "Your manager comes back with a counteroffer: 12% higher. Better than expected, but still $8k below what you asked for. She says it's the ceiling for your band.",
      context:
        "Every counteroffer contains a signal. '12% is the ceiling for your band' means the money fight is over unless you change the game — either by pushing for non-salary benefits or by accepting the band argument.",
      choices: [
        {
          id: "accept-raise",
          label: "Accept it — it's a meaningful raise",
          description:
            "12% is real money. Take it, say thank you, and focus on delivery.",
          immediateEffects: { money: 15, trust: 5, growth: -8 },
          traits: { caution: 0.7, people: 0.5, longTerm: 0.3 },
          explanation:
            "Accepting preserves the relationship but may signal to your manager that you'll settle, affecting future negotiations.",
          consequence:
            "You accept. Your manager seems relieved and immediately more relaxed. The raise is confirmed in writing that week. You leave feeling okay but wondering if you left money on the table.",
        },
        {
          id: "counter-original",
          label: "Counter at your original number and explain why",
          description:
            "Politely push back: 'I hear you on the band, but based on my market research and the value I'm driving, I'd like to get to $X.'",
          immediateEffects: { money: 10, trust: -5, growth: 5 },
          delayedEffects: [
            {
              roundIndex: 4,
              effects: { money: 5, trust: -3 },
              message:
                "Your persistence paid off — an additional $4k was found. But your manager now sees you as someone who pushes hard.",
            },
          ],
          traits: { assertiveness: 0.8, risk: 0.5, analytical: 0.6 },
          explanation:
            "A single counteroffer almost always moves the number. The first response is rarely the final answer.",
          consequence:
            "Your manager looks uncomfortable. She says she'll 'see what she can do.' Three days later, she comes back with an additional $4k. Not everything — but better.",
        },
        {
          id: "ask-review-clause",
          label: "Ask for a 6-month review with a clear target",
          description:
            "Accept the 12% now, but negotiate a formal review in 6 months with defined metrics that trigger a second increase.",
          immediateEffects: { money: 5, trust: 8, growth: 8 },
          traits: { longTerm: 0.7, analytical: 0.6, caution: 0.5 },
          explanation:
            "A review clause turns a one-time negotiation into a system — and gives you documented commitment to revisit the number.",
          consequence:
            "Your manager loves this framing. She agrees to a structured review. You both leave the conversation feeling like you built something, not just argued about it.",
        },
        {
          id: "ask-perks",
          label: "Ask for non-salary perks instead",
          description:
            "If the base is capped, negotiate remote flexibility, a title upgrade, extra PTO, or professional development budget.",
          immediateEffects: { money: 3, trust: 5, energy: 10, growth: 3 },
          traits: { analytical: 0.5, caution: 0.5, longTerm: 0.4 },
          explanation:
            "Non-salary compensation is often easier to approve because it doesn't affect headcount budgets — and it can be worth more than cash in some cases.",
          consequence:
            "You walk away with full remote flexibility and $5k in annual learning budget. The headline number didn't move, but your effective quality of life just improved significantly.",
        },
      ],
    },
    {
      id: "competing-offer-deadline",
      week: 4,
      title: "The Deadline",
      situation:
        "The competing company is pressing you for an answer in 48 hours. Your current company needs one more week to finalize. You can't fully satisfy both.",
      context:
        "Deadlines in negotiation are almost always moveable — but calling that bluff carries real risk. Every hour you stall, one side becomes less confident in you.",
      choices: [
        {
          id: "ask-for-week",
          label: "Ask the other company for a week extension",
          description:
            "Be honest with the competing offer: tell them you have a counter in progress and ask for a few more days to make a responsible decision.",
          immediateEffects: { growth: -5, trust: 5, money: -8 },
          traits: { caution: 0.6, analytical: 0.6, longTerm: 0.5 },
          explanation:
            "Most companies expect extensions and respect candidates who ask clearly. Desperation reads worse than a polite ask.",
          consequence:
            "They grant 5 days. You feel the pressure lift slightly — but now your current company also knows you're actively considering leaving.",
        },
        {
          id: "apply-pressure",
          label: "Tell your current company the deadline and apply pressure",
          description:
            "Go back to your manager: 'I need to give them an answer in 48 hours. Can we close this this week?'",
          immediateEffects: { money: 10, trust: -8, growth: 8 },
          traits: { assertiveness: 0.9, risk: 0.7, speed: 0.7 },
          explanation:
            "Deadline pressure accelerates decisions. It's effective but it signals you've been negotiating in parallel — which changes how your manager sees you.",
          consequence:
            "Your manager escalates to HR and you get a final answer in 36 hours. The offer improves. But the relationship carries a new tension — she knows this was always a competitive negotiation.",
        },
        {
          id: "decide-now",
          label: "Make a decision now based on what you know",
          description:
            "Stop waiting for perfect information. You have enough to decide. Pick a path and commit.",
          immediateEffects: { energy: 5, time: 8, trust: 3, growth: 3 },
          traits: { speed: 0.8, assertiveness: 0.6, risk: 0.5 },
          explanation:
            "Decisiveness under ambiguity is a leadership trait. Prolonged indecision costs you political capital on both sides.",
          consequence:
            "You pick your current company. It feels right. The offer was real leverage — it worked. You tell your manager and she looks genuinely relieved.",
        },
        {
          id: "ask-extension",
          label: "Ask the other company for a 3-day extension",
          description:
            "A shorter ask than a full week — signals respect for their process while buying just enough time.",
          immediateEffects: { trust: 5, time: 5, energy: -3, growth: 2 },
          traits: { caution: 0.6, collaborative: 0.5, longTerm: 0.4 },
          explanation:
            "A targeted, specific ask (3 days, not 'some time') demonstrates professionalism and decisiveness.",
          consequence:
            "They agree. Three days gives your current company just enough time. You get both answers before committing.",
        },
      ],
    },
    {
      id: "final-ask",
      week: 5,
      title: "The Final Ask",
      situation:
        "Your manager is ready to close the conversation and formalize the offer. This is your last moment before it goes to HR. Is there anything else to negotiate?",
      context:
        "The 'final ask' moment is the most common place people leave value on the table. Companies expect some negotiation here — but misjudging the moment can erode the goodwill you've built.",
      choices: [
        {
          id: "push-signing-bonus",
          label: "Push for a signing bonus or equity refresh",
          description:
            "Ask for a one-time bonus or accelerated equity vesting as part of closing the negotiation.",
          immediateEffects: { money: 8, trust: -8, energy: -5 },
          traits: { assertiveness: 0.7, growth: 0.6, analytical: 0.5 },
          explanation:
            "Signing bonuses come from a different budget than salary and are often easier to approve — but asking for them signals you're still not satisfied.",
          consequence:
            "Your manager hesitates. She gets a $3k bonus approved, but her follow-up message is slightly cooler than before. You got more — but you used up goodwill doing it.",
        },
        {
          id: "accept-gracefully",
          label: "Accept the revised offer gracefully",
          description:
            "Thank your manager sincerely, confirm the details in writing, and signal you're fully committed moving forward.",
          immediateEffects: { trust: 10, energy: 8, money: 5 },
          delayedEffects: [
            {
              roundIndex: 5,
              effects: { trust: 5, growth: 5 },
              message:
                "Your graceful close becomes a story your manager tells. You're seen as someone who negotiates with class.",
            },
          ],
          traits: { people: 0.7, ethics: 0.6, caution: 0.5 },
          explanation:
            "The relationship after the negotiation matters as much as the number you got. Graceful exits earn future capital.",
          consequence:
            "Your manager smiles. 'I'm really glad we made this work,' she says. You feel that this negotiation made you closer, not just richer.",
        },
        {
          id: "written-confirmation",
          label: "Ask for written confirmation with a 6-month check-in clause",
          description:
            "Before signing, ask that the offer letter include the agreed-upon review timeline and performance targets.",
          immediateEffects: { trust: 8, money: 3, growth: 5 },
          traits: { analytical: 0.7, caution: 0.6, longTerm: 0.5 },
          explanation:
            "Verbal commitments disappear when managers change. Getting terms in writing protects both sides.",
          consequence:
            "Your manager agrees and HR adds the review clause to the offer letter. Future-you will thank current-you when review time rolls around.",
        },
        {
          id: "renegotiate-start-date",
          label: "Renegotiate the start date of the raise",
          description:
            "Ask that the raise be backdated to your last performance review rather than effective today.",
          immediateEffects: { money: 5, trust: 3, energy: 3, growth: 2 },
          traits: { analytical: 0.5, growth: 0.5, assertiveness: 0.5 },
          explanation:
            "Backdating is a creative ask that doesn't require additional budget approval — the money already exists in the current period.",
          consequence:
            "Your manager checks with payroll and agrees to a 6-week backdate. It's $1,800 — not life-changing, but a genuine win.",
        },
      ],
    },
    {
      id: "closing-loop",
      week: 6,
      title: "Closing the Loop",
      situation:
        "The raise is confirmed, signed, and in your next paycheck. Now you decide how to behave in the aftermath — with your team, your manager, and your own career trajectory.",
      context:
        "What you do after a successful negotiation shapes how you're perceived long-term. Gloating costs you. Silence is safe but misses opportunity.",
      choices: [
        {
          id: "share-encourage",
          label: "Share that you negotiated and encourage colleagues to do the same",
          description:
            "Be open about the fact that you negotiated and tell your teammates they can too. Pay transparency forward.",
          immediateEffects: { trust: -5, growth: 8, energy: -3, satisfaction: 5 },
          traits: { people: 0.7, ethics: 0.6, collaborative: 0.6 },
          explanation:
            "Pay transparency reduces systemic underpayment but can create awkwardness with teammates who didn't negotiate.",
          consequence:
            "Two colleagues appreciate you for it. One is upset they didn't know to negotiate earlier. Your manager hears about it and is mildly frustrated.",
        },
        {
          id: "keep-private",
          label: "Keep it private and focus on delivering results",
          description:
            "Don't discuss the negotiation. Put your head down and make sure the raise feels earned to everyone around you.",
          immediateEffects: { trust: 5, energy: 5, growth: 3, operationalQuality: 5 },
          traits: { caution: 0.7, analytical: 0.5 },
          explanation:
            "Discretion preserves team harmony and lets your work do the talking — which is often the highest-leverage move post-negotiation.",
          consequence:
            "You stay focused and your manager notices. Two months later she mentions you in a leadership conversation. The raise was step one of something larger.",
        },
        {
          id: "propose-project",
          label: "Use the momentum to propose a new project",
          description:
            "With the raise settled, pitch a new initiative that stretches your scope and justifies the investment your company just made in you.",
          immediateEffects: { growth: 10, energy: -8, time: -8, trust: 3 },
          traits: { growth: 0.7, collaborative: 0.6, longTerm: 0.6 },
          explanation:
            "Post-raise enthusiasm is real leverage — managers who just advocated for you are primed to support your next move.",
          consequence:
            "Your manager is receptive. 'I like that you're thinking bigger,' she says. The project gets approved. You've turned a pay conversation into a career move.",
        },
        {
          id: "update-resume",
          label: "Quietly update your resume — this gave you confidence to keep exploring",
          description:
            "The experience showed you your market value. Keep the door open for what comes next.",
          immediateEffects: { growth: 5, money: 3, energy: 3, awareness: 5 },
          traits: { growth: 0.6, assertiveness: 0.5, longTerm: 0.5 },
          explanation:
            "Knowing your market value is a durable career asset. Negotiating once makes you better at it every time.",
          consequence:
            "You update your resume with the new title and metrics. You're not leaving — but you feel like someone who has options. That feeling changes how you show up.",
        },
      ],
    },
  ],
  resultRules: [
    {
      id: "salary-champion",
      label: "Salary Champion",
      description:
        "You maximized your financial outcome without sacrificing the relationship. You left that negotiation richer and respected.",
      condition: (s) => s.money >= 75,
      priority: 1,
    },
    {
      id: "relationship-builder",
      label: "Relationship Builder",
      description:
        "You navigated this negotiation without ever making your manager feel pressured. The trust you preserved will pay dividends.",
      condition: (s) => s.trust >= 80,
      priority: 2,
    },
    {
      id: "leverage-player",
      label: "Leverage Player",
      description:
        "You used your competing offer strategically and came out with career momentum. You understand how to create and use leverage.",
      condition: (s) => s.growth >= 65,
      priority: 3,
    },
    {
      id: "cautious-win",
      label: "Cautious Win",
      description:
        "You got more money and kept the relationship intact. Solid all around — you left something on the table but you also left with your reputation.",
      condition: (s) => s.money >= 60 && s.trust >= 70,
      priority: 4,
    },
    {
      id: "left-money-on-table",
      label: "Left Money on the Table",
      description:
        "You were too cautious. Overcorrecting for the relationship meant accepting less than you deserved. Next time, lead with data.",
      condition: (s) => s.money < 50,
      priority: 5,
    },
    {
      id: "burned-bridge",
      label: "Burned the Bridge",
      description:
        "The negotiation got the money but damaged the relationship. Your manager will remember how this felt. Repair work is needed.",
      condition: (s) => s.trust < 45,
      priority: 6,
    },
    {
      id: "negotiated-forward",
      label: "Negotiated Forward",
      description:
        "You moved the number and came out the other side still standing. The negotiation made you better at this — that's the real win.",
      condition: () => true,
      priority: 7,
    },
  ],
  scoring: {
    dimensions: [
      { key: "money", weight: 0.35 },
      { key: "trust", weight: 0.30 },
      { key: "growth", weight: 0.20 },
      { key: "energy", weight: 0.15 },
    ],
  },
  visibleMetrics: [
    { label: "Money Score", stateKey: "money", format: "score", tooltip: "How well you protected your financial outcome" },
    { label: "Trust", stateKey: "trust", format: "score", tooltip: "The health of your professional relationship" },
    { label: "Growth", stateKey: "growth", format: "score", tooltip: "Career momentum from this negotiation" },
    { label: "Energy", stateKey: "energy", format: "score", tooltip: "How much this process drained you" },
  ],
  resultCopy: {
    skillExplanations: {
      "Stakeholder Trust": "In negotiation, the relationship outlasts the deal. You protected your manager's ability to say yes without losing face — that's what got you the number.",
      "Financial Management": "You came prepared with data and defended your number under pressure. Negotiators who anchor on research earn more — consistently.",
    },
    blindSpotExplanations: {
      "Financial Discipline": "You left value on the table. Data-backed negotiators consistently earn more than instinct-driven ones. Next time, arrive with market comps and a clear counter-offer number.",
    },
    replayFocus: "Try the mentor path in round one and counter at your original number in round three.",
    suggestedNext: "vendor-negotiation",
  },
};