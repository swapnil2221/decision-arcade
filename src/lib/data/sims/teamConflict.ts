import type { Simulation } from "@/lib/engine/types";

export const teamConflictSimulation: Simulation = {
  id: "team-conflict",
  title: "The Team Crisis",
  category: "Leadership",
  description:
    "Your two best engineers are in open conflict. One is threatening to quit. A critical product launch is in 6 weeks. You have to manage the situation without losing anyone.",
  longDescription:
    "Leadership is never more tested than when your best people are in conflict. Navigate performance conversations, team dynamics, and the competing demands of shipping product versus preserving culture. There is no perfect answer — only less-bad ones.",
  duration: "20 min",
  difficulty: "Medium",
  decisions: 5,
  initialState: {
    money: 70,
    time: 55,
    energy: 60,
    trust: 45,
    growth: 50,
    cash: 0,
    revenue: 0,
    costs: 0,
    customers: 0,
    satisfaction: 55,
    awareness: 50,
    teamEnergy: 40,
    operationalQuality: 60,
    weeksRemaining: 6,
  },
  rounds: [
    {
      id: "investigate-conflict",
      week: 1,
      title: "Investigate the Conflict",
      situation:
        "Marcus and Priya — your two senior engineers — have stopped talking to each other. Their teams have split into factions. You need to understand what's actually happening before you can act.",
      context:
        "Conflict investigations are tricky. Ask the wrong person first and you anchor on their version. Ask both simultaneously and you get staged performances. The sequence of information-gathering matters.",
      choices: [
        {
          id: "one-on-ones",
          label: "Start with separate 1:1s with both engineers",
          description:
            "Meet with Marcus and Priya individually. Listen fully before forming any opinion. Take notes, don't react.",
          immediateEffects: { trust: 8, time: -8, energy: -5, teamEnergy: 5 },
          delayedEffects: [
            {
              roundIndex: 1,
              effects: { trust: 5, operationalQuality: 5 },
              message:
                "Both engineers feel heard. The factions soften slightly — word got around that you're taking it seriously.",
            },
          ],
          traits: { people: 0.8, collaborative: 0.7, caution: 0.6 },
          explanation:
            "Hearing both sides before acting is the baseline of good conflict management. The sequence and quality of listening matters more than the speed of resolution.",
          consequence:
            "Each engineer tells you a completely different version of events. The truth is somewhere in the middle — and more structural than personal.",
        },
        {
          id: "team-meeting",
          label: "Hold a team meeting to address it collectively",
          description:
            "Bring everyone into the room. Surface the conflict publicly and ask the team to help solve it together.",
          immediateEffects: { trust: -5, time: -3, teamEnergy: -5, operationalQuality: -5 },
          traits: { collaborative: 0.6, speed: 0.5, risk: 0.4 },
          explanation:
            "Public conflict resolution sounds collaborative but usually amplifies defensiveness. It works for systemic issues, not interpersonal ones.",
          consequence:
            "The meeting becomes an uncomfortable spectacle. Marcus and Priya both perform rather than engage. You end it early. The room is more tense afterward, not less.",
        },
        {
          id: "ask-team",
          label: "Informally ask three other team members for their read",
          description:
            "Quietly gather perspective from three people who work closely with both engineers. They'll see what the principals won't tell you.",
          immediateEffects: { trust: 5, time: -5, energy: -3, awareness: 8 },
          traits: { people: 0.7, collaborative: 0.7, analytical: 0.5 },
          explanation:
            "Peer perspective reveals the organizational dynamics that the conflict is triggering — which is often more useful than the principals' versions.",
          consequence:
            "The team sees it clearly: this is a technical authority conflict that's been brewing for six months. Marcus and Priya both think they should be lead architect. No one ever told them one person needed to be.",
        },
        {
          id: "review-work",
          label: "Start by reviewing their recent work and collaboration artifacts",
          description:
            "Look at the last three code reviews, their Slack threads, and the architectural decision log before talking to anyone.",
          immediateEffects: { operationalQuality: 8, time: -5, energy: -3, trust: 3 },
          traits: { analytical: 0.8, caution: 0.6, longTerm: 0.5 },
          explanation:
            "Paper trails reveal escalation patterns and often show whose behavior deteriorated first — without the politics of a he-said/she-said.",
          consequence:
            "The code review comments are increasingly passive-aggressive. You identify the incident that started it: Marcus overrode Priya's architectural decision three months ago without discussion.",
        },
      ],
    },
    {
      id: "mediate-or-escalate",
      week: 2,
      title: "Mediate or Escalate",
      situation:
        "You've gathered the facts. The conflict is real and structural — both engineers believe they should have final say on architecture. You need to decide how to intervene.",
      context:
        "Managers underestimate how much a clear role decision resolves conflict. Most interpersonal conflicts are actually structural ambiguity dressed up as personal friction.",
      choices: [
        {
          id: "joint-mediation",
          label: "Facilitate a joint conversation with both engineers",
          description:
            "Bring them into a room together with you as facilitator. Establish ground rules. Let them surface the real issue.",
          immediateEffects: { trust: 10, teamEnergy: 5, time: -8, energy: -8 },
          delayedEffects: [
            {
              roundIndex: 2,
              effects: { trust: 5, operationalQuality: 5, teamEnergy: 5 },
              message:
                "The joint conversation cleared the air. Both engineers understand each other's perspective better, even if they don't agree.",
            },
          ],
          traits: { people: 0.8, collaborative: 0.7, caution: 0.5 },
          explanation:
            "Mediated conversations work when the conflict is about communication. When it's about territory, you also need to make a structural decision.",
          consequence:
            "The conversation surfaces the real issue: role ambiguity. Both leave knowing the other's position better. But without a structural decision, the underlying tension remains.",
        },
        {
          id: "clarify-roles",
          label: "Make a clear role decision — one person owns architecture",
          description:
            "Designate Priya as Lead Architect with final say on architectural decisions. Explain to Marcus why and what his domain is.",
          immediateEffects: { trust: 8, operationalQuality: 12, teamEnergy: 8, growth: 8, energy: -5 },
          traits: { analytical: 0.7, longTerm: 0.7, caution: 0.6 },
          explanation:
            "Structural clarity resolves most interpersonal conflict. When people know their domain and respect the boundaries, friction drops.",
          consequence:
            "Priya is quietly relieved. Marcus is disappointed but respects the directness. By end of week the code review tone shifts measurably — cleaner, shorter, less charged.",
        },
        {
          id: "escalate-hr",
          label: "Escalate to HR before making any move",
          description:
            "This is above your pay grade. Document everything and bring HR into the process before acting.",
          immediateEffects: { trust: -3, time: -8, energy: -5, teamEnergy: -5, operationalQuality: -5 },
          traits: { caution: 0.6, risk: 0.3, analytical: 0.4 },
          explanation:
            "HR is valuable when there are policy violations or legal exposure. For team dynamics conflicts, HR involvement slows resolution without improving it.",
          consequence:
            "HR sets up a formal process. It takes 10 days to complete. Meanwhile the team is in limbo and two engineers have asked about internal transfers.",
        },
        {
          id: "performance-plan",
          label: "Put the more disruptive engineer on a performance plan",
          description:
            "Marcus's behavior has been more visible. Issue a formal performance improvement plan to establish consequences.",
          immediateEffects: { trust: -10, teamEnergy: -8, operationalQuality: 5, energy: -3 },
          traits: { assertiveness: 0.7, risk: 0.5, caution: 0.3 },
          explanation:
            "Performance plans during conflict usually feel punitive rather than developmental. They escalate rather than resolve.",
          consequence:
            "Marcus feels blindsided and angry. He tells two colleagues. The team perception shifts from 'conflict' to 'management is targeting Marcus.' You made the problem worse.",
        },
      ],
    },
    {
      id: "structural-decision",
      week: 3,
      title: "Make the Structural Call",
      situation:
        "You've addressed the immediate conflict. Now you need to restructure how the team works to prevent recurrence. Three weeks until launch.",
      context:
        "The launch pressure and the structural problem are connected. A team in conflict ships worse code. Fixing the structure now directly affects the launch outcome.",
      choices: [
        {
          id: "split-domains",
          label: "Split their domains completely — no shared ownership",
          description:
            "Give Marcus the backend systems domain and Priya the platform/infrastructure domain. Clear boundaries, no overlap.",
          immediateEffects: { operationalQuality: 10, teamEnergy: 8, trust: 5, growth: 5, time: -3 },
          traits: { analytical: 0.7, longTerm: 0.7, collaborative: 0.5 },
          explanation:
            "Domain ownership eliminates the territory conflict. Engineers who own clear domains collaborate better across those domains.",
          consequence:
            "The structure works immediately. Marcus owns the backend. Priya owns the platform. Handoffs become clean. The launch velocity visibly improves.",
        },
        {
          id: "team-charter",
          label: "Create a team decision-making charter with the whole team",
          description:
            "Spend a half-day workshop creating shared norms for how architectural decisions get made, documented, and escalated.",
          immediateEffects: { trust: 10, teamEnergy: 10, time: -8, energy: -8, operationalQuality: 8 },
          delayedEffects: [
            {
              roundIndex: 3,
              effects: { operationalQuality: 5, teamEnergy: 5 },
              message:
                "The charter becomes real — three decisions this week got resolved by referencing it without anyone needing to escalate.",
            },
          ],
          traits: { collaborative: 0.8, people: 0.7, longTerm: 0.6 },
          explanation:
            "Team charters work when they're co-created. When the team writes the rules, the team enforces the rules.",
          consequence:
            "The workshop is uncomfortable at first. By the end of three hours, the team has written something they all signed. Morale is noticeably different.",
        },
        {
          id: "rotating-lead",
          label: "Implement a rotating technical lead model",
          description:
            "Each sprint has a designated technical lead who has final say. The role rotates every two weeks.",
          immediateEffects: { trust: 5, teamEnergy: 3, operationalQuality: -5, time: -3 },
          traits: { people: 0.6, collaborative: 0.7, risk: 0.4 },
          explanation:
            "Rotating leads feel equitable but create coordination costs. In a launch crunch, inconsistent decision authority slows everything down.",
          consequence:
            "The model starts fine. Then a critical architectural call lands in week two — and nobody is sure if the current lead should make it or wait for the transition. A day is lost.",
        },
        {
          id: "launch-first",
          label: "Table the structural conversation until after launch",
          description:
            "The launch is in three weeks. Get through it, then restructure. Don't add process overhead in a crunch.",
          immediateEffects: { time: 5, energy: 5, operationalQuality: -8, teamEnergy: -5, growth: -5 },
          traits: { speed: 0.8, growth: 0.7, risk: 0.6 },
          explanation:
            "Deferring structure in a crunch makes the crunch harder. Ambiguity has a performance cost that compounds under pressure.",
          consequence:
            "The team white-knuckles it. Code quality drops. Two bugs that should have been caught in review make it to staging. The conflict is still there — just suppressed.",
        },
      ],
    },
    {
      id: "launch-risk",
      week: 5,
      title: "Handle the Launch Risk",
      situation:
        "One week to launch. A critical bug is discovered that Priya says requires a 2-week fix. Marcus says it can be patched now and fixed properly post-launch. They're at an impasse.",
      context:
        "Technical disputes under deadline pressure are the true test of a team's conflict resolution capacity. The right answer isn't obvious — but the process by which you reach it matters enormously.",
      choices: [
        {
          id: "delay-launch",
          label: "Delay the launch by two weeks",
          description:
            "Trust Priya's technical assessment. Launch one right launch rather than two launches.",
          immediateEffects: { trust: 8, operationalQuality: 12, growth: -8, money: -5, satisfaction: -5 },
          traits: { caution: 0.8, longTerm: 0.6, analytical: 0.5 },
          explanation:
            "Launching buggy software is usually cheaper than delaying — unless the bug affects core reliability. Technical judgment matters here.",
          consequence:
            "The delay is painful. Two customers who were expecting the feature push back. But the product ships cleanly and generates zero post-launch incidents.",
        },
        {
          id: "ship-with-patch",
          label: "Ship on time with a temporary patch",
          description:
            "Go with Marcus's approach: patch it now, document the technical debt, and fix it properly in the sprint after launch.",
          immediateEffects: { growth: 10, time: 5, operationalQuality: -8, trust: 3, satisfaction: 3 },
          delayedEffects: [
            {
              roundIndex: 4,
              effects: { operationalQuality: -8, trust: -5 },
              message:
                "The patched bug resurfaced under production load. A customer-facing outage happens on day 3. The technical debt came due early.",
            },
          ],
          traits: { speed: 0.7, risk: 0.6, growth: 0.5 },
          explanation:
            "Temporary patches under launch pressure often fail under load. The cost of being wrong is usually higher than the cost of delay.",
          consequence:
            "Launch goes out on time. The team feels good for 72 hours. Then a production incident hits and the root cause is exactly the bug Priya warned about.",
        },
        {
          id: "third-opinion",
          label: "Bring in a third engineer to assess the risk",
          description:
            "Invite your most experienced external advisor or contractor to review the bug and give an independent recommendation.",
          immediateEffects: { trust: 5, operationalQuality: 8, time: -3, energy: -3 },
          traits: { analytical: 0.7, collaborative: 0.6, caution: 0.5 },
          explanation:
            "A respected third opinion depersonalizes the disagreement. When an expert says 'delay,' both Marcus and Priya can accept it without losing face.",
          consequence:
            "The third engineer recommends a 5-day delay with a different patch approach. Both Marcus and Priya accept it. Launch happens 5 days late with no incidents.",
        },
        {
          id: "limit-rollout",
          label: "Launch to 10% of users with monitoring",
          description:
            "Ship to a small cohort, watch the metrics closely, and roll back immediately if the bug surfaces.",
          immediateEffects: { operationalQuality: 5, trust: 5, growth: 5, time: -3, awareness: -5 },
          traits: { caution: 0.7, analytical: 0.6, longTerm: 0.5 },
          explanation:
            "Staged rollouts contain blast radius. If the bug is real, you catch it early. If it's a false alarm, you prove it empirically.",
          consequence:
            "The 10% rollout runs for 48 hours with zero incidents. You're both right — the patch holds under light load. You roll to 100% with confidence.",
        },
      ],
    },
    {
      id: "post-conflict-followup",
      week: 6,
      title: "Post-Launch Follow-Up",
      situation:
        "The launch is done. The immediate crisis passed. Now you need to decide how to close the loop with both engineers and set the team up long-term.",
      context:
        "The week after a crisis is when culture gets written. How you behave toward the people who were in conflict determines whether the lesson lands — or the resentment does.",
      choices: [
        {
          id: "acknowledge-both",
          label: "Publicly acknowledge both engineers' contributions",
          description:
            "In the team retro, call out specific things each engineer did well. Make it specific enough that it doesn't read as patronizing.",
          immediateEffects: { trust: 12, teamEnergy: 10, growth: 5, satisfaction: 8 },
          traits: { people: 0.8, ethics: 0.7, collaborative: 0.6 },
          explanation:
            "Public recognition that's specific and earned — rather than generic — resets the interpersonal ledger.",
          consequence:
            "The retro ends differently than you expected. Marcus and Priya both contribute constructively. The team notices the shift. One engineer says it's the best retro they've had.",
        },
        {
          id: "one-on-one-followup",
          label: "Hold individual follow-up 1:1s to check in honestly",
          description:
            "Ask each engineer directly: 'How are you really doing? What would you need to feel better about working here?'",
          immediateEffects: { trust: 10, energy: -5, time: -5, teamEnergy: 8, growth: 5 },
          delayedEffects: [
            {
              roundIndex: 5,
              effects: { trust: 5, teamEnergy: 5 },
              message:
                "Both engineers report feeling more valued and more clear about their roles. One of them thanks you for the conversation three weeks later.",
            },
          ],
          traits: { people: 0.8, caution: 0.5, collaborative: 0.6 },
          explanation:
            "Follow-up conversations signal that you see the team as people, not resources. That distinction is what builds long-term loyalty.",
          consequence:
            "Marcus tells you the structural clarity helped. Priya says she's felt more ownership since the role change. The data you needed was sitting in those conversations.",
        },
        {
          id: "move-on",
          label: "Move forward without making a big deal of it",
          description:
            "The conflict is resolved, the launch shipped. Treat it as done and let the team move on naturally.",
          immediateEffects: { time: 5, energy: 5, trust: -3, teamEnergy: -3 },
          traits: { speed: 0.6, growth: 0.5, caution: 0.2 },
          explanation:
            "Not all conflicts need a formal closing ritual — but complete silence after a team-wide event can feel like dismissal.",
          consequence:
            "The team moves on but the conflict isn't quite resolved underneath. Three weeks later, a minor disagreement between Marcus and Priya escalates faster than it should.",
        },
        {
          id: "process-retro",
          label: "Run a full team retrospective on the conflict itself",
          description:
            "Use a formal retro format to have the team discuss what happened, what they learned, and what they'd do differently.",
          immediateEffects: { trust: 8, operationalQuality: 8, teamEnergy: 8, time: -8, energy: -8 },
          traits: { analytical: 0.7, longTerm: 0.7, collaborative: 0.7 },
          explanation:
            "Process retrospectives on human conflicts are uncomfortable but create durable norms. Teams that debrief their own failures learn faster.",
          consequence:
            "The retro is uncomfortable for 20 minutes. Then it becomes one of the most productive conversations the team has had. They write three new team norms by the end.",
        },
      ],
    },
  ],
  resultRules: [
    {
      id: "culture-builder",
      label: "Culture Builder",
      description:
        "You resolved the conflict in a way that made the team stronger. Trust is higher now than when the crisis started. That's exceptional management.",
      condition: (s) => s.trust >= 70 && s.teamEnergy >= 65,
      priority: 1,
    },
    {
      id: "product-shipped",
      label: "Product Shipped",
      description:
        "You kept the launch on track despite the team turmoil. The product is out and the team is still intact. Good engineering management.",
      condition: (s) => s.growth >= 70 && s.operationalQuality >= 65,
      priority: 2,
    },
    {
      id: "quiet-resolution",
      label: "Quiet Resolution",
      description:
        "You resolved the conflict without drama. The team is functional and the launch succeeded. Sometimes quiet competence is exactly right.",
      condition: (s) => s.trust >= 60 && s.energy >= 65,
      priority: 3,
    },
    {
      id: "managed-through",
      label: "Managed Through",
      description:
        "You got through it. The conflict didn't kill the launch or the team. Next time you'll move faster on the structural clarity.",
      condition: (s) => s.trust >= 45 && s.operationalQuality >= 50,
      priority: 4,
    },
    {
      id: "lost-key-person",
      label: "Lost a Key Person",
      description:
        "The conflict cost you one of your engineers. That talent loss will ripple through the next two quarters. The relationship damage came from how you handled it, not the conflict itself.",
      condition: (s) => s.trust < 40,
      priority: 5,
    },
    {
      id: "launch-failure",
      label: "Launch Failure",
      description:
        "The team conflict directly degraded the product. You can't ship great software with a team in open conflict. The sequence matters: fix the team, then ship the product.",
      condition: (s) => s.operationalQuality < 40 || s.growth < 35,
      priority: 6,
    },
    {
      id: "default",
      label: "Managed Through",
      description:
        "You navigated a genuinely hard leadership situation. The conflict didn't win.",
      condition: () => true,
      priority: 7,
    },
  ],
  scoring: {
    dimensions: [
      { key: "trust", weight: 0.35 },
      { key: "energy", weight: 0.30 },
      { key: "growth", weight: 0.20 },
      { key: "time", weight: 0.15 },
    ],
  },
  visibleMetrics: [
    { label: "Team Trust", stateKey: "trust", format: "score" },
    { label: "Team Energy", stateKey: "teamEnergy", format: "score" },
    { label: "Delivery Quality", stateKey: "operationalQuality", format: "score" },
    { label: "Growth", stateKey: "growth", format: "score" },
  ],
  resultCopy: {
    skillExplanations: {
      "Stakeholder Trust": "You kept both engineers engaged and respected throughout a difficult interpersonal conflict. That's the rarest leadership skill — people leave managers, not companies.",
    },
    blindSpotExplanations: {
      "Energy Management": "You let the conflict drain more energy than it needed to. Next time, address interpersonal friction earlier — small conflicts are cheaper to resolve than large ones.",
    },
    replayFocus: "Try clarifying roles structurally in round two instead of mediating — it often resolves the conflict faster.",
    suggestedNext: "manage-up",
  },
};