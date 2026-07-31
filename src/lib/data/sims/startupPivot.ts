import type { Simulation } from "@/lib/engine/types";

export const startupPivotSimulation: Simulation = {
  id: "startup-pivot",
  title: "Pivot or Persist",
  category: "Business",
  description:
    "Your SaaS startup has 3 months of runway. User growth is flat. Your co-founder wants to pivot. Your lead investor says stay the course. What do you do?",
  longDescription:
    "Startup pivots are romanticized in founder mythology, but the reality is messy and terrifying. Face down the hardest decision in startup life: do you double down on the original thesis, pivot to what users actually seem to want, or start looking for an acqui-hire? Every stakeholder has a different opinion.",
  duration: "30 min",
  difficulty: "Hard",
  decisions: 7,
  initialState: {
    money: 45,
    time: 50,
    energy: 60,
    trust: 60,
    growth: 30,
    cash: 80000,
    revenue: 12000,
    costs: 18000,
    customers: 85,
    satisfaction: 55,
    awareness: 30,
    teamEnergy: 55,
    operationalQuality: 65,
    weeksRemaining: 12,
  },
  rounds: [
    {
      id: "diagnose-growth",
      week: 1,
      title: "Diagnose the Problem",
      situation:
        "Three months of flat MRR. You're at $12k/month, burn is $18k, and you have 80 days of runway. Before you decide anything, you need to understand why growth stopped.",
      context:
        "Most founders mistake the symptom (flat growth) for the problem. The real issue could be positioning, product-market fit, sales motion, or churn. The diagnosis determines the prescription.",
      choices: [
        {
          id: "customer-interviews",
          label: "Run 10 customer interviews this week",
          description:
            "Cancel everything else and talk to your best customers and your churned customers. Let the data tell you where the problem actually is.",
          immediateEffects: { time: -10, energy: -8, growth: 8, trust: 5, satisfaction: 5 },
          delayedEffects: [
            {
              roundIndex: 2,
              effects: { growth: 5, trust: 5 },
              message:
                "The interviews surface a pattern you'd missed — customers love the core feature but never adopt the rest of the product. That's your wedge.",
            },
          ],
          traits: { analytical: 0.7, people: 0.7, collaborative: 0.6 },
          explanation:
            "Founders who talk to customers weekly have 3x higher product-market fit scores than those who don't.",
          consequence:
            "Ten conversations in five days. Two themes emerge: customers use you for one specific workflow and find everything else confusing. That clarity is uncomfortable but clarifying.",
        },
        {
          id: "analyze-data",
          label: "Deep-dive your product analytics",
          description:
            "Spend a week in Mixpanel and Amplitude. Map every user journey, find where people drop off, and identify the features your retained customers use.",
          immediateEffects: { time: -5, energy: -5, growth: 5, operationalQuality: 8 },
          traits: { analytical: 0.9, caution: 0.6, longTerm: 0.5 },
          explanation:
            "Analytics reveal what users do. Interviews reveal why. You need both, but analytics can surface patterns at scale that interviews can't.",
          consequence:
            "The data is sobering. 70% of users never make it past the third step in onboarding. You've been building features for the 30% who figured it out.",
        },
        {
          id: "talk-to-investors",
          label: "Talk to your investors before acting",
          description:
            "Get perspective from your lead VC before making any moves. They've seen this pattern before.",
          immediateEffects: { trust: 8, time: -3, energy: -3, money: 3 },
          traits: { collaborative: 0.7, people: 0.6, caution: 0.5 },
          explanation:
            "Investors who've backed dozens of companies have pattern-matched this situation before. Their advice is imperfect but informed.",
          consequence:
            "Your investor tells you to stop adding features and fix retention first. It's not what you wanted to hear but it's probably right.",
        },
        {
          id: "ship-new-feature",
          label: "Ship the feature you think will unlock growth",
          description:
            "You've had a hypothesis sitting in the backlog for months. Stop analyzing and ship it.",
          immediateEffects: { energy: -8, time: -8, growth: 3, operationalQuality: -5, money: -5 },
          traits: { speed: 0.8, risk: 0.6, growth: 0.6 },
          explanation:
            "Shipping without diagnosing is guessing at scale. Sometimes it pays off — but usually it just burns time and cash faster.",
          consequence:
            "You ship in a week. Three customers try it. Two ignore it. One loves it. Not the signal you needed. Two weeks of runway gone on a coin flip.",
        },
      ],
    },
    {
      id: "pivot-or-persist",
      week: 3,
      title: "Pivot or Persist",
      situation:
        "You've done the analysis. Your co-founder wants to pivot toward the workflow where you see most engagement. Your investor wants you to double down on the original vision. You have to decide.",
      context:
        "The word 'pivot' covers a spectrum. A positioning pivot is cheap and fast. A product pivot takes 3–6 months. A market pivot might as well be a new company. What kind of change is actually needed here?",
      choices: [
        {
          id: "positioning-pivot",
          label: "Reposition around your power use case",
          description:
            "Don't rebuild the product — rebrand and rewrite the website around the workflow that's actually working. Same product, sharper story.",
          immediateEffects: { time: -5, energy: -5, growth: 10, trust: 5, awareness: 8, money: -3 },
          delayedEffects: [
            {
              roundIndex: 3,
              effects: { customers: 15, revenue: 2000, satisfaction: 5 },
              message:
                "The repositioning sharpens your ICP. Three new customers this month found you because the message finally matched what they were searching for.",
            },
          ],
          traits: { analytical: 0.6, caution: 0.5, growth: 0.6 },
          explanation:
            "Positioning pivots are the highest-ROI pivots — they cost weeks, not months, and often solve the growth problem without touching code.",
          consequence:
            "You rewrite the homepage in a week and update all your outbound messaging. Response rates on cold outbound jump from 2% to 6% within two weeks.",
        },
        {
          id: "full-product-pivot",
          label: "Commit to a full product pivot",
          description:
            "Rebuild the core product around the workflow your best customers love. This means halting all current roadmap work.",
          immediateEffects: { growth: 12, trust: -5, energy: -10, time: -12, cash: -10000, teamEnergy: -8 },
          traits: { risk: 0.8, growth: 0.7, speed: 0.6 },
          explanation:
            "Full product pivots sometimes work — but they require runway, team conviction, and a clear new hypothesis, not just desperation.",
          consequence:
            "Your team rallies around the new direction. Three weeks in, two engineers quit over the uncertainty. You're moving faster but with less capacity.",
        },
        {
          id: "stay-course",
          label: "Stay the course — the vision is right, the execution is wrong",
          description:
            "Agree with your investor. The market opportunity is real. Fix the onboarding and sales motion before questioning the product.",
          immediateEffects: { trust: 8, money: 3, growth: -5, teamEnergy: -5 },
          traits: { caution: 0.7, longTerm: 0.5, analytical: 0.4 },
          explanation:
            "Sometimes the problem is a leaky bucket, not a bad product. Fixing retention before acquiring more customers is the mathematically correct move.",
          consequence:
            "You focus on onboarding. Activation rate climbs from 30% to 52% over four weeks. Your co-founder thinks you're moving too slowly. Tension builds.",
        },
        {
          id: "acqui-hire-explore",
          label: "Start quiet conversations about an acqui-hire",
          description:
            "Explore whether a larger company would pay to bring your team on. Keep it confidential from the team for now.",
          immediateEffects: { money: 5, trust: -10, energy: -3, growth: -8, teamEnergy: -5 },
          traits: { analytical: 0.6, caution: 0.6, longTerm: 0.3 },
          explanation:
            "An acqui-hire might be the best outcome for investors and founders — but starting those conversations too early can leak, demoralizing your team.",
          consequence:
            "One of your engineers hears through a mutual contact that you're 'exploring options.' The next team meeting is very quiet.",
        },
      ],
    },
    {
      id: "cofounder-conflict",
      week: 5,
      title: "Handle the Co-founder Conflict",
      situation:
        "Your co-founder and you have reached an impasse. She wants to move faster on the pivot; you want to validate before committing. The tension is affecting the team.",
      context:
        "Co-founder conflict is the leading cause of early-stage startup failure. The resolution isn't about who's right — it's about whether you can still build together.",
      choices: [
        {
          id: "structured-decision",
          label: "Create a structured 2-week experiment to test both approaches",
          description:
            "Propose a clear test: her team tests the pivot direction, your team fixes onboarding. You'll compare results in two weeks and let data decide.",
          immediateEffects: { trust: 10, growth: 5, time: -5, teamEnergy: 5 },
          traits: { analytical: 0.8, collaborative: 0.6, longTerm: 0.6 },
          explanation:
            "Time-boxed experiments take the ego out of disagreements. Both sides feel heard, and data becomes the arbiter.",
          consequence:
            "She agrees. The experiment gives the team clarity and direction. Two weeks later, you both look at the results and make the call together.",
        },
        {
          id: "give-her-lead",
          label: "Give her the lead on the new direction",
          description:
            "You concede. Let her drive the pivot strategy while you focus on operations and fundraising.",
          immediateEffects: { trust: 5, energy: 8, growth: 8, teamEnergy: 8, time: 5 },
          traits: { people: 0.7, collaborative: 0.7, caution: 0.4 },
          explanation:
            "Splitting domains reduces conflict and gives both founders ownership. It also lets you fundraise while the product evolves.",
          consequence:
            "Handing her the product direction re-energizes her. The team reads the signals and relaxes. You refocus on extending runway.",
        },
        {
          id: "mediate-advisor",
          label: "Bring in a trusted advisor to mediate",
          description:
            "Ask your most respected mutual mentor to facilitate a working session. Get the conflict into the open professionally.",
          immediateEffects: { trust: 8, time: -5, energy: -5, growth: 3 },
          traits: { collaborative: 0.8, people: 0.6, caution: 0.5 },
          explanation:
            "Third-party mediation surfaces the real disagreement underneath the surface argument — which is usually about vision, not tactics.",
          consequence:
            "The advisor session is uncomfortable but productive. You both realize you agree on the destination — you just disagree on the route. That's a different problem.",
        },
        {
          id: "force-decision",
          label: "Force a decision as CEO — this is your call",
          description:
            "Remind her that you're the CEO and the strategic call is yours. Make the decision and expect her to execute.",
          immediateEffects: { trust: -12, growth: -5, energy: 5, money: 3 },
          traits: { assertiveness: 0.9, speed: 0.7, risk: 0.6 },
          explanation:
            "Exercising CEO authority can resolve the immediate conflict but rarely resolves the underlying one — and it damages the partnership long-term.",
          consequence:
            "She executes but she's clearly disengaged. Three weeks later she tells you she's thinking about leaving. The company survives the conflict but loses its best engineer.",
        },
      ],
    },
    {
      id: "investor-communication",
      week: 7,
      title: "Investor Update",
      situation:
        "Your monthly investor update is due. Your metrics are mixed: activation is up, MRR is flat, runway is now 6 weeks. How do you communicate this?",
      context:
        "Investor updates are a trust exercise. Founders who spin bad news destroy the relationship. Founders who lead with problems often get more help than those who hide them.",
      choices: [
        {
          id: "full-transparency",
          label: "Full transparency — metrics, problems, and what you need",
          description:
            "Lead with the truth: runway situation, what's working, what isn't, and a specific ask for help.",
          immediateEffects: { trust: 12, energy: -3, money: 5, growth: 3 },
          delayedEffects: [
            {
              roundIndex: 5,
              effects: { cash: 20000, money: 8 },
              message:
                "Your lead investor forwards your update to two angels. One writes you a $20k bridge check within a week.",
            },
          ],
          traits: { ethics: 0.9, people: 0.7, caution: 0.5 },
          explanation:
            "Transparent founders get more bridge capital. Investors who see problems early have time to help.",
          consequence:
            "Your investor responds within an hour. She's not happy about the runway but she respects the honesty. She starts making calls.",
        },
        {
          id: "highlight-wins",
          label: "Lead with activation improvements, mention runway briefly",
          description:
            "Frame the update around the positive trends. Include runway as a data point but don't make it the headline.",
          immediateEffects: { trust: -5, energy: 3, money: 3, awareness: 3 },
          traits: { risk: 0.5, speed: 0.4, caution: 0.3 },
          explanation:
            "Selectively positive updates buy short-term goodwill but damage trust when the full picture emerges — and it always emerges.",
          consequence:
            "Your investor writes back with encouragement. Three weeks later when you ask for bridge funding, she's caught off guard and annoyed you buried the lead.",
        },
        {
          id: "request-bridge",
          label: "Skip the update and directly request a bridge conversation",
          description:
            "Be direct: ask your lead investor for an urgent call to discuss a bridge round before the next update cycle.",
          immediateEffects: { trust: 3, time: 5, money: 8, cash: 5000 },
          traits: { assertiveness: 0.6, analytical: 0.6, caution: 0.4 },
          explanation:
            "When runway is critical, the update is secondary. The bridge conversation is the only one that matters.",
          consequence:
            "She takes the call immediately. The directness earns respect. You end the call with a verbal commitment to a bridge if you hit one more metric milestone.",
        },
        {
          id: "miss-update",
          label: "Miss the update — focus on building instead",
          description:
            "You don't have time for investor relations right now. Skip it and ship.",
          immediateEffects: { trust: -10, energy: 5, time: 5, money: -5 },
          traits: { risk: 0.8, caution: 0.1, speed: 0.3 },
          explanation:
            "Missing investor updates is almost never justified. It signals chaos and destroys the systematic trust you need when you need capital.",
          consequence:
            "Your investor emails asking if everything is okay. The follow-up conversation takes three times as long as the update would have. You lost time, not gained it.",
        },
      ],
    },
    {
      id: "execute-strategy",
      week: 9,
      title: "Execute the Strategy",
      situation:
        "You've committed to a direction — repositioning around your strongest use case. Now you need to decide how aggressively to go to market with limited runway.",
      context:
        "With 6 weeks of runway, every dollar and hour is load-bearing. Over-investing in marketing burns cash. Under-investing means the relaunch doesn't get seen.",
      choices: [
        {
          id: "paid-acquisition",
          label: "Run a focused paid acquisition test on LinkedIn",
          description:
            "Spend $5k on LinkedIn ads targeting the exact persona your repositioned message is built for. Get data fast.",
          immediateEffects: { cash: -5000, money: -5, growth: 10, awareness: 12, customers: 5 },
          traits: { growth: 0.8, risk: 0.6, speed: 0.6, analytical: 0.5 },
          explanation:
            "Paid channels provide instant feedback on message-market fit. At this stage, speed of learning beats cost of acquisition.",
          consequence:
            "Conversion rates are 3x your organic baseline. You sign two new customers directly from the campaign. It's expensive per customer but it proves the message works.",
        },
        {
          id: "outbound-push",
          label: "Do a 50-prospect outbound blitz with the new positioning",
          description:
            "Write a sharp cold sequence and manually send to 50 highly targeted prospects this week.",
          immediateEffects: { time: -8, energy: -8, growth: 8, customers: 3, trust: 3 },
          traits: { assertiveness: 0.7, growth: 0.6, speed: 0.7 },
          explanation:
            "Outbound is slow but free and creates real relationships. With limited cash, it's often the right move before spending on paid.",
          consequence:
            "You send 50 emails. 8 reply. 3 take calls. 1 converts. The hit rate is better than before — the new message is resonating.",
        },
        {
          id: "content-play",
          label: "Publish a thought-leadership piece and let it compound",
          description:
            "Write a definitive guide for your target persona. Get it on HackerNews and relevant communities.",
          immediateEffects: { time: -5, energy: -5, growth: 5, awareness: 15, satisfaction: 5 },
          delayedEffects: [
            {
              roundIndex: 6,
              effects: { customers: 8, awareness: 8, growth: 5 },
              message:
                "The article hit the front page of HackerNews. Eight inbound leads came in over the next two weeks.",
            },
          ],
          traits: { longTerm: 0.7, growth: 0.6, caution: 0.5 },
          explanation:
            "Content compounds — a great piece keeps generating leads for months. But it takes time, which is the resource you have least of.",
          consequence:
            "The post gets traction. It's not an immediate pipeline but it establishes credibility in a way paid ads never could.",
        },
        {
          id: "double-down-retention",
          label: "Double down on existing customers — expand before acquire",
          description:
            "Instead of new customer acquisition, focus on expansion revenue from your 85 existing accounts.",
          immediateEffects: { trust: 8, satisfaction: 10, revenue: 3000, growth: 5, customers: -2 },
          traits: { analytical: 0.7, longTerm: 0.7, caution: 0.6 },
          explanation:
            "Expansion revenue has zero CAC and signals strong product-market fit to future investors. It's the fastest path to improved unit economics.",
          consequence:
            "You reach out to your top 20 accounts with an expansion offer. Seven upgrade. MRR grows $3k this month — the first growth you've seen in three months.",
        },
      ],
    },
    {
      id: "manage-morale",
      week: 10,
      title: "Manage Team Morale",
      situation:
        "Your team knows runway is tight. Two engineers are anxious and have started taking recruiter calls. How do you handle it?",
      context:
        "Talent flight accelerates in tough times. The best people — the ones everyone wants — leave first. Keeping them requires honesty, not spin.",
      choices: [
        {
          id: "full-team-transparency",
          label: "Hold a full-team all-hands with the real numbers",
          description:
            "Share the runway situation honestly, explain your plan, and let people make informed decisions about staying.",
          immediateEffects: { trust: 12, teamEnergy: 5, energy: -5, growth: 3 },
          traits: { ethics: 0.8, people: 0.8, collaborative: 0.7 },
          explanation:
            "Radical transparency in crisis builds loyalty with people who choose to stay. The ones who leave would have left anyway.",
          consequence:
            "Two people take the week to decide and stay. One leaves within two weeks. But the three who remain are fully committed. The team actually gets tighter.",
        },
        {
          id: "individual-conversations",
          label: "Have private conversations with your two at-risk engineers",
          description:
            "Address their anxiety directly in 1:1s. Be honest about the situation and ask what it would take for them to stay.",
          immediateEffects: { trust: 8, teamEnergy: 8, time: -5, energy: -5 },
          traits: { people: 0.7, collaborative: 0.6, caution: 0.5 },
          explanation:
            "Individual conversations are more targeted than all-hands — people often stay for personal reasons that a group setting can't address.",
          consequence:
            "One engineer wants a title change and clearer ownership. Done. The other is worried about their personal runway. You give them a written commitment on next salary payment timing.",
        },
        {
          id: "offer-equity-acceleration",
          label: "Offer equity acceleration as a retention incentive",
          description:
            "Grant a 12-month cliff waiver to your top two engineers if they stay through the current fundraise.",
          immediateEffects: { trust: 10, teamEnergy: 10, money: -5, growth: 3 },
          traits: { people: 0.6, longTerm: 0.5, analytical: 0.5 },
          explanation:
            "Equity is the one lever startups have that big companies can't match. Using it strategically at inflection points can be the difference between survival and collapse.",
          consequence:
            "Both engineers accept. They come to work the next day with visibly different energy. One says 'I'm not going anywhere — let's figure this out.'",
        },
        {
          id: "say-nothing",
          label: "Don't address it directly — morale will follow results",
          description:
            "Focus on shipping. Good results will fix the morale problem better than any conversation.",
          immediateEffects: { trust: -8, teamEnergy: -8, energy: 5, time: 5 },
          traits: { risk: 0.6, speed: 0.4, caution: 0.2 },
          explanation:
            "Avoiding difficult conversations doesn't make anxiety go away — it lets it compound in the absence of information.",
          consequence:
            "One engineer gives notice by the end of the week. The remaining team is visibly anxious. You're two engineers lighter going into the most critical stretch.",
        },
      ],
    },
    {
      id: "fundraising-push",
      week: 12,
      title: "The Final Push",
      situation:
        "Two weeks of runway. You have three investor meetings this week. How do you walk in?",
      context:
        "Fundraising with two weeks of runway is not the same conversation as fundraising with six months. The investor knows. How you hold that dynamic defines whether you close.",
      choices: [
        {
          id: "own-the-narrative",
          label: "Own the narrative — lead with what you learned",
          description:
            "Frame the story as: 'We diagnosed the problem, pivoted our positioning, and saw these results. We need capital to scale what's working.'",
          immediateEffects: { trust: 12, money: 10, growth: 10, energy: -5 },
          delayedEffects: [
            {
              roundIndex: 7,
              effects: { cash: 30000, money: 10 },
              message:
                "One investor writes a term sheet after the meeting. It's a small seed extension but it buys you 4 months.",
            },
          ],
          traits: { ethics: 0.8, assertiveness: 0.7, people: 0.6 },
          explanation:
            "Investors fund founders as much as companies. A founder who can diagnose a problem, adapt, and articulate the lesson is fundable even at two weeks of runway.",
          consequence:
            "The second investor says yes to a follow-up. The third passes but gives you two warm intros. By the end of the week you have a term sheet.",
        },
        {
          id: "hide-runway",
          label: "Don't mention the runway situation unless asked",
          description:
            "Present the business normally. If they ask about runway, answer truthfully. Otherwise, focus on the opportunity.",
          immediateEffects: { trust: -8, money: 3, growth: 3 },
          traits: { risk: 0.8, caution: 0.1, speed: 0.5 },
          explanation:
            "Sophisticated investors will find out through due diligence. Getting caught hiding information kills deals faster than having bad metrics.",
          consequence:
            "One investor asks directly about runway in the meeting. Your hesitation is visible. The deal dies in the follow-up email.",
        },
        {
          id: "bridge-ask",
          label: "Go in with a specific, time-bounded bridge ask",
          description:
            "Ask for $50k bridge to hit one specific milestone. Smaller ask, faster close, clear terms.",
          immediateEffects: { trust: 8, money: 8, cash: 10000, growth: 5, time: 5 },
          traits: { assertiveness: 0.6, analytical: 0.6, growth: 0.4 },
          explanation:
            "A small, milestone-tied bridge ask is easier to get a yes on than a full round under pressure. It buys time to close the real round.",
          consequence:
            "Two of the three agree to $25k each. Small checks, but the company survives. You have 6 more weeks to close the full round properly.",
        },
        {
          id: "explore-acquisition",
          label: "Pivot the meeting — ask if they know acquirers",
          description:
            "Change the objective: position this as an acqui-hire conversation. Protect the team.",
          immediateEffects: { money: 5, trust: 5, teamEnergy: -8, growth: -10 },
          traits: { analytical: 0.7, caution: 0.5, longTerm: 0.3 },
          explanation:
            "Sometimes the best outcome is a soft landing. An acqui-hire that protects the team is better than a shutdown that doesn't.",
          consequence:
            "One investor knows a strategic buyer. The intro happens within a week. Acquisition talks begin. It's not the outcome you planned — but the team is protected.",
        },
      ],
    },
  ],
  resultRules: [
    {
      id: "successful-pivot",
      label: "Successful Pivot",
      description:
        "You diagnosed, adapted, and executed. The company is still standing and growing. That is a rare and difficult thing.",
      condition: (s) => s.growth >= 70 && s.trust >= 65,
      priority: 1,
    },
    {
      id: "bridge-funded",
      label: "Bridge Funded",
      description:
        "You kept the investors close and bought time. The company isn't out of danger but you're still in the game.",
      condition: (s) => s.trust >= 75 && s.money >= 55,
      priority: 2,
    },
    {
      id: "stayed-course",
      label: "Stayed the Course",
      description:
        "You trusted the original thesis and survived. Not all pivots are necessary — sometimes the problem is execution, not vision.",
      condition: (s) => s.money >= 65 && s.operationalQuality >= 65,
      priority: 3,
    },
    {
      id: "surviving-founder",
      label: "Surviving Founder",
      description:
        "You're still standing. That's not nothing. Most startups in this situation don't make it to week 12.",
      condition: (s) => s.money >= 40 && s.energy >= 40,
      priority: 4,
    },
    {
      id: "team-fracture",
      label: "Team Fracture",
      description:
        "The conflict broke the team before the market could. Investor trust and team energy collapsed together. Next time, address co-founder dynamics before they cascade.",
      condition: (s) => s.trust < 40 || s.teamEnergy < 30,
      priority: 5,
    },
    {
      id: "dead-on-arrival",
      label: "Dead on Arrival",
      description:
        "The runway ran out before the strategy could work. This happens more often than founders admit. The lessons here are worth more than the outcome.",
      condition: (s) => s.money < 25,
      priority: 6,
    },
    {
      id: "default",
      label: "Surviving Founder",
      description:
        "You made it through one of the hardest stretches a startup can face. The decisions weren't perfect, but you kept making them.",
      condition: () => true,
      priority: 7,
    },
  ],
  scoring: {
    dimensions: [
      { key: "trust", weight: 0.25 },
      { key: "money", weight: 0.25 },
      { key: "growth", weight: 0.30 },
      { key: "energy", weight: 0.20 },
    ],
  },
  visibleMetrics: [
    { label: "Runway (Money)", stateKey: "money", format: "score" },
    { label: "Team Morale", stateKey: "teamEnergy", format: "score" },
    { label: "Growth", stateKey: "growth", format: "score" },
    { label: "Investor Trust", stateKey: "trust", format: "score" },
  ],
  resultCopy: {
    skillExplanations: {
      "Growth Strategy": "You found a path to growth in a difficult moment. That ability to identify and double down on what works is what separates pivots that succeed from those that just burn cash.",
      "Stakeholder Trust": "You kept investors and co-founders aligned during a stressful period. Startups fail more often from relationship collapse than from bad markets.",
    },
    blindSpotExplanations: {
      "Financial Discipline": "Runway is everything in a pivot. Every dollar spent on the wrong thesis extends your time on the wrong path.",
    },
    replayFocus: "Try full transparency with investors in round four — it unlocks bridge options in the final round.",
    suggestedNext: "board-meeting",
  },
};