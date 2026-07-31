import type { Simulation } from "@/lib/engine/types";

export const manageUpSimulation: Simulation = {
  id: "manage-up",
  title: "Managing a Difficult Boss",
  category: "Career",
  description:
    "Your new VP takes credit for your work, micromanages everything, and has a reputation for burning out direct reports. You need this job. What do you do?",
  longDescription:
    "Workplace dynamics are rarely clean. Navigate the political, emotional, and professional complexity of managing a difficult authority relationship — without blowing up your career. This simulation tests your emotional intelligence as much as your strategic thinking.",
  duration: "20 min",
  difficulty: "Medium",
  decisions: 5,
  initialState: {
    money: 70,
    time: 55,
    energy: 55,
    trust: 40,
    growth: 40,
    cash: 0,
    revenue: 0,
    costs: 0,
    customers: 0,
    satisfaction: 50,
    awareness: 35,
    teamEnergy: 50,
    operationalQuality: 65,
    weeksRemaining: 6,
  },
  rounds: [
    {
      id: "document-contributions",
      week: 1,
      title: "Document Your Contributions",
      situation:
        "Dana, your new VP, presented your market analysis to leadership last week with no credit to you. Three colleagues saw it happen. You need to decide how to handle your contribution visibility going forward.",
      context:
        "Documentation is the foundation of managing up. You can't advocate for yourself with evidence you don't have. The question is how and where you document — not whether.",
      choices: [
        {
          id: "written-updates",
          label: "Start sending weekly written updates directly to Dana and CC your skip-level",
          description:
            "Begin a weekly email summary of your work, accomplishments, and upcoming priorities — sent to Dana with your skip-level manager on copy.",
          immediateEffects: { trust: -3, growth: 8, awareness: 10, energy: -3, money: 5 },
          delayedEffects: [
            {
              roundIndex: 2,
              effects: { awareness: 8, growth: 5 },
              message:
                "Your skip-level manager has now received 3 weeks of your work summaries. They know what you're building independently of Dana's narrative.",
            },
          ],
          traits: { analytical: 0.7, caution: 0.6, longTerm: 0.5 },
          explanation:
            "Skip-level visibility created by systematic documentation makes it very difficult for a manager to take credit without contradiction.",
          consequence:
            "Dana acknowledges your first update with a single-word reply. But your skip-level responds with substantive feedback. You've opened a channel that bypasses the bottleneck.",
        },
        {
          id: "paper-trail-everything",
          label: "Document everything in writing — confirm every conversation by email",
          description:
            "After every verbal conversation with Dana, send an email summary: 'Following up on our conversation — I'll be handling X, Y, and Z.'",
          immediateEffects: { trust: -5, operationalQuality: 10, growth: 5, energy: -5, awareness: 8 },
          traits: { analytical: 0.8, caution: 0.7, longTerm: 0.5 },
          explanation:
            "Email confirmation of verbal conversations creates a timestamp record. It's slightly defensive but provides hard evidence when attribution disputes arise.",
          consequence:
            "Dana notices. She comments that your follow-up emails are 'unnecessary.' You reply: 'Just want to make sure we're aligned.' The subtext is understood by both of you.",
        },
        {
          id: "internal-portfolio",
          label: "Build an internal portfolio of your work shared with cross-functional partners",
          description:
            "Create a shared document with your key projects and outcomes. Share it with the stakeholders you work with directly — engineering, marketing, product.",
          immediateEffects: { trust: 5, growth: 8, awareness: 12, energy: -5, time: -5 },
          traits: { analytical: 0.7, growth: 0.6, longTerm: 0.6 },
          explanation:
            "Cross-functional visibility creates a decentralized reputation that's much harder to suppress than a direct report relationship.",
          consequence:
            "The engineering lead sends you an unprompted note: 'This is really useful — I didn't realize you'd built all of this.' Your work now has witnesses beyond your direct chain.",
        },
        {
          id: "confront-directly",
          label: "Address it directly with Dana: 'I'd like credit for my work in presentations'",
          description:
            "Have a candid conversation with Dana about the attribution issue. Be direct and professional.",
          immediateEffects: { trust: -10, growth: 5, energy: -8, money: -3, satisfaction: -5 },
          traits: { assertiveness: 0.9, risk: 0.7, speed: 0.6 },
          explanation:
            "Direct confrontation with a manager who already has a pattern of this behavior often results in retaliation rather than change.",
          consequence:
            "Dana is cold after the conversation. She starts CC'ing her manager on everything you send her and begins more intensive oversight of your calendar. The dynamic got harder, not easier.",
        },
      ],
    },
    {
      id: "confrontation-strategy",
      week: 2,
      title: "Choose a Confrontation Strategy",
      situation:
        "Dana has started scheduling 30-minute check-ins every day and is now reviewing your work before you send anything externally. Your output has slowed. Your peers have noticed you seem stressed.",
      context:
        "Micromanagement has two causes: insecurity and distrust. Understanding which one is driving Dana changes how you respond. Insecurity responds to reassurance. Distrust responds to demonstrated reliability.",
      choices: [
        {
          id: "give-more-visibility",
          label: "Proactively give Dana more visibility — brief her before you act",
          description:
            "Anticipate her oversight needs. Send brief pre-action notes: 'Planning to send this report to the client Friday — let me know if you want to review first.'",
          immediateEffects: { trust: 10, energy: -8, time: -8, growth: 3, satisfaction: 3 },
          delayedEffects: [
            {
              roundIndex: 2,
              effects: { trust: 8, energy: 5, time: 5 },
              message:
                "Dana has started reducing the daily check-in frequency. Pre-emptive updates seem to reduce her need for reactive oversight.",
            },
          ],
          traits: { people: 0.6, caution: 0.5, longTerm: 0.5 },
          explanation:
            "Proactive transparency often reduces the intensity of micromanagement. Insecure managers need information — give it to them on your schedule rather than theirs.",
          consequence:
            "The daily check-ins drop to three per week. Dana's emails become less reactive. You've found the right input frequency to calm the oversight instinct.",
        },
        {
          id: "raise-with-hr",
          label: "Speak informally with HR about the dynamic",
          description:
            "Have an off-the-record conversation with HR about what you're experiencing — not as a formal complaint, but to understand your options.",
          immediateEffects: { trust: -3, growth: 5, energy: 5, money: 3, awareness: 5 },
          traits: { caution: 0.5, analytical: 0.5, risk: 0.4 },
          explanation:
            "Early informal HR conversations create a record without triggering a formal process. They also tell you if others have flagged the same behavior.",
          consequence:
            "HR is carefully neutral. But they mention they've 'heard similar themes.' You've created a record and learned the situation isn't isolated.",
        },
        {
          id: "request-scope-clarity",
          label: "Request a formal meeting to clarify your scope and decision rights",
          description:
            "Ask Dana for a structured conversation: 'I want to make sure we're aligned on what I'm empowered to decide independently vs. bring to you first.'",
          immediateEffects: { trust: 5, operationalQuality: 8, growth: 5, energy: -5, time: -5 },
          traits: { analytical: 0.7, assertiveness: 0.6, longTerm: 0.5 },
          explanation:
            "Scope clarity meetings depersonalize micromanagement by converting it into a structural question. It's harder to reject and easier to reference afterward.",
          consequence:
            "Dana grudgingly agrees to define a list of decisions you can make independently. The list is shorter than you want — but it's something you can now reference.",
        },
        {
          id: "work-around-dana",
          label: "Work around Dana — build relationships with her peers and leaders",
          description:
            "Invest in relationships with other VPs and senior leaders. Let your work speak for itself across the organization.",
          immediateEffects: { growth: 10, awareness: 10, trust: -8, energy: -5, time: -8 },
          traits: { growth: 0.6, assertiveness: 0.5, risk: 0.4 },
          explanation:
            "Lateral relationship building is the most durable protection against a difficult manager — but it requires discretion to avoid being seen as political.",
          consequence:
            "You build a real relationship with two other VPs. At a company all-hands, one of them calls out your project publicly. Dana is visibly caught off guard.",
        },
      ],
    },
    {
      id: "build-alliances",
      week: 3,
      title: "Build Lateral Alliances",
      situation:
        "You've been quietly building relationships across the organization. Two other VPs value your work. Your skip-level manager, Sarah, has started including you in skip-level check-ins. How do you use this?",
      context:
        "Lateral alliances are career insurance. They create visibility for your work and reduce your dependence on any single manager's perception. But how you use them determines whether they help or backfire.",
      choices: [
        {
          id: "leverage-sarah",
          label: "Have a candid skip-level conversation with Sarah",
          description:
            "Use your skip-level access to talk honestly about the working dynamic and your career development. Not as a complaint — as a career conversation.",
          immediateEffects: { trust: 8, growth: 10, awareness: 8, energy: -5, money: 5 },
          delayedEffects: [
            {
              roundIndex: 3,
              effects: { trust: 5, growth: 5, money: 5 },
              message:
                "Sarah mentioned in a leadership meeting that you'd be a good candidate for a cross-functional project. Dana heard. The dynamic shifted.",
            },
          ],
          traits: { collaborative: 0.7, people: 0.6, assertiveness: 0.5 },
          explanation:
            "Skip-level relationships are the most powerful force in managing a difficult immediate manager. Leaders above your manager shape how your manager behaves.",
          consequence:
            "Sarah tells you: 'I'm aware of some of the challenges in your current dynamic. I'm watching.' That sentence changes how you show up to work the next day.",
        },
        {
          id: "cross-functional-project",
          label: "Volunteer for a high-visibility cross-functional project",
          description:
            "Sign up for a project that takes you out of Dana's direct sightline and lets you work with other parts of the organization.",
          immediateEffects: { growth: 12, awareness: 10, trust: 3, energy: -8, time: -10 },
          traits: { growth: 0.7, collaborative: 0.7, longTerm: 0.6 },
          explanation:
            "Cross-functional projects create organizational exposure that's impossible to suppress and very difficult for one manager to take credit for.",
          consequence:
            "You spend 30% of your time on the project. Other leaders see you operate. Your reputation expands beyond Dana's sphere.",
        },
        {
          id: "stay-quiet-perform",
          label: "Keep your head down — let your performance do the talking",
          description:
            "Don't play politics. Execute exceptionally and let results speak for themselves.",
          immediateEffects: { operationalQuality: 10, trust: 5, energy: -3, growth: -3, awareness: -5 },
          traits: { caution: 0.8, longTerm: 0.5, risk: 0.2 },
          explanation:
            "Performance without visibility is a career trap. Results that aren't seen don't get rewarded, regardless of their quality.",
          consequence:
            "You do excellent work. Dana's performance review of you is 'meets expectations.' The results you produced are attributed to her team collectively. The system failed you.",
        },
        {
          id: "mentor-network",
          label: "Build a formal external mentor relationship",
          description:
            "Find a senior person outside your company to give you perspective on the situation and coach you through it.",
          immediateEffects: { growth: 8, energy: 5, trust: 3, money: 3, satisfaction: 8 },
          traits: { collaborative: 0.7, longTerm: 0.6, people: 0.6 },
          explanation:
            "External mentors provide perspective that internal politics obscure. They've seen this situation and can often spot exits or options you can't see from inside it.",
          consequence:
            "Your mentor has managed up herself. She gives you a specific script for your next skip-level conversation. You feel less alone in the situation.",
        },
      ],
    },
    {
      id: "credit-stealing-incident",
      week: 4,
      title: "The Credit-Stealing Incident",
      situation:
        "In a leadership meeting, Dana presents your quarterly analysis and is given credit by the CEO. Two leadership team members look at you during the applause. The CEO doesn't know it's your work.",
      context:
        "The in-the-moment response to a public attribution failure determines whether the situation gets resolved or escalates. Speed and tone matter as much as strategy.",
      choices: [
        {
          id: "speak-up-meeting",
          label: "Speak up in the meeting: 'Happy to walk through how we built this analysis'",
          description:
            "In the moment, claim a piece of the work without directly contradicting Dana. 'We' language. Step into the light.",
          immediateEffects: { awareness: 12, growth: 8, trust: -8, energy: -5, money: 5 },
          traits: { assertiveness: 0.8, ethics: 0.6, risk: 0.6 },
          explanation:
            "In-the-moment attribution claims are the most effective but also most politically risky. The CEO notices who's speaking — and so does Dana.",
          consequence:
            "You step in. The CEO turns to you: 'Oh, great — walk me through the methodology.' Dana's expression is something you'll remember. But the CEO now knows your name.",
        },
        {
          id: "follow-up-email",
          label: "Send a follow-up email to the CEO with additional analysis",
          description:
            "Don't say anything in the meeting. Afterward, send the CEO a follow-up with deeper analysis — your voice, your framing.",
          immediateEffects: { awareness: 8, growth: 8, trust: 3, energy: -3, money: 5 },
          traits: { analytical: 0.7, caution: 0.5, ethics: 0.5 },
          explanation:
            "Post-meeting emails to senior leaders are lower-risk than in-meeting interventions and can establish a direct communication channel.",
          consequence:
            "The CEO responds and notes they didn't realize the depth of analysis behind the presentation. You're now in their inbox under your own name.",
        },
        {
          id: "tell-sarah",
          label: "Report the incident to Sarah the same day",
          description:
            "Go directly to your skip-level with a factual account: this happened, this is the pattern, this is what I need.",
          immediateEffects: { trust: 5, growth: 5, energy: -5, money: 5, awareness: 5 },
          delayedEffects: [
            {
              roundIndex: 4,
              effects: { trust: 8, growth: 5 },
              message:
                "Sarah had a conversation with Dana. You don't know exactly what was said — but Dana's behavior in the following week was noticeably different.",
            },
          ],
          traits: { collaborative: 0.6, people: 0.5, risk: 0.4 },
          explanation:
            "Reporting with evidence to a trusted skip-level triggers organizational accountability without putting you directly in conflict.",
          consequence:
            "Sarah listens carefully. 'This is the third time I've heard something like this,' she says. Your report now has company. Something will happen — you can feel it.",
        },
        {
          id: "do-nothing",
          label: "Say nothing — pick your battles",
          description:
            "This isn't the fight to have publicly. Keep building your lateral relationships and let this one go.",
          immediateEffects: { trust: 5, energy: 3, time: 3, growth: -5, awareness: -5 },
          traits: { caution: 0.6, risk: 0.2, speed: 0.1 },
          explanation:
            "Picking your battles is wisdom — but a pattern of inaction in attribution incidents creates a precedent that's hard to reverse.",
          consequence:
            "You say nothing. Three colleagues send you private Slack messages expressing sympathy. The moment passes but the pattern continues.",
        },
      ],
    },
    {
      id: "escalate-or-stay",
      week: 6,
      title: "Escalate or Stay the Course",
      situation:
        "Six weeks in. You've built visibility, documented everything, and Sarah is aware. Dana's behavior has improved slightly but the pattern persists. You have three options: escalate formally, transfer internally, or start looking externally.",
      context:
        "Not every difficult manager situation resolves. Sometimes the right answer is to accept a partial improvement and stay. Sometimes it's to leave strategically. The question is what you're optimizing for.",
      choices: [
        {
          id: "formal-hr-complaint",
          label: "File a formal HR complaint with your documented evidence",
          description:
            "Use the documentation you've built. File a formal complaint with HR and let the process determine the outcome.",
          immediateEffects: { trust: -10, growth: 8, energy: -8, money: 5, awareness: 5 },
          traits: { assertiveness: 0.7, ethics: 0.7, risk: 0.5 },
          explanation:
            "Formal complaints protect you legally and can trigger organizational change — but they change your relationship with the organization permanently.",
          consequence:
            "HR takes the complaint seriously. An investigation is launched. Dana's behavior becomes very formal and distant. The situation is being resolved — but the cost is relationship normalcy.",
        },
        {
          id: "internal-transfer",
          label: "Request an internal transfer to Sarah's direct team",
          description:
            "Ask Sarah directly for a transfer. Frame it as a growth opportunity, not a conflict resolution.",
          immediateEffects: { trust: 5, growth: 10, energy: 8, money: 5, satisfaction: 8 },
          delayedEffects: [
            {
              roundIndex: 5,
              effects: { growth: 8, energy: 5, money: 5 },
              message:
                "The transfer went through. Working directly for Sarah is different in every way — more challenging and more rewarding.",
            },
          ],
          traits: { growth: 0.6, assertiveness: 0.5, caution: 0.4 },
          explanation:
            "Internal transfers are the most common resolution to difficult manager situations. They preserve your employment and often accelerate your career.",
          consequence:
            "Sarah accepts the conversation with characteristic directness. 'I was wondering when you'd ask.' The transfer is approved within three weeks.",
        },
        {
          id: "accept-and-stay",
          label: "Accept the partial improvement and stay — the job is otherwise good",
          description:
            "Dana has improved somewhat. The company is great, your lateral relationships are strong, and you've built meaningful visibility. Stay and manage it.",
          immediateEffects: { trust: 8, energy: 5, satisfaction: 5, growth: 3, money: 5 },
          traits: { caution: 0.7, people: 0.4, longTerm: 0.3 },
          explanation:
            "Not every difficult situation requires exit. Sometimes the right move is accepting imperfection in one relationship in exchange for strong performance in all others.",
          consequence:
            "You decide to stay. Dana isn't easy, but she's no longer impossible. Your reputation in the organization is strong. You play the long game.",
        },
        {
          id: "start-job-search",
          label: "Start an external job search",
          description:
            "The pattern is clear. Begin looking externally while maintaining performance internally. Leave on your terms when the right opportunity appears.",
          immediateEffects: { growth: 8, energy: 5, money: 3, trust: 3, satisfaction: 5 },
          traits: { assertiveness: 0.7, growth: 0.7, risk: 0.5 },
          explanation:
            "Strategic external search preserves options without burning bridges. The best time to look is when you're not desperate — and you're not desperate yet.",
          consequence:
            "You update your resume and reach out to two recruiters. Within a week you have two conversations. The optionality changes how you feel about walking into the office.",
        },
      ],
    },
  ],
  resultRules: [
    {
      id: "political-operator",
      label: "Political Operator",
      description:
        "You navigated a genuinely difficult political situation with strategy and discipline. Your visibility is up, your reputation is stronger, and you built alliances that will outlast Dana.",
      condition: (s) => s.trust >= 70 && s.growth >= 65,
      priority: 1,
    },
    {
      id: "diplomatic-win",
      label: "Diplomatic Win",
      description:
        "You handled this with more grace than it deserved. Your energy is intact, the relationships are preserved, and you made the situation better than it was.",
      condition: (s) => s.trust >= 65 && s.energy >= 65,
      priority: 2,
    },
    {
      id: "quietly-effective",
      label: "Quietly Effective",
      description:
        "You did the work, documented the evidence, and let results create visibility. The game was played without showing your hand.",
      condition: (s) => s.money >= 70 && s.energy >= 60,
      priority: 3,
    },
    {
      id: "navigated-through",
      label: "Navigated Through",
      description:
        "You survived a hard six weeks without losing yourself in the process. The situation wasn't resolved — but it was managed. That's often all you can do.",
      condition: (s) => s.energy >= 45 && s.growth >= 40,
      priority: 4,
    },
    {
      id: "career-stall",
      label: "Career Stall",
      description:
        "The situation absorbed more of your energy and visibility than it should have. You stayed in the defensive position when lateral moves were available.",
      condition: (s) => s.growth < 30 && s.trust < 45,
      priority: 5,
    },
    {
      id: "burned-out",
      label: "Burned Out",
      description:
        "The situation cost you more than the job was worth. Your energy collapsed before you found a way out. Protect yourself earlier — documentation is protection, not just ammunition.",
      condition: (s) => s.energy < 35,
      priority: 6,
    },
    {
      id: "default",
      label: "Navigated Through",
      description:
        "You kept going. Managing difficult authority relationships is one of the hardest professional skills. You're better at it now.",
      condition: () => true,
      priority: 7,
    },
  ],
  scoring: {
    dimensions: [
      { key: "trust", weight: 0.30 },
      { key: "energy", weight: 0.35 },
      { key: "growth", weight: 0.25 },
      { key: "time", weight: 0.10 },
    ],
  },
  visibleMetrics: [
    { label: "Career Health", stateKey: "growth", format: "score" },
    { label: "Personal Energy", stateKey: "energy", format: "score" },
    { label: "Political Trust", stateKey: "trust", format: "score" },
    { label: "Time Control", stateKey: "time", format: "score" },
  ],
};