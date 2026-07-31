import type { Simulation } from "@/lib/engine/types";

export const vendorNegotiationSimulation: Simulation = {
  id: "vendor-negotiation",
  title: "High-Stakes Vendor Negotiation",
  category: "Negotiation",
  description:
    "You're about to negotiate a $500k annual SaaS contract renewal. The vendor knows you're dependent on their platform. Navigate leverage, alternatives, and relationship dynamics.",
  longDescription:
    "Enterprise negotiation is part strategy, part psychology, part theatre. Your vendor knows your switching costs are high. You have 30 days before the renewal deadline. Every move you make — or don't make — sends a signal. Can you create leverage out of a weak position?",
  duration: "25 min",
  difficulty: "Hard",
  decisions: 5,
  initialState: {
    money: 72,
    time: 55,
    energy: 70,
    trust: 65,
    growth: 40,
    cash: 500000,
    revenue: 0,
    costs: 0,
    customers: 0,
    satisfaction: 65,
    awareness: 30,
    teamEnergy: 70,
    operationalQuality: 70,
    weeksRemaining: 5,
  },
  rounds: [
    {
      id: "assess-leverage",
      week: 1,
      title: "Assess Your Leverage",
      situation:
        "The renewal is 30 days out. Before you open any negotiation, you need to understand what leverage you actually have — and what leverage the vendor thinks you have.",
      context:
        "Negotiation leverage isn't just about what's true. It's about what's credible. You can create perceived leverage through preparation, alternatives, and timing — even when your actual switching costs are high.",
      choices: [
        {
          id: "evaluate-alternatives",
          label: "Spend a week evaluating two competitor platforms",
          description:
            "Request demos from two competitor vendors. Even if you don't switch, the information — and the signal — are valuable.",
          immediateEffects: { time: -8, energy: -5, money: 5, trust: 3, growth: 8 },
          delayedEffects: [
            {
              roundIndex: 1,
              effects: { money: 8, trust: 3 },
              message:
                "Word got back to your vendor rep that you're evaluating alternatives. They called earlier than expected.",
            },
          ],
          traits: { analytical: 0.8, caution: 0.6, longTerm: 0.6 },
          explanation:
            "Alternatives are the foundation of negotiating power. Even imperfect alternatives are worth developing — they change what you'd accept.",
          consequence:
            "You spend a week in demos. Neither competitor is a perfect fit, but you understand their pricing. More importantly, your vendor rep hears about it.",
        },
        {
          id: "internal-audit",
          label: "Run an internal audit of your actual switching costs",
          description:
            "How long would a migration really take? What's the real cost? Get honest numbers before you sit down.",
          immediateEffects: { trust: 5, operationalQuality: 8, time: -5, money: 3, awareness: 5 },
          traits: { analytical: 0.8, caution: 0.6, longTerm: 0.5 },
          explanation:
            "Knowing your real switching cost changes your negotiating floor. If it's lower than you thought, you have more leverage. If it's higher, you negotiate differently.",
          consequence:
            "Your technical team estimates migration would take 4 months and $80k. That's lower than the vendor assumes. You've found hidden leverage.",
        },
        {
          id: "check-market-rates",
          label: "Research published pricing and peer benchmarks",
          description:
            "Talk to two peers at similar-sized companies who use the same vendor. Find out what they're paying.",
          immediateEffects: { money: 8, time: -3, energy: -3, trust: 5, growth: 5 },
          traits: { analytical: 0.8, assertiveness: 0.5, longTerm: 0.5 },
          explanation:
            "Peer benchmarks are the most credible form of leverage in vendor negotiations. They transform your ask from 'I want a discount' to 'I want market pricing.'",
          consequence:
            "You learn that comparable companies are paying 22% less per seat. That number becomes your anchor in every conversation.",
        },
        {
          id: "wait-for-them",
          label: "Don't do anything — wait for them to come to you",
          description:
            "The vendor needs this renewal too. Let them open the conversation and see where they start.",
          immediateEffects: { energy: 5, time: 8, trust: -3, money: -5 },
          traits: { caution: 0.5, risk: 0.4, speed: 0.2 },
          explanation:
            "Waiting can work if you have genuine alternatives and no urgency. Without either, it just makes you a passive recipient of their terms.",
          consequence:
            "They reach out three weeks before the deadline with their proposed renewal at last year's rates — plus a 15% increase for 'inflationary adjustment.'",
        },
      ],
    },
    {
      id: "open-position",
      week: 2,
      title: "Open Your Position",
      situation:
        "You've called the first negotiation meeting. Your vendor rep is sitting across the table (or on Zoom). How do you open?",
      context:
        "The opening move in a negotiation sets anchors, signals intent, and establishes the dynamic. Go too soft and you leave money on the table. Go too hard and you destroy the relationship.",
      choices: [
        {
          id: "anchor-low",
          label: "Open with a 30% reduction ask — anchor aggressively",
          description:
            "Start high. Ask for 30% off, knowing the final number will land somewhere between your ask and their resistance.",
          immediateEffects: { money: 10, trust: -8, growth: 5, energy: -3 },
          traits: { assertiveness: 0.9, risk: 0.6, analytical: 0.6 },
          explanation:
            "Aggressive anchoring shifts the midpoint of the negotiation. Studies show the side that anchors first gets 15–20% better outcomes on average.",
          consequence:
            "The rep flinches. 'That's not something we can do.' But they don't end the call. They ask what's driving the ask. The door is open.",
        },
        {
          id: "benchmark-ask",
          label: "Lead with peer benchmark data and ask for market pricing",
          description:
            "Show the benchmarking data and frame the ask as: 'We need to be at market rates. Here's what market looks like.'",
          immediateEffects: { money: 8, trust: 5, growth: 8, energy: -3 },
          delayedEffects: [
            {
              roundIndex: 2,
              effects: { money: 5, trust: 3 },
              message:
                "The benchmark data created a factual foundation. The vendor struggled to argue against published market rates.",
            },
          ],
          traits: { analytical: 0.8, assertiveness: 0.6, longTerm: 0.5 },
          explanation:
            "Fact-based openings are harder to rebut. They shift the negotiation from a feelings conversation to a data conversation.",
          consequence:
            "The rep says the benchmarks aren't apples-to-apples — but can't explain why. They agree to come back with a revised proposal.",
        },
        {
          id: "relationship-first",
          label: "Open by appreciating the partnership, then raise the cost concern",
          description:
            "Lead with genuine appreciation for what the platform has delivered, then transition to 'in order to get internal approval, I need better numbers.'",
          immediateEffects: { trust: 10, money: 5, energy: 5, growth: 3 },
          traits: { people: 0.8, collaborative: 0.7, caution: 0.5 },
          explanation:
            "Relationship-first openings preserve goodwill and can unlock flexibility that aggressive openings foreclose. Reps go to bat for clients they like.",
          consequence:
            "The rep seems relieved. 'I'd love to make this work.' The conversation feels collaborative. You wonder if you're leaving money on the table — you might be.",
        },
        {
          id: "budget-constraint",
          label: "Frame it as a budget constraint problem: 'I have $380k to work with'",
          description:
            "Tell them your budget has been cut and you have $380k — 24% below renewal price. Let them solve the problem.",
          immediateEffects: { money: 12, trust: -3, growth: 8, energy: -3 },
          traits: { assertiveness: 0.7, analytical: 0.5, caution: 0.4 },
          explanation:
            "Budget constraint framing takes the ask off you and puts the problem on the vendor. It's effective but requires a credible internal escalation story.",
          consequence:
            "The rep pauses. 'If that's what you have, let me see what I can do.' This often unlocks flexibility that a direct ask wouldn't.",
        },
      ],
    },
    {
      id: "handle-pushback",
      week: 3,
      title: "Handle Vendor Pushback",
      situation:
        "The vendor comes back with a 7% discount — saving you $35k. Far from what you asked for. They're presenting it as their 'best offer.' How do you respond?",
      context:
        "'Best offer' is almost never true the first time it's said. Vendors use it to test whether you'll accept or push. The test is whether you believe them.",
      choices: [
        {
          id: "reject-counter",
          label: "Reject it clearly and counter with specifics",
          description:
            "Say: 'I appreciate the move, but that doesn't solve the problem. I need to get to $400k. What would it take to get there?'",
          immediateEffects: { money: 10, trust: -5, growth: 8, energy: -5 },
          traits: { assertiveness: 0.8, risk: 0.6, longTerm: 0.4 },
          explanation:
            "Rejecting a first counter without being specific confuses the negotiation. Rejecting with a specific ask focuses it.",
          consequence:
            "The rep escalates internally. Three days later they come back with 14%. That's still not $400k — but it's double what they offered an hour ago.",
        },
        {
          id: "accept-with-add-ons",
          label: "Accept the discount but negotiate add-on value",
          description:
            "Take the 7% but ask for expanded licenses, a dedicated CSM, or extended payment terms as part of the deal.",
          immediateEffects: { trust: 8, money: 5, operationalQuality: 8, satisfaction: 8, growth: 3 },
          traits: { collaborative: 0.7, caution: 0.5, analytical: 0.5 },
          explanation:
            "When price is stuck, value expansion can be worth more than further discounting. Additional licenses and support have real economic value.",
          consequence:
            "They agree to add 20 additional user licenses and a quarterly executive business review. The dollar discount didn't move but the value of the deal improved.",
        },
        {
          id: "invoke-alternative",
          label: "Mention the competitor evaluation you've been running",
          description:
            "Now's the time to mention that you have alternatives in play. Make it factual, not threatening.",
          immediateEffects: { money: 12, trust: -8, growth: 10, energy: -3 },
          delayedEffects: [
            {
              roundIndex: 3,
              effects: { money: 8, trust: -3 },
              message:
                "The mention of alternatives triggered an internal escalation. Their VP called to set up a call.",
            },
          ],
          traits: { assertiveness: 0.8, risk: 0.6, analytical: 0.6 },
          explanation:
            "Invoking alternatives is the highest-leverage move available — but only if they're credible. Bluffing about alternatives that don't exist usually backfires.",
          consequence:
            "The rep goes quiet for a moment. 'I didn't know you were looking at other options. Let me loop in my manager.' The dynamic shifts.",
        },
        {
          id: "escalate-both-sides",
          label: "Ask to escalate on both sides — bring in your CFO",
          description:
            "Suggest a meeting between your CFO and their VP of Sales. Executive-to-executive conversations often unlock what rep-to-buyer conversations can't.",
          immediateEffects: { trust: 5, money: 8, time: -5, energy: -8, growth: 5 },
          traits: { assertiveness: 0.7, risk: 0.5, people: 0.4 },
          explanation:
            "Executive escalation signals seriousness and often surfaces discretionary budget that field reps can't access.",
          consequence:
            "The executive meeting happens within a week. Their VP brings a revised offer — 18% off plus a multi-year lock-in option. The conversation just got more interesting.",
        },
      ],
    },
    {
      id: "bring-alternatives",
      week: 4,
      title: "Play the Alternative Card",
      situation:
        "You're two weeks from the deadline. The negotiation is stalled at 14% off. You need to decide how hard to play the alternative threat.",
      context:
        "The alternative card is the most powerful and most dangerous move in vendor negotiation. Used correctly, it unlocks budget the vendor never planned to offer. Used incorrectly, it damages a relationship you depend on.",
      choices: [
        {
          id: "formal-rfp",
          label: "Issue a formal RFP to two competitors and CC your vendor",
          description:
            "Make the alternative evaluation official and visible. Send a formal request for proposal and include your current vendor in the distribution.",
          immediateEffects: { money: 15, trust: -12, growth: 10, time: -5, energy: -5 },
          traits: { analytical: 0.8, assertiveness: 0.7, longTerm: 0.6 },
          explanation:
            "A formal RFP is the hardest alternative signal you can send. It's expensive in relationship cost but effective in creating urgency.",
          consequence:
            "Your vendor's sales VP calls you directly the same day. 'Can we find a way to make this work before you go down this path?' The number moves.",
        },
        {
          id: "informal-mention",
          label: "Casually mention you're 'evaluating your options' for next year",
          description:
            "Plant the seed without fully playing the card. Let them draw their own conclusions.",
          immediateEffects: { money: 8, trust: -3, growth: 5, energy: 3 },
          traits: { assertiveness: 0.6, caution: 0.5, people: 0.4 },
          explanation:
            "Informal signals allow both sides to save face. The vendor can respond without making it a formal escalation.",
          consequence:
            "The rep reads the signal clearly. 'I'll see if I can find something.' Two days later, the offer improves by an additional 5%.",
        },
        {
          id: "set-hard-deadline",
          label: "Set a hard internal decision deadline and communicate it",
          description:
            "Tell the vendor: 'Our board meets in 10 days. I need a final offer by then or we have to explore alternatives.'",
          immediateEffects: { money: 10, trust: -3, growth: 8, time: -3, energy: -3 },
          delayedEffects: [
            {
              roundIndex: 4,
              effects: { money: 5, trust: 3 },
              message:
                "The deadline worked. The vendor came back in 8 days with a revised offer to avoid losing the deal before your board meeting.",
            },
          ],
          traits: { assertiveness: 0.8, speed: 0.7, risk: 0.5 },
          explanation:
            "Deadlines accelerate decisions. If your internal deadline is real, it's not a bluff — it's a fact. Credible time pressure is legitimate leverage.",
          consequence:
            "The vendor's urgency visibly increases. You get a revised offer in 8 days. They don't want to lose a $500k renewal to a competitor over 6%.",
        },
        {
          id: "stay-in-relationship",
          label: "Pull back from alternative threats — prioritize the relationship",
          description:
            "You've heard 14% is real. The alternative threat might improve it further but at relationship cost. Take the deal.",
          immediateEffects: { trust: 10, money: -5, satisfaction: 5, energy: 5, operationalQuality: 5 },
          traits: { people: 0.7, caution: 0.6, longTerm: 0.5 },
          explanation:
            "Vendor relationships are long-term. Sometimes the right move is accepting a good deal to preserve a partnership that creates value beyond the contract price.",
          consequence:
            "You accept 14%. The rep is visibly relieved. The relationship warms. Two months later, they give you early access to a new feature that turns out to be valuable.",
        },
      ],
    },
    {
      id: "close-deal",
      week: 5,
      title: "Close the Deal",
      situation:
        "The vendor's final offer is 18% off — saving you $90k — plus 3 months free onboarding support. The deadline is tomorrow. What's your final move?",
      context:
        "Closing is not just about the final number. It's about the terms, the relationship status after signing, and what you've established for future renewal cycles.",
      choices: [
        {
          id: "sign-now",
          label: "Sign today and lock in the 18%",
          description:
            "18% off is a real win. Don't risk a good deal chasing a great one.",
          immediateEffects: { money: 15, trust: 8, growth: 8, satisfaction: 8, energy: 5 },
          traits: { speed: 0.7, caution: 0.5, people: 0.4 },
          explanation:
            "Knowing when to stop is as important as knowing when to push. Over-negotiating can sour a deal that was already good.",
          consequence:
            "You sign. The rep sends a handshake note. You've saved $90k and maintained the relationship. Both sides leave the table satisfied.",
        },
        {
          id: "one-more-ask",
          label: "Make one final ask — a price cap for the next renewal",
          description:
            "Before signing, ask that the next renewal increase be capped at 5% regardless of market conditions.",
          immediateEffects: { money: 10, trust: -3, growth: 8, operationalQuality: 8, energy: -3 },
          traits: { assertiveness: 0.7, growth: 0.5, risk: 0.5 },
          explanation:
            "Price cap clauses protect against renewal inflation and often cost the vendor nothing — they're betting on your continued use, not on raising prices.",
          consequence:
            "They agree to a 5% cap after some deliberation. You've locked in current pricing discipline for two renewal cycles. Smart deal engineering.",
        },
        {
          id: "multi-year-deal",
          label: "Offer to sign a 3-year deal in exchange for 25% off",
          description:
            "Propose a multi-year commitment in exchange for a better discount. You give them certainty; they give you price.",
          immediateEffects: { money: 12, trust: 8, growth: 10, satisfaction: 5, cash: -50000 },
          traits: { longTerm: 0.8, analytical: 0.6, caution: 0.5 },
          explanation:
            "Multi-year commitments work if you have confidence in the platform. The discount is real but you lose flexibility if better alternatives emerge.",
          consequence:
            "They immediately accept. 25% off for 3 years saves you $375k over the contract period. Assuming the platform stays valuable, this is your best deal of the year.",
        },
        {
          id: "walk-away",
          label: "Walk away — tell them you need 22% to proceed",
          description:
            "Make one last stand. 18% is close but not right. Push to 22% or walk.",
          immediateEffects: { money: 8, trust: -10, growth: 5, energy: -8, time: -5 },
          delayedEffects: [
            {
              roundIndex: 5,
              effects: { money: 5, trust: -5 },
              message:
                "After 48 hours of silence, they came back at 20%. Close to what you asked for — but the relationship has a new scar.",
            },
          ],
          traits: { assertiveness: 0.9, risk: 0.8, caution: 0.1 },
          explanation:
            "Final-moment ultimatums work when the vendor has more to lose than you do. After 30 days of negotiation, both sides are close to done. The walk-away risk is real.",
          consequence:
            "48 hours of silence. Then: 20%. You got more — but the rep's tone in the confirmation email is noticeably cooler. You won the number and paid with relationship capital.",
        },
      ],
    },
  ],
  resultRules: [
    {
      id: "power-negotiator",
      label: "Power Negotiator",
      description:
        "You created leverage, used it correctly, and walked away with a deal that materially changed the economics. That's sophisticated negotiation.",
      condition: (s) => s.money >= 80 && s.trust >= 70,
      priority: 1,
    },
    {
      id: "mutual-win",
      label: "Mutual Win",
      description:
        "Both sides got something. You got a better deal; they kept a valuable customer. This is the outcome that compounds best over time.",
      condition: (s) => s.money >= 65 && s.trust >= 75,
      priority: 2,
    },
    {
      id: "relationship-preserved",
      label: "Relationship Preserved",
      description:
        "You didn't win on price, but you didn't damage the relationship either. In a platform dependency situation, that's a defensible outcome.",
      condition: (s) => s.trust >= 80 && s.money >= 55,
      priority: 3,
    },
    {
      id: "deal-closed",
      label: "Deal Closed",
      description:
        "You got the contract signed. Not your best outcome, not your worst. You have data for next time.",
      condition: (s) => s.money >= 55,
      priority: 4,
    },
    {
      id: "caved-under-pressure",
      label: "Caved Under Pressure",
      description:
        "The vendor's first counter should have been your starting point, not your final answer. Better preparation and clearer alternatives would have changed this.",
      condition: (s) => s.money < 50,
      priority: 5,
    },
    {
      id: "burned-vendor",
      label: "Burned the Vendor",
      description:
        "You may have saved money but damaged the relationship. When you need a favor — faster support, an exception, an early feature — you'll feel the cost of this.",
      condition: (s) => s.trust < 40,
      priority: 6,
    },
    {
      id: "default",
      label: "Deal Closed",
      description:
        "You got through it. Negotiation is a skill that compounds — you're better at this now than you were going in.",
      condition: () => true,
      priority: 7,
    },
  ],
  scoring: {
    dimensions: [
      { key: "money", weight: 0.40 },
      { key: "trust", weight: 0.35 },
      { key: "time", weight: 0.25 },
    ],
  },
  visibleMetrics: [
    { label: "Financial Outcome", stateKey: "money", format: "score" },
    { label: "Vendor Relationship", stateKey: "trust", format: "score" },
    { label: "Time Saved", stateKey: "time", format: "score" },
    { label: "Operational Quality", stateKey: "operationalQuality", format: "score" },
  ],
};