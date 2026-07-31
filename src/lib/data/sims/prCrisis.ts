import type { Simulation } from "@/lib/engine/types";

export const prCrisisSimulation: Simulation = {
  id: "pr-crisis",
  title: "PR Crisis Response",
  category: "Crisis Management",
  description:
    "A viral tweet accuses your company of unfair labor practices. The story is 60% true. Media is calling. Your team is panicking. You have 4 hours to respond.",
  longDescription:
    "Crisis communications is the ultimate test of leadership under pressure. Navigate the first 24 hours of a reputational crisis — deciding what to say, what to admit, who to involve, and how fast to move. Every hour you wait, the story evolves without you.",
  duration: "20 min",
  difficulty: "Hard",
  decisions: 5,
  initialState: {
    money: 75,
    time: 40,
    energy: 55,
    trust: 50,
    growth: 45,
    cash: 0,
    revenue: 0,
    costs: 0,
    customers: 0,
    satisfaction: 40,
    awareness: 70,
    teamEnergy: 45,
    operationalQuality: 60,
    weeksRemaining: 4,
  },
  rounds: [
    {
      id: "immediate-response",
      week: 1,
      title: "Immediate Response Decision",
      situation:
        "The tweet went viral 2 hours ago. It has 40k retweets. Three journalists have emailed. Your Head of Communications is on standby. You have maybe two hours before the story writes itself.",
      context:
        "The first response to a crisis is the most consequential. Silence reads as guilt. A rushed denial often makes things worse. The question is what to say, not whether to say something.",
      choices: [
        {
          id: "immediate-acknowledgment",
          label: "Post an immediate acknowledgment: 'We're aware and investigating'",
          description:
            "Release a short statement within the hour acknowledging you're aware of the concerns and are taking them seriously.",
          immediateEffects: { trust: 8, awareness: -5, energy: -5, time: 5, satisfaction: 5 },
          delayedEffects: [
            {
              roundIndex: 1,
              effects: { trust: 5, satisfaction: 5 },
              message:
                "The quick acknowledgment bought goodwill. Reporters noted you responded within two hours — most companies take 24.",
            },
          ],
          traits: { ethics: 0.9, speed: 0.7, people: 0.6 },
          explanation:
            "An acknowledgment without admission is the correct first move. It proves you're paying attention and stops the 'no response' narrative from forming.",
          consequence:
            "You post: 'We're aware of the concerns raised and are taking them seriously. We'll share more shortly.' The tweet stops accelerating. Journalists mark you as responsive.",
        },
        {
          id: "full-denial",
          label: "Post a full denial: 'These allegations are false'",
          description:
            "Issue a strong rebuttal. The tweet overstated the situation. Push back hard before the narrative solidifies.",
          immediateEffects: { trust: -12, awareness: 5, satisfaction: -8, money: -5, energy: -3 },
          traits: { risk: 0.9, caution: 0.1, speed: 0.5 },
          explanation:
            "Denials that are even partially false become the second story — and the second story is always worse than the first.",
          consequence:
            "Journalists immediately find the employees whose stories are the 40% that is true. Your denial becomes the headline. You've turned a labor story into a trust story.",
        },
        {
          id: "lawyer-review",
          label: "Get legal review before saying anything",
          description:
            "Don't communicate until your legal team has reviewed the situation and approved the language.",
          immediateEffects: { trust: -5, awareness: 5, energy: -3, money: -5, time: -8 },
          traits: { caution: 0.7, analytical: 0.5, longTerm: 0.4 },
          explanation:
            "Legal review is important but can't be the reason for silence in a real-time crisis. Journalists write 'company refused to comment' as a story.",
          consequence:
            "Legal takes three hours. During that time, two journalists publish 'company has not responded.' The delay becomes its own news cycle.",
        },
        {
          id: "ceo-call",
          label: "Get your CEO on a call with your top journalist contact before they publish",
          description:
            "Call in a relationship. Get the CEO on a direct call with the journalist who has the most followers and give them the real story.",
          immediateEffects: { trust: 10, awareness: -8, energy: -8, time: -5, satisfaction: 8 },
          traits: { assertiveness: 0.7, people: 0.6, speed: 0.6 },
          explanation:
            "Going directly to the journalist with real information shapes the story before it's written. It's high-risk but high-reward.",
          consequence:
            "The journalist agrees to hold the story for 24 hours in exchange for an exclusive. You've bought time — now you have to use it.",
        },
      ],
    },
    {
      id: "what-to-admit",
      week: 1,
      title: "Determine What to Admit",
      situation:
        "You've bought a few hours. Now you need to decide what you're actually going to say. The allegations are 60% true. How much do you admit?",
      context:
        "Partial admissions are worse than full admissions or full denials in the court of public opinion. The pattern that kills companies is: deny, deny, admit, apologize. The pattern that saves them is: admit early, act immediately.",
      choices: [
        {
          id: "admit-what-is-true",
          label: "Admit the 60% that's true, specifically and without spin",
          description:
            "Write a statement that directly addresses what actually happened. Don't bury it in passive voice. Own it.",
          immediateEffects: { trust: 15, satisfaction: 10, money: -8, energy: -8, growth: 5 },
          delayedEffects: [
            {
              roundIndex: 2,
              effects: { trust: 8, satisfaction: 5, awareness: -10 },
              message:
                "The admission stopped the investigation cycle. Journalists moved on — there was nothing left to uncover.",
            },
          ],
          traits: { ethics: 0.9, people: 0.7, caution: 0.5 },
          explanation:
            "Companies that admit quickly and fully recover faster and retain more customer trust than those that admit gradually.",
          consequence:
            "Your statement is direct and specific: 'We fell short in three specific areas. Here's what happened, here's what we're doing.' The comments section is mixed but respectful.",
        },
        {
          id: "admit-vaguely",
          label: "Admit there were 'shortcomings' without being specific",
          description:
            "Acknowledge failure without giving journalists specific things to investigate further.",
          immediateEffects: { trust: 3, satisfaction: 3, money: -3, energy: -3 },
          traits: { risk: 0.6, caution: 0.3, analytical: 0.3 },
          explanation:
            "Vague admissions feel like non-admissions. They satisfy no one and give journalists a reason to dig for the specifics you're hiding.",
          consequence:
            "'Shortcomings' appears in every headline with a question mark. Three journalists announce they're investigating further. You've created the second story.",
        },
        {
          id: "admit-and-fire",
          label: "Admit the issues and announce immediate terminations",
          description:
            "Pair the admission with visible accountability: terminate the manager responsible and announce a third-party review.",
          immediateEffects: { trust: 12, satisfaction: 8, money: -10, teamEnergy: -10, energy: -5 },
          traits: { assertiveness: 0.7, ethics: 0.7, speed: 0.6 },
          explanation:
            "Visible accountability — real consequences for real people — is the most powerful trust-rebuilding signal available in a crisis.",
          consequence:
            "The termination is controversial internally. Your team is anxious. But externally, it signals you mean it. The story starts moving away from the company and toward 'what's next.'",
        },
        {
          id: "third-party-investigation",
          label: "Announce an independent third-party investigation",
          description:
            "Don't admit or deny — announce that you've engaged an external firm to investigate and will share findings publicly.",
          immediateEffects: { trust: 5, money: -5, time: -5, energy: -3, growth: -3 },
          traits: { caution: 0.6, analytical: 0.5, speed: 0.2 },
          explanation:
            "Third-party investigations work when the truth is genuinely unknown. When you already know what happened, they look like delay tactics.",
          consequence:
            "Journalists note that you're 'investigating' something that employees already experienced firsthand. The investigation announcement becomes its own story.",
        },
      ],
    },
    {
      id: "media-strategy",
      week: 2,
      title: "Media Engagement Strategy",
      situation:
        "Your statement is out. Now five more journalists are requesting comment. A cable news segment is being planned. Your PR agency is offering three different approaches.",
      context:
        "The media strategy choice in a crisis determines how long it stays in the news cycle. Some approaches burn out fast. Others extend the story for weeks.",
      choices: [
        {
          id: "proactive-media-tour",
          label: "Proactive media tour — your CEO does three major interviews",
          description:
            "Get ahead of the story by putting your CEO in front of the journalists. Answer every question. Don't hide.",
          immediateEffects: { trust: 12, awareness: -12, energy: -10, time: -8, satisfaction: 8 },
          traits: { assertiveness: 0.7, ethics: 0.7, people: 0.6 },
          explanation:
            "Proactive media access ends investigative cycles. When the CEO answers questions, there's nothing left to uncover.",
          consequence:
            "The CEO does three interviews in 48 hours. They're hard but they go well. By the end, journalists have moved on. The story has an ending.",
        },
        {
          id: "written-only",
          label: "Written statements only — no on-camera interviews",
          description:
            "Control the messaging through written communications. No live interviews where follow-ups can go off-script.",
          immediateEffects: { trust: 3, awareness: -3, energy: 3, time: 3, money: 3 },
          traits: { caution: 0.7, analytical: 0.5, longTerm: 0.4 },
          explanation:
            "Written-only crisis communications feel like hiding. They extend the story by giving journalists reason to keep pursuing the interview.",
          consequence:
            "'Company refuses interviews' becomes a meta-story. Journalists pivot to former employees and critics who have no such restrictions.",
        },
        {
          id: "selective-interviews",
          label: "Selective interviews — one major outlet, no others",
          description:
            "Give one major publication an exclusive sit-down. Tell others you're not doing additional interviews.",
          immediateEffects: { trust: 8, awareness: -8, money: 3, energy: -5, satisfaction: 5 },
          delayedEffects: [
            {
              roundIndex: 3,
              effects: { trust: 3, awareness: -5 },
              message:
                "The exclusive ran with a fair headline. The other outlets moved on once they saw the story was covered.",
            },
          ],
          traits: { analytical: 0.6, caution: 0.5, people: 0.5 },
          explanation:
            "A single strong exclusive gives the story a controlled ending without opening yourself to uncontrolled follow-up questioning.",
          consequence:
            "The exclusive runs and it's thorough but fair. Other journalists file their own versions citing the exclusive. The story finds an ending.",
        },
        {
          id: "dark-mode",
          label: "Go dark — no comment, let it blow over",
          description:
            "Stop engaging. The news cycle moves fast. This will be yesterday's news in 72 hours.",
          immediateEffects: { trust: -15, awareness: 8, energy: 5, time: 5, satisfaction: -10 },
          traits: { risk: 0.7, caution: 0.2, speed: 0.1 },
          explanation:
            "'No comment' in a reputational crisis is almost never the right move. The absence of your story leaves others to fill it.",
          consequence:
            "The story doesn't blow over. Without your voice in it, journalists interview employees and activists who have plenty to say. The story evolves against you.",
        },
      ],
    },
    {
      id: "internal-communication",
      week: 3,
      title: "Internal Team Communication",
      situation:
        "Your team is watching this unfold in real time. Some are anxious. Some are angry. Some are leaking to friends. You need to decide how to communicate internally.",
      context:
        "How you handle your team in a crisis determines whether they help you recover or accelerate the damage. Trust your team with information and they protect you. Shut them out and they fill the void with rumors.",
      choices: [
        {
          id: "all-hands-honest",
          label: "Hold an immediate all-hands with full transparency",
          description:
            "Tell the team everything: what happened, what's true, what you're doing about it, and what you need from them.",
          immediateEffects: { trust: 12, teamEnergy: 12, energy: -8, time: -5, satisfaction: 8 },
          traits: { ethics: 0.9, people: 0.8, collaborative: 0.7 },
          explanation:
            "Teams who understand the situation manage information better than teams operating on rumors. Internal leaks dry up when there's nothing left to leak.",
          consequence:
            "The all-hands is uncomfortable but the team respects it. One engineer says: 'I was about to talk to a journalist. Now I don't feel like I need to.' That's the value of transparency.",
        },
        {
          id: "manager-cascade",
          label: "Brief managers, let them cascade to their teams",
          description:
            "Give managers the full picture in a leadership meeting and let them handle their own teams with appropriate context.",
          immediateEffects: { trust: 8, teamEnergy: 5, energy: -5, time: -5, satisfaction: 5 },
          traits: { people: 0.6, collaborative: 0.6, caution: 0.5 },
          explanation:
            "Manager cascades create interpretation gaps. Each layer adds its own filter. What arrives to the team is a distorted version of what you said.",
          consequence:
            "The cascade mostly works. But two managers underplay the situation and their teams feel blindsided when they read the news anyway.",
        },
        {
          id: "company-memo",
          label: "Send a written memo to all employees",
          description:
            "Write a clear, honest memo to the company. Give them the information they need in writing so there's no ambiguity.",
          immediateEffects: { trust: 8, teamEnergy: 8, energy: -3, time: -3, operationalQuality: 5 },
          traits: { caution: 0.5, analytical: 0.5, speed: 0.4 },
          explanation:
            "Written memos are more controlled than live meetings but carry the same risk as written external statements — they can be shared.",
          consequence:
            "The memo lands well. Three paragraphs in, one employee posts it to Blind anonymously. Journalists get it within six hours. Fortunately, it's honest enough to survive that.",
        },
        {
          id: "say-nothing-internally",
          label: "Focus externally — deal with the team once the external crisis is managed",
          description:
            "Your energy is finite. Get the external narrative under control first, then address the team.",
          immediateEffects: { trust: -10, teamEnergy: -10, energy: 5, time: 5, satisfaction: -5 },
          traits: { risk: 0.7, caution: 0.1, speed: 0.3 },
          explanation:
            "Your team is your most loyal and most dangerous audience simultaneously. Silence to them reads as abandonment.",
          consequence:
            "Two engineers tweet their personal perspectives on the situation. They're not unfair — but they add three more voices to a story you're trying to simplify.",
        },
      ],
    },
    {
      id: "long-term-damage-control",
      week: 4,
      title: "Long-Term Recovery",
      situation:
        "The immediate crisis is fading. You need to decide what the company does next — not just to repair reputation but to actually address what went wrong.",
      context:
        "The difference between crisis survival and crisis recovery is what happens after the news cycle ends. Companies that use crises as genuine inflection points come out stronger. Companies that just manage the news cycle do it again.",
      choices: [
        {
          id: "structural-change",
          label: "Announce structural changes: new HR policies, external oversight board",
          description:
            "Use the crisis to make real structural changes. Announce them publicly with specific implementation dates.",
          immediateEffects: { trust: 15, money: -8, growth: 10, satisfaction: 10, teamEnergy: 8 },
          delayedEffects: [
            {
              roundIndex: 4,
              effects: { trust: 8, growth: 5, satisfaction: 5 },
              message:
                "Six months later, a journalist does a follow-up piece. The structural changes are real and verifiable. It becomes a positive story.",
            },
          ],
          traits: { ethics: 0.8, longTerm: 0.8, analytical: 0.6 },
          explanation:
            "Structural changes signal that you understood the problem at a systemic level, not just a PR level. They're expensive but they're the only thing that builds lasting trust.",
          consequence:
            "The announcements are detailed and specific. The employees who were most vocal become cautious supporters. 'Let's see if they mean it,' one says publicly.",
        },
        {
          id: "community-investment",
          label: "Invest in the communities most affected",
          description:
            "Announce a $500k investment in labor rights organizations and affected employee support programs.",
          immediateEffects: { trust: 10, money: -8, satisfaction: 8, growth: 5, awareness: -5 },
          traits: { ethics: 0.7, people: 0.7, longTerm: 0.6 },
          explanation:
            "Community investment shows accountability at a level beyond statements. It's most effective when it's a supplement to internal fixes, not a substitute for them.",
          consequence:
            "The investment is received well externally. Internally, some employees wonder why the money went outside when internal fixes are still pending.",
        },
        {
          id: "silence-and-wait",
          label: "Let the coverage die down naturally — no further statements",
          description:
            "The news cycle will move on. Additional statements just reopen the wound.",
          immediateEffects: { money: 3, energy: 5, time: 5, trust: -5, growth: -5 },
          traits: { risk: 0.6, caution: 0.2, speed: 0.1 },
          explanation:
            "Silence after a crisis can work for reputational management — but it does nothing for the actual underlying problem, which tends to resurface.",
          consequence:
            "Coverage fades. Nine months later, a similar incident with a different employee resurfaces everything. The original story gets a 'pattern of behavior' frame.",
        },
        {
          id: "employee-listening-tour",
          label: "Conduct an internal employee listening tour with an external facilitator",
          description:
            "Hire an external firm to conduct candid employee interviews. Share the findings companywide.",
          immediateEffects: { trust: 12, teamEnergy: 12, money: -5, time: -5, energy: -5, satisfaction: 8 },
          traits: { people: 0.8, collaborative: 0.7, longTerm: 0.6 },
          explanation:
            "Internal listening tours signal that you want to understand, not just manage. They often surface fixes that external PR cannot.",
          consequence:
            "The findings reveal two more systemic issues you weren't aware of. You fix them quietly. One employee says in a review: 'At least they actually listened.'",
        },
      ],
    },
  ],
  resultRules: [
    {
      id: "crisis-turned-opportunity",
      label: "Crisis Turned Opportunity",
      description:
        "You handled this the right way — fast, honest, and with structural change to back it up. You've built more trust than you had before the tweet.",
      condition: (s) => s.trust >= 70 && s.awareness >= 75,
      priority: 1,
    },
    {
      id: "transparent-recovery",
      label: "Transparent Recovery",
      description:
        "You told the truth and did the work. The crisis is behind you and the team trusts you more than they did. That's a real outcome.",
      condition: (s) => s.trust >= 65 && s.energy >= 60,
      priority: 2,
    },
    {
      id: "quiet-managed",
      label: "Damage Contained",
      description:
        "You navigated it without making it worse. The story ended and the company is still standing. In crisis management, that's not nothing.",
      condition: (s) => s.trust >= 55 && s.money >= 65,
      priority: 3,
    },
    {
      id: "denials-backfire",
      label: "Denials Backfired",
      description:
        "The partial truths and delayed admissions extended the story. The second news cycle is always worse than the first. Lead with honesty next time — it's also the faster path.",
      condition: (s) => s.trust < 35,
      priority: 4,
    },
    {
      id: "spiral",
      label: "Spiral",
      description:
        "The crisis compounded. Each response created new problems. When communications and trust both collapse, recovery is measured in years, not weeks.",
      condition: (s) => s.trust < 30 && s.money < 45,
      priority: 5,
    },
    {
      id: "default",
      label: "Damage Contained",
      description:
        "You made it through. Crisis management is an unnatural skill — it requires doing the opposite of what feels safe. You'll be better at this next time.",
      condition: () => true,
      priority: 6,
    },
  ],
  scoring: {
    dimensions: [
      { key: "trust", weight: 0.45 },
      { key: "energy", weight: 0.25 },
      { key: "money", weight: 0.15 },
      { key: "time", weight: 0.15 },
    ],
  },
  visibleMetrics: [
    { label: "Brand Trust", stateKey: "trust", format: "score" },
    { label: "Team Energy", stateKey: "teamEnergy", format: "score" },
    { label: "Awareness", stateKey: "awareness", format: "percent" },
    { label: "Financial Impact", stateKey: "money", format: "score" },
  ],
};