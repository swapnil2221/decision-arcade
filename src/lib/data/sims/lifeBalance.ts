import type { Simulation } from "@/lib/engine/types";

export const lifeBalanceSimulation: Simulation = {
  id: "life-balance",
  title: "The Big Life Decision",
  category: "Personal Life",
  description:
    "Your dream job offer just arrived — in another city. Your partner has roots here. Your aging parent needs support. There is no clean answer.",
  longDescription:
    "Some of the most consequential decisions in life have no business case to analyze. Navigate the emotional, relational, and logistical complexity of a major life choice with multiple competing values. This simulation won't tell you the right answer — but it will show you the real trade-offs.",
  duration: "20 min",
  difficulty: "Medium",
  decisions: 5,
  initialState: {
    money: 70,
    time: 60,
    energy: 65,
    trust: 75,
    growth: 35,
    cash: 45000,
    revenue: 0,
    costs: 0,
    customers: 0,
    satisfaction: 65,
    awareness: 20,
    teamEnergy: 75,
    operationalQuality: 65,
    weeksRemaining: 6,
  },
  rounds: [
    {
      id: "gather-information",
      week: 1,
      title: "Understand the Offer",
      situation:
        "The email arrived on Tuesday. VP of Product at a Series B startup in Austin. 40% raise, meaningful equity, a team of 12. You live in Seattle. Your partner, Jordan, has a job they love here. Your mom is 74 and has been having health issues.",
      context:
        "Big life decisions resist analysis. But gathering better information before deciding is always worth the time. The quality of your decision depends on the quality of your understanding.",
      choices: [
        {
          id: "deep-dive-role",
          label: "Spend the week deeply researching the company and role",
          description:
            "Talk to the CEO, the team, and two former employees. Understand what the role really is before you fall in love with the idea of it.",
          immediateEffects: { money: 5, growth: 10, trust: 3, time: -8, energy: -5 },
          delayedEffects: [
            {
              roundIndex: 1,
              effects: { trust: 5, growth: 5 },
              message:
                "Your research surfaces a red flag: the previous VP of Product left after 8 months. You know to ask about it now.",
            },
          ],
          traits: { analytical: 0.8, caution: 0.6, longTerm: 0.6 },
          explanation:
            "The offer on paper and the role in practice are often very different. Due diligence on career moves pays off in the same way as business due diligence.",
          consequence:
            "You learn the company is real and the team is strong. The CEO is direct and respects your questions. The role is what it says it is.",
        },
        {
          id: "talk-to-jordan",
          label: "Start with a real conversation with your partner",
          description:
            "Before you do anything else, sit down with Jordan and explore this together — not to decide, but to understand each other's real feelings.",
          immediateEffects: { trust: 12, energy: -5, growth: 3, satisfaction: 8 },
          delayedEffects: [
            {
              roundIndex: 2,
              effects: { trust: 5, satisfaction: 5 },
              message:
                "The early conversation gives Jordan time to process. By the time you need to decide, they've moved past the initial fear into actual thinking.",
            },
          ],
          traits: { people: 0.8, collaborative: 0.8, ethics: 0.6 },
          explanation:
            "Relationships survive most decisions. What they rarely survive is one person deciding first and asking for forgiveness second.",
          consequence:
            "Jordan is quiet for a long time. Then they say: 'I'm scared of what this means for us, but I don't want to be the reason you don't do something you love.'",
        },
        {
          id: "research-austin",
          label: "Research what life in Austin actually looks like",
          description:
            "Look at neighborhoods, cost of living, Jordan's career options there, and care options for your mom.",
          immediateEffects: { trust: 5, energy: -3, time: -5, growth: 5, awareness: 8 },
          traits: { analytical: 0.7, caution: 0.5, longTerm: 0.5 },
          explanation:
            "People make location decisions based on abstract ideas of a city. Concrete research — neighborhood, transit, cost — surfaces real constraints.",
          consequence:
            "Austin's cost of living is 18% lower than Seattle. Jordan finds two companies in their field with open roles. Your mom's doctor has a colleague in Austin she respects.",
        },
        {
          id: "consult-mentor",
          label: "Call the mentor who made their own cross-country move",
          description:
            "Talk to someone who's been in exactly this situation. Their experience won't decide for you — but it'll tell you what you can't see yet.",
          immediateEffects: { trust: 8, growth: 8, energy: -3, time: -5, satisfaction: 5 },
          traits: { collaborative: 0.7, people: 0.6, analytical: 0.5 },
          explanation:
            "People who've made the same decision hold information about the experience that analysis can't capture. The regret pattern matters more than the average outcome.",
          consequence:
            "Your mentor says: 'I don't regret going. But I underestimated how lonely the first 6 months would be.' That's useful data.",
        },
      ],
    },
    {
      id: "partner-conversation",
      week: 2,
      title: "The Real Conversation",
      situation:
        "You've done the research. Now you and Jordan need to have the real conversation — not the polite surface version, but the actual one. What's actually being asked of each of you?",
      context:
        "Big decisions in relationships aren't about compromise — they're about understanding what each person actually values and what they can actually live with.",
      choices: [
        {
          id: "open-exploration",
          label: "Open an honest exploration: 'What would need to be true for this to work?'",
          description:
            "Instead of asking Jordan to say yes or no, ask them what conditions would make this feel okay — and be genuinely open to the answer.",
          immediateEffects: { trust: 12, energy: -5, growth: 5, satisfaction: 8 },
          traits: { people: 0.8, collaborative: 0.8, ethics: 0.7 },
          explanation:
            "Conditional framing moves conversations from yes/no to problem-solving. Most 'this can't work' situations become 'here's what would make it work.'",
          consequence:
            "Jordan thinks about it and says: 'If I had a job lined up before we moved, and if we agreed to try it for two years with a genuine re-evaluation, I think I could do this.' That's a workable answer.",
        },
        {
          id: "present-research",
          label: "Present the Austin research and frame it as a shared opportunity",
          description:
            "Share what you learned about Austin — Jordan's job prospects, your mom's care options, the cost of living. Make the case for the move as a shared gain.",
          immediateEffects: { trust: 8, growth: 8, money: 5, satisfaction: 5, energy: -3 },
          traits: { analytical: 0.7, collaborative: 0.6, longTerm: 0.5 },
          explanation:
            "Reframing a move as 'something that could be good for both of us' rather than 'my opportunity that you're sacrificing for' changes the emotional dynamic fundamentally.",
          consequence:
            "Jordan is surprised by the job market research. 'I hadn't thought about my career opportunities there,' they say. The conversation shifts from 'why you'd go' to 'whether we'd both go.'",
        },
        {
          id: "ask-jordan-veto",
          label: "Give Jordan full veto power — 'If you say no, we stay'",
          description:
            "Tell Jordan that this is a joint decision and you mean it. If they're not willing to try this, you'll decline.",
          immediateEffects: { trust: 15, energy: -5, growth: -8, money: -5, satisfaction: 5 },
          traits: { people: 0.7, ethics: 0.6, caution: 0.4 },
          explanation:
            "Full veto power sounds magnanimous but puts a heavy burden on the other person. 'I'll do whatever you want' is not the same as making a decision together.",
          consequence:
            "Jordan feels the weight of the decision more heavily than you intended. They ask: 'Are you sure? Because I don't want to be the reason you resent me for five years.' Now you both feel worse.",
        },
        {
          id: "defer-decide-yourself",
          label: "Make the decision yourself and then ask Jordan to support it",
          description:
            "This is your career. You've processed the information. Make the call and ask Jordan to come with you.",
          immediateEffects: { trust: -10, energy: 5, growth: 5, money: 3, satisfaction: -5 },
          traits: { assertiveness: 0.6, speed: 0.5, risk: 0.4 },
          explanation:
            "Unilateral major decisions in relationships create compliance, not commitment. Jordan might come — but not in the same way.",
          consequence:
            "Jordan comes with you, eventually. But the resentment lives in the small moments — when Jordan misses a friend's wedding, when their job search takes three months.",
        },
      ],
    },
    {
      id: "parent-care",
      week: 3,
      title: "Your Parent Situation",
      situation:
        "Your mom, at 74, has been having health issues. She's independent now but needs monitoring. She lives 20 minutes from your current place. Austin would mean a 3-hour flight away.",
      context:
        "Aging parent decisions don't get easier by deferring them. The question isn't 'what do I owe my parent' — it's 'what does care actually look like across distance, and what are the real limits of what I can provide?'",
      choices: [
        {
          id: "talk-to-mom",
          label: "Have an honest conversation with your mom about the move",
          description:
            "Ask your mom directly what she needs, what she's scared of, and what she thinks you should do. Treat her like an adult.",
          immediateEffects: { trust: 10, energy: -5, growth: 5, satisfaction: 8 },
          delayedEffects: [
            {
              roundIndex: 3,
              effects: { trust: 5, satisfaction: 5 },
              message:
                "Your mom said something unexpected: 'I don't want to be a reason you don't live your life.' That changed how you were thinking about this.",
            },
          ],
          traits: { people: 0.8, ethics: 0.7, collaborative: 0.6 },
          explanation:
            "Parents often accommodate their children's decisions more graciously than those children expect. Assuming what they need without asking them is its own form of disrespect.",
          consequence:
            "Your mom says: 'I'll miss you. But I'm not an invalid. And I want you to have the life you want.' She means it — you can hear it.",
        },
        {
          id: "explore-care-options",
          label: "Research professional care options and visiting schedules",
          description:
            "Investigate in-home care, life alert systems, and what quarterly visits would look like practically and financially.",
          immediateEffects: { money: -3, trust: 5, energy: -5, time: -5, operationalQuality: 8 },
          traits: { analytical: 0.7, people: 0.6, longTerm: 0.6 },
          explanation:
            "Distance care is more possible now than it was a decade ago. Understanding the real options changes the shape of what's possible.",
          consequence:
            "You find a care management service that checks in twice weekly for $800/month. With quarterly visits, the practical gap is smaller than you feared.",
        },
        {
          id: "involve-sibling",
          label: "Call your sibling about sharing parent care responsibility",
          description:
            "Your brother lives nearby but has stayed on the periphery of your mom's care. Have the hard conversation about co-managing it.",
          immediateEffects: { trust: 8, energy: -5, time: -5, teamEnergy: 5, growth: 3 },
          traits: { collaborative: 0.8, people: 0.7, caution: 0.5 },
          explanation:
            "Distributing care responsibility across family is often possible — it just requires the difficult conversation that distance creates urgency for.",
          consequence:
            "Your brother agrees to be the primary local contact. He's relieved you asked — he'd been waiting for permission to take on more.",
        },
        {
          id: "decline-for-parent",
          label: "Decline the offer — your mom needs you here",
          description:
            "The right thing to do is stay. Your mom has no one else close. You'll find another opportunity.",
          immediateEffects: { trust: 5, energy: 3, growth: -15, money: -5, satisfaction: -8 },
          traits: { ethics: 0.9, people: 0.8, caution: 0.5 },
          explanation:
            "Staying for a parent is a legitimate choice. But declining without exploring alternatives is often driven more by guilt than by genuine need.",
          consequence:
            "You decline the offer. Your mom finds out and is quietly devastated that she was the reason. The sacrifice is real on both sides.",
        },
      ],
    },
    {
      id: "negotiate-offer",
      week: 4,
      title: "Negotiate the Offer",
      situation:
        "You've decided you want to try to make this work. Now you need to negotiate the terms that would actually make it viable — salary, timeline, remote flexibility, and more.",
      context:
        "Major life moves have multiple levers. The right negotiation isn't just about the salary — it's about the conditions that let the rest of your life work alongside this decision.",
      choices: [
        {
          id: "negotiate-remote-months",
          label: "Ask for 3 months remote to let Jordan find a job first",
          description:
            "Request that you start fully remote for the first quarter, with the understanding that you'll relocate once Jordan's career situation is sorted.",
          immediateEffects: { trust: 10, growth: 5, money: 5, energy: -3, satisfaction: 8 },
          traits: { assertiveness: 0.6, analytical: 0.6, longTerm: 0.5 },
          explanation:
            "Staggered relocation reduces the dual-life pressure of simultaneous job searches. Many companies accommodate this for senior hires.",
          consequence:
            "The startup agrees to 3 months remote. Jordan is relieved — it takes the time pressure off their job search.",
        },
        {
          id: "negotiate-salary-relocation",
          label: "Push for a $20k higher salary and full relocation package",
          description:
            "The move has real costs. Negotiate a higher starting salary and have the company cover relocation, temporary housing, and a signing bonus.",
          immediateEffects: { money: 12, trust: 3, growth: 5, cash: 15000, energy: -3 },
          traits: { assertiveness: 0.7, analytical: 0.6, growth: 0.5 },
          explanation:
            "Relocation packages are expected for senior hires. Asking for them signals self-respect, not greed — and companies build them into the hiring budget.",
          consequence:
            "They agree to $15k more, full relocation, and two months of temporary housing. The financial risk of the move just dropped significantly.",
        },
        {
          id: "negotiate-equity-acceleration",
          label: "Negotiate accelerated vesting if the company exits in 3 years",
          description:
            "Ask for a double-trigger acceleration clause so that if the company is acquired, your equity vests immediately.",
          immediateEffects: { money: 5, growth: 10, trust: 3, energy: -3, time: -3 },
          traits: { assertiveness: 0.6, longTerm: 0.7, analytical: 0.6 },
          explanation:
            "Acceleration clauses protect your equity in the most likely liquidity scenario. For a Series B startup, this is a very reasonable ask.",
          consequence:
            "The company's lawyer resists initially. After some back and forth, they agree to single-trigger acceleration on a portion of your equity. A real win.",
        },
        {
          id: "accept-as-is",
          label: "Accept the offer as written — the opportunity outweighs the terms",
          description:
            "The opportunity is real. Don't over-engineer the terms. Accept, commit, and make it work.",
          immediateEffects: { trust: 5, growth: 8, energy: 5, satisfaction: 5, money: 3 },
          traits: { caution: 0.5, speed: 0.5, people: 0.4 },
          explanation:
            "Sometimes accepting decisively signals commitment that negotiating-every-term doesn't. Senior hires who negotiate everything signal difficulty before day one.",
          consequence:
            "You accept. The CEO emails back within the hour: 'So glad you're joining. Let's do this.' The energy is right.",
        },
      ],
    },
    {
      id: "final-decision",
      week: 6,
      title: "Make and Commit",
      situation:
        "You have a decision. Now you need to commit to it — not just logistically, but mentally. How you make this final step determines how you'll show up on the other side.",
      context:
        "The quality of a decision isn't just what you choose — it's how fully you commit after choosing. Half-committed moves fail more often than the wrong committed moves.",
      choices: [
        {
          id: "go-and-commit",
          label: "Take the job and commit fully — don't leave an escape hatch",
          description:
            "Tell Jordan: 'We're doing this. Let's make Austin home.' Don't frame it as a trial. Commit to the choice.",
          immediateEffects: { growth: 12, trust: 8, money: 8, satisfaction: 8, energy: 5 },
          traits: { risk: 0.6, growth: 0.8, assertiveness: 0.6 },
          explanation:
            "Full commitment changes outcomes. People who treat major decisions as experiments perform worse than those who commit and adapt.",
          consequence:
            "Jordan matches your energy. You both stop looking backward. Three months in, you both agree it was the right call.",
        },
        {
          id: "stay-and-redirect",
          label: "Decline and find a way to create similar growth here",
          description:
            "This opportunity isn't the only path. Decline, but immediately redirect the energy into your current situation — negotiate a promotion, explore local opportunities.",
          immediateEffects: { trust: 10, satisfaction: 5, growth: -5, money: -3, energy: 8 },
          delayedEffects: [
            {
              roundIndex: 5,
              effects: { growth: 5, trust: 3, money: 5 },
              message:
                "Declining with a plan rather than a retreat meant you immediately channeled the energy into something real.",
            },
          ],
          traits: { caution: 0.7, people: 0.6, longTerm: 0.5 },
          explanation:
            "Declining a specific opportunity isn't the same as declining growth. How you redirect after a 'no' matters as much as the decision itself.",
          consequence:
            "You decline. But you immediately use the competing offer as leverage locally and the energy of the moment to make moves you'd been deferring.",
        },
        {
          id: "two-year-experiment",
          label: "Go with a genuine two-year re-evaluation agreement",
          description:
            "Commit to two years in Austin — fully committed — with an honest re-evaluation of whether it's working for both of you at the 24-month mark.",
          immediateEffects: { trust: 12, growth: 8, satisfaction: 10, money: 5, energy: 5 },
          traits: { analytical: 0.6, caution: 0.5, longTerm: 0.6 },
          explanation:
            "A time-boxed commitment gives both people agency without undermining the commitment itself. It's not a safety net — it's a feedback mechanism.",
          consequence:
            "Jordan says: 'That's fair. Two years, for real. I'm in.' You both show up to the move with the right frame of mind.",
        },
        {
          id: "long-distance-hybrid",
          label: "Try 6 months remote-first before fully relocating",
          description:
            "Stay in Seattle for 6 months while working remotely. Give Jordan's career and your mom's situation time to stabilize.",
          immediateEffects: { trust: 8, money: 3, energy: 3, growth: 3, satisfaction: 3 },
          traits: { caution: 0.6, people: 0.5, risk: 0.4 },
          explanation:
            "Hybrid transitions reduce simultaneous pressure — but also reduce commitment and often extend the uncertainty rather than resolving it.",
          consequence:
            "You split your time between cities. Neither fully works. The relationship lives in Zoom calls. The job suffers from your divided attention. By month five, you've made the full decision you were avoiding at month one.",
        },
      ],
    },
  ],
  resultRules: [
    {
      id: "took-the-leap",
      label: "Took the Leap",
      description:
        "You gathered the information, made the hard choice, and committed fully. The outcome isn't certain — but the decision was made with clarity.",
      condition: (s) => s.money >= 70 && s.growth >= 65,
      priority: 1,
    },
    {
      id: "stayed-and-thrived",
      label: "Stayed and Thrived",
      description:
        "You chose the relationships over the opportunity — and you made that choice actively, not by default. That's its own kind of courage.",
      condition: (s) => s.trust >= 80 && s.energy >= 70,
      priority: 2,
    },
    {
      id: "compromise-found",
      label: "Compromise Found",
      description:
        "You didn't get everything but you got enough. You protected what mattered most and created a path forward. Most real decisions look like this.",
      condition: (s) => s.trust >= 70 && s.money >= 65,
      priority: 3,
    },
    {
      id: "life-in-progress",
      label: "Life in Progress",
      description:
        "The decision is made. It's not perfect, but it's yours. The willingness to make it consciously rather than drift into it matters.",
      condition: (s) => s.trust >= 55 && s.growth >= 40,
      priority: 4,
    },
    {
      id: "burned-out",
      label: "Burned Out",
      description:
        "The process of deciding cost you as much as the decision. Protect your energy in transitions — they're as taxing as the destinations.",
      condition: (s) => s.energy < 40,
      priority: 5,
    },
    {
      id: "regret-either-way",
      label: "Regret Either Way",
      description:
        "You made a choice but didn't fully commit to it. The ambivalence cost you both the upside of going and the peace of staying. Next time: decide, then commit.",
      condition: (s) => s.money < 50 && s.trust < 50,
      priority: 6,
    },
    {
      id: "default",
      label: "Life in Progress",
      description:
        "No simulation can tell you if you made the right life decision. But you made it with more information and more intentionality. That's the best any of us can do.",
      condition: () => true,
      priority: 7,
    },
  ],
  scoring: {
    dimensions: [
      { key: "trust", weight: 0.30 },
      { key: "energy", weight: 0.30 },
      { key: "growth", weight: 0.25 },
      { key: "money", weight: 0.15 },
    ],
  },
  visibleMetrics: [
    { label: "Career Growth", stateKey: "growth", format: "score" },
    { label: "Relationships", stateKey: "trust", format: "score" },
    { label: "Personal Energy", stateKey: "energy", format: "score" },
    { label: "Financial Security", stateKey: "money", format: "score" },
  ],
};