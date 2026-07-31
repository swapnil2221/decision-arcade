import type { Simulation } from "@/lib/engine/types";

export const freelanceFeastSimulation: Simulation = {
  id: "freelance-feast",
  title: "Freelance or Full-Time?",
  category: "Career",
  description:
    "Your freelance business is at $8k/month. A startup just offered you a Director role at $160k + equity. Both paths are real. Neither is obviously right.",
  longDescription:
    "The freelance vs. employment decision is never just about money. It's about autonomy, risk tolerance, lifestyle design, and what you're actually optimizing for. Navigate the financial modeling, relationship dynamics, and personal values questions that determine which path is right for you.",
  duration: "20 min",
  difficulty: "Easy",
  decisions: 5,
  initialState: {
    money: 65,
    time: 70,
    energy: 72,
    trust: 60,
    growth: 30,
    cash: 25000,
    revenue: 8000,
    costs: 2000,
    customers: 6,
    satisfaction: 68,
    awareness: 30,
    teamEnergy: 72,
    operationalQuality: 68,
    weeksRemaining: 6,
  },
  rounds: [
    {
      id: "model-financials",
      week: 1,
      title: "Model the Financials Honestly",
      situation:
        "The offer is $160k base. Your freelance is $8k/month gross — $72k annually before expenses. But comparing $160k to $72k misses a lot. What's the real financial picture?",
      context:
        "The freelance-vs-employment financial comparison almost always favors employment in year one, even at similar income levels, once you account for benefits, retirement matching, and employer tax. The freelance math improves with scale — but not always.",
      choices: [
        {
          id: "full-financial-model",
          label: "Build a complete financial model including taxes, benefits, and growth",
          description:
            "Spend the week building a real comparison: self-employment tax, health insurance, retirement, expected income growth on both paths over 3 years.",
          immediateEffects: { money: 8, growth: 5, trust: 5, time: -8, energy: -5 },
          delayedEffects: [
            {
              roundIndex: 1,
              effects: { money: 5, growth: 5 },
              message:
                "The model shows a real picture: Year 1 employment wins by $28k after taxes and benefits. Year 3 is much closer. The decision window matters.",
            },
          ],
          traits: { analytical: 0.9, caution: 0.7, longTerm: 0.6 },
          explanation:
            "Self-employment tax alone is 15.3% on the first $168k of income — the equivalent of losing a $12k salary before you've paid income tax. Benefits add another $10–20k in real value.",
          consequence:
            "The model is humbling. After self-employment taxes, health insurance, and retirement, your $96k freelance gross is closer to $68k equivalent. The $160k offer has a real advantage in year one.",
        },
        {
          id: "talk-to-accountant",
          label: "Talk to your accountant before doing any math yourself",
          description:
            "Get professional numbers. Your accountant knows your tax situation, deductions, and can model the real after-tax comparison.",
          immediateEffects: { money: 5, trust: 8, time: -3, energy: -3, growth: 3, operationalQuality: 5 },
          traits: { analytical: 0.8, collaborative: 0.6, caution: 0.6 },
          explanation:
            "Tax professionals catch deductions and structure options that change the freelance math significantly — including retirement vehicles that reduce self-employment tax exposure.",
          consequence:
            "Your accountant surfaces a SEP-IRA you haven't been using. With it, the freelance path's after-tax income improves by $8k annually. The decision just got closer.",
        },
        {
          id: "gut-check-money",
          label: "The $160k is clearly more — take the financial win without overthinking it",
          description:
            "The offer pays more than you're making. The financial case is obvious. Focus on the other factors.",
          immediateEffects: { time: 5, energy: 5, money: 3, growth: -5, trust: -3 },
          traits: { speed: 0.6, risk: 0.4, caution: 0.3 },
          explanation:
            "Gross income comparison is almost never the right metric for this decision. The gap between $160k W-2 and $72k self-employment is much smaller than it appears.",
          consequence:
            "You skip the model and feel certain about the money argument. Three months into the job you realize your freelance income would have been comparable after you optimized your tax structure.",
        },
        {
          id: "freelance-growth-model",
          label: "Model your freelance growth: what if you added 2 more clients this year?",
          description:
            "Don't just compare the current freelance rate — model where it's going. Two more clients at current rates would be $128k gross.",
          immediateEffects: { money: 8, growth: 10, trust: 3, time: -5, energy: -5 },
          traits: { analytical: 0.8, growth: 0.7, longTerm: 0.6 },
          explanation:
            "Freelance income has a ceiling and a floor that employment doesn't. Modeling the growth trajectory exposes whether the ceiling is above or below the job offer.",
          consequence:
            "Two additional clients would put you at $128k gross before expenses. After taxes and costs — closer to $90k equivalent. The employment offer still wins on year one, but year three looks different.",
        },
      ],
    },
    {
      id: "gut-check-conversation",
      week: 2,
      title: "The Gut Check",
      situation:
        "You've run the numbers. Now you need to test your gut. The financial comparison is close enough that the non-financial factors will likely determine the right answer. What matters most to you?",
      context:
        "Most career decisions are decided by values, not spreadsheets. The people who make the wrong choice usually knew what they wanted and convinced themselves the numbers justified the opposite.",
      choices: [
        {
          id: "write-ideal-day",
          label: "Write a 'one year from now' vision for each path",
          description:
            "Spend an hour writing two narratives: what a typical day looks like in one year if you take the job, and what it looks like if you stay freelance.",
          immediateEffects: { growth: 8, trust: 8, time: -5, energy: -5, satisfaction: 8 },
          delayedEffects: [
            {
              roundIndex: 2,
              effects: { trust: 5, satisfaction: 5 },
              message:
                "You noticed something in your writing: the freelance narrative mentioned three things you love. The job narrative mentioned one thing you're excited about and two things you're tolerating.",
            },
          ],
          traits: { analytical: 0.6, caution: 0.5, longTerm: 0.5 },
          explanation:
            "Narrative futures reveal what you actually value rather than what you think you should value. The version of a story that writes itself more easily is usually the right answer.",
          consequence:
            "The writing took 40 minutes. Reading it back, you notice you kept reaching for your thesaurus in the freelance section — because you actually have things to say about it.",
        },
        {
          id: "talk-to-partner-mentor",
          label: "Have a candid conversation with your partner and a mentor",
          description:
            "Talk to the two people who know you best and ask them: 'Which version of me is better? Freelance or employed?'",
          immediateEffects: { trust: 10, growth: 5, energy: -5, time: -5, satisfaction: 8 },
          traits: { people: 0.8, collaborative: 0.7, caution: 0.5 },
          explanation:
            "People who know you well see the version of you they want to protect. Their preference often reveals your own values more accurately than any exercise.",
          consequence:
            "Your partner says: 'You're better when you have control of your schedule.' Your mentor says: 'I've never seen you more excited than when you closed that big freelance client.' Both answers are the same answer.",
        },
        {
          id: "trial-period-ask",
          label: "Ask the startup for a 3-month contract before committing full-time",
          description:
            "Propose a consulting arrangement that lets you trial the work and the culture before signing a full employment contract.",
          immediateEffects: { growth: 5, trust: 5, money: 5, time: -3, energy: -3 },
          traits: { analytical: 0.7, caution: 0.6, longTerm: 0.5 },
          explanation:
            "A trial arrangement reduces information asymmetry. You learn whether the role actually fits before you shut down the freelance pipeline.",
          consequence:
            "The startup agrees to 3 months as a contractor. You can maintain your freelance clients on the side. By month three, you'll know what the real choice is.",
        },
        {
          id: "decide-on-autonomy",
          label: "The real question: do you want to own the upside or protect against the downside?",
          description:
            "Frame the decision purely on risk tolerance: freelance is higher upside, higher variance. Employment is capped but stable.",
          immediateEffects: { trust: 8, growth: 5, money: 3, energy: 3, satisfaction: 5 },
          traits: { assertiveness: 0.6, growth: 0.5, speed: 0.5 },
          explanation:
            "Risk tolerance is a personality trait, not a financial calculation. Knowing which profile you fit accurately predicts satisfaction on either path.",
          consequence:
            "You realize you've been optimizing for financial upside in a scenario where your stress tolerance is actually closer to the employee profile. That's useful self-knowledge.",
        },
      ],
    },
    {
      id: "negotiate-offer",
      week: 3,
      title: "Negotiate the Offer",
      situation:
        "You've decided you want to explore the employment path seriously. Before you decide, you need to know what the offer actually is at its best. What do you negotiate?",
      context:
        "The initial offer for a Director-level hire at a Series B startup is almost never the final offer. The company has budget room and expects negotiation. Not negotiating is the same as leaving money on the table.",
      choices: [
        {
          id: "negotiate-equity",
          label: "Push hard on equity — ask for 0.75% instead of the current offer",
          description:
            "The base is fair for the market. The equity is where the real upside is. Push for a larger grant and better vesting terms.",
          immediateEffects: { money: 10, growth: 10, trust: -3, energy: -3, time: -3 },
          traits: { assertiveness: 0.7, longTerm: 0.7, analytical: 0.6 },
          explanation:
            "For a Series B startup with meaningful traction, equity at a reasonable strike price is potentially the most valuable part of the offer. Negotiating it aggressively is rational.",
          consequence:
            "They come back with 0.55% — half-way between their initial offer and yours. With a 4-year vest and a $50M target valuation at exit, that's real money.",
        },
        {
          id: "negotiate-flexibility",
          label: "Prioritize flexibility — 4 days a week and unlimited PTO",
          description:
            "The base salary is fine. What you want is working conditions that let you maintain some of the freelance lifestyle that you love.",
          immediateEffects: { time: 8, energy: 8, trust: 5, money: 3, satisfaction: 8 },
          traits: { assertiveness: 0.6, people: 0.5, longTerm: 0.5 },
          explanation:
            "Work flexibility has measurable dollar value. 4-day weeks at Director salary can be worth $30–40k annually compared to forced full-time at the same pay.",
          consequence:
            "They agree to 4-day weeks after a month of onboarding. That concession means you could maintain one small freelance client on the side — preserving some autonomy.",
        },
        {
          id: "negotiate-signing-bonus",
          label: "Ask for a $25k signing bonus to compensate for freelance pipeline shutdown",
          description:
            "You'll need to wind down your freelance pipeline. The transition cost is real. The signing bonus covers it.",
          immediateEffects: { money: 12, cash: 15000, trust: 3, energy: -3, growth: 3 },
          traits: { assertiveness: 0.7, analytical: 0.5, growth: 0.5 },
          explanation:
            "Signing bonuses for senior hires are expected and budgeted. Framing the ask as 'transition cost' gives the company a legitimate reason to approve it.",
          consequence:
            "They agree to $18k. That's enough to cover three months of freelance income while your clients wind down. The transition risk just dropped significantly.",
        },
        {
          id: "accept-as-offered",
          label: "Accept the offer as written — the opportunity itself is the value",
          description:
            "The offer is fair. The team, the equity, and the market are what matter. Don't over-negotiate a good deal.",
          immediateEffects: { trust: 8, satisfaction: 5, energy: 5, money: 3, growth: 5 },
          traits: { caution: 0.5, speed: 0.5, people: 0.4 },
          explanation:
            "At Director level, accepting without negotiating at a startup can sometimes signal seniority and readiness to partner rather than employee mentality.",
          consequence:
            "The CEO sends a warm response within the hour. 'Can't wait to have you on board.' The positive energy of the close is real.",
        },
      ],
    },
    {
      id: "client-transition",
      week: 4,
      title: "Handle Client Transition",
      situation:
        "You've decided to take the job. Now you need to wind down your 6 freelance clients. How you handle this determines whether you leave bridges intact for the future.",
      context:
        "Your freelance client relationships are an asset — potentially a network you'll return to in 2–3 years, a referral source, or future customers of whatever you build next. How you close them matters.",
      choices: [
        {
          id: "extend-notice",
          label: "Give 60-day notice to all clients with a warm handoff",
          description:
            "Tell each client early, help find replacements, and complete all work in progress before your last day.",
          immediateEffects: { trust: 12, time: -8, energy: -8, money: -3, satisfaction: 8 },
          delayedEffects: [
            {
              roundIndex: 4,
              effects: { trust: 8, growth: 5 },
              message:
                "Three clients sent referral notes to your new company. One offered to be a reference. The way you left was remembered.",
            },
          ],
          traits: { ethics: 0.8, people: 0.7, caution: 0.5 },
          explanation:
            "Client exits that are handled generously almost always return value — whether as future business, referrals, or personal reputation.",
          consequence:
            "Five of six clients thank you for the notice and ask for recommendations for your replacement. Your last day as a freelancer is warm.",
        },
        {
          id: "end-mid-project",
          label: "Wrap up two months early — exit as soon as the job starts",
          description:
            "Some clients will be mid-project. End the relationships as quickly as possible and start the new role clean.",
          immediateEffects: { time: 5, energy: 5, trust: -10, money: 3, satisfaction: -5 },
          traits: { assertiveness: 0.6, speed: 0.6, risk: 0.5 },
          explanation:
            "Abrupt client exits destroy relationship capital that took years to build. The short-term clean break is rarely worth the long-term cost.",
          consequence:
            "Two clients are upset. One leaves a Glassdoor-style review on a contractor platform. The bridge you burned was visible.",
        },
        {
          id: "refer-other-freelancers",
          label: "Refer clients to two peers in your network and broker the handoff",
          description:
            "Don't just leave — actively connect your clients to freelancers who can serve them well.",
          immediateEffects: { trust: 10, teamEnergy: 8, satisfaction: 10, energy: -5, time: -5, growth: 5 },
          traits: { people: 0.8, ethics: 0.7, collaborative: 0.7 },
          explanation:
            "Brokered handoffs create goodwill with three parties: the client, the new freelancer, and you. It's the highest-return exit strategy available.",
          consequence:
            "Three clients explicitly thank you for the introductions. Two of the new freelancers reach out to thank you for the business. You built network capital on your way out.",
        },
        {
          id: "keep-one-client",
          label: "Keep your best client as a side project — negotiate the employment contract to allow it",
          description:
            "You negotiated 4-day weeks. Use the fifth day to keep your highest-value client at a reduced scope.",
          immediateEffects: { money: 8, revenue: 2000, trust: 3, energy: -8, time: -8 },
          traits: { caution: 0.6, analytical: 0.5, longTerm: 0.4 },
          explanation:
            "Maintaining one freelance relationship preserves optionality and income — but only works if your employment contract permits it and your energy can support it.",
          consequence:
            "Your best client stays at $2k/month for light advisory work. The extra income is real. The extra commitment is manageable — barely.",
        },
      ],
    },
    {
      id: "make-commit",
      week: 6,
      title: "Make the Decision and Commit",
      situation:
        "Everything is in motion. The offer is signed (or you've decided to stay freelance). Now you need to commit — not just logistically, but mentally. What's the final move?",
      context:
        "The quality of a career decision isn't just the choice itself — it's the commitment to the choice. Half-committed careers underperform by default.",
      choices: [
        {
          id: "take-job-fully",
          label: "Take the job and commit fully — set a 6-month review for yourself",
          description:
            "Sign, start, and give it everything for six months. Set a calendar reminder to evaluate honestly at the 6-month mark.",
          immediateEffects: { growth: 12, money: 10, satisfaction: 8, trust: 8, energy: 5 },
          traits: { growth: 0.7, assertiveness: 0.5, speed: 0.5 },
          explanation:
            "The 6-month commitment structure creates a concrete check-in that prevents premature departure while also preventing indefinite drift.",
          consequence:
            "You start Monday with full commitment. The first month is hard — the pace is different, the politics are new, the freedom is gone. By month three, you're building something real.",
        },
        {
          id: "stay-freelance-invest",
          label: "Stay freelance — but invest the next 6 months in systems and scale",
          description:
            "Decline the offer. But use the urgency of the decision to build what you've been putting off: subcontractor network, productized service, recurring revenue.",
          immediateEffects: { time: 8, money: 5, growth: 10, satisfaction: 8, energy: 5, trust: 5 },
          delayedEffects: [
            {
              roundIndex: 5,
              effects: { money: 8, growth: 8, revenue: 2000, customers: 2 },
              message:
                "The systems you built in months 1–3 are producing results. New clients are coming in without active selling. The business is becoming real.",
            },
          ],
          traits: { caution: 0.6, longTerm: 0.7, growth: 0.5 },
          explanation:
            "Staying freelance is a valid choice — but only if the decision creates urgency to build infrastructure rather than continuing the status quo.",
          consequence:
            "You decline the offer and immediately email three potential clients you'd been deferring. One responds the same day. You've turned a no into a catalyst.",
        },
        {
          id: "freelance-trial-period",
          label: "Use the 3-month contract to actually decide",
          description:
            "If you negotiated a trial period — use it. Don't decide now. Decide after you've lived both realities.",
          immediateEffects: { growth: 5, money: 5, trust: 5, energy: 3, time: 3, satisfaction: 5 },
          traits: { analytical: 0.6, caution: 0.5, longTerm: 0.5 },
          explanation:
            "Real-world evidence beats hypothetical modeling. A 3-month trial resolves the information problem that most freelance vs. employment decisions suffer from.",
          consequence:
            "Month one: you miss the autonomy. Month two: you love the team and the impact. Month three: you know the answer. No more hypotheticals.",
        },
        {
          id: "hybrid-path",
          label: "Decline the employment offer — pursue a higher-value freelance niche instead",
          description:
            "The decision process revealed what you want to become. Target a premium niche where three clients at $4k/month replace the job offer economically.",
          immediateEffects: { money: 3, growth: 8, satisfaction: 8, trust: 5, time: 5, energy: 5 },
          traits: { caution: 0.5, analytical: 0.5, growth: 0.4 },
          explanation:
            "The freelance path's ceiling is often set by niche specificity. A generalist at $8k/month and a specialist at $15k/month require similar effort — the positioning is the lever.",
          consequence:
            "You spend the month repositioning. Your rates go up. One client says: 'I've been hoping you'd specialize in this — I have two referrals for you.' The decision clarified your market position.",
        },
      ],
    },
  ],
  resultRules: [
    {
      id: "corporate-accelerator",
      label: "Corporate Accelerator",
      description:
        "You chose employment — and you committed to it fully. The structure, the team, and the equity could be worth significantly more than the freelance alternative. Right choice, right frame of mind.",
      condition: (s) => s.growth >= 65 && s.money >= 68,
      priority: 1,
    },
    {
      id: "entrepreneurial-freedom",
      label: "Entrepreneurial Freedom",
      description:
        "You stayed freelance and built something more sustainable. The decision process itself made the business better. This is the path where your autonomy actually produces the results.",
      condition: (s) => s.time >= 70 && s.money >= 65,
      priority: 2,
    },
    {
      id: "best-of-both",
      label: "Best of Both",
      description:
        "You found a way to get the growth of employment and the autonomy of freelance simultaneously. That's a creative solution that most people don't think to build.",
      condition: (s) => s.trust >= 75 && s.growth >= 60,
      priority: 3,
    },
    {
      id: "decision-made",
      label: "Decision Made",
      description:
        "You made a real career decision — not by drifting but by choosing consciously. The right answer will reveal itself through your commitment to it.",
      condition: (s) => s.money >= 55 && s.growth >= 40,
      priority: 4,
    },
    {
      id: "burned-clients",
      label: "Burned Clients",
      description:
        "The transition damaged relationships that took years to build. Those clients were your professional reputation in portable form. Handle exits better next time.",
      condition: (s) => s.trust < 40,
      priority: 5,
    },
    {
      id: "neither-fully",
      label: "Neither Fully",
      description:
        "You chose a path but didn't commit to it. Hybrid strategies that avoid the trade-offs usually miss the benefits of both. Pick one and go all in.",
      condition: (s) => s.money < 50 && s.growth < 40,
      priority: 6,
    },
    {
      id: "default",
      label: "Decision Made",
      description:
        "The decision is made. Whichever path you're on — commit to it for 6 months before evaluating. That's the only way to know if it was right.",
      condition: () => true,
      priority: 7,
    },
  ],
  scoring: {
    dimensions: [
      { key: "money", weight: 0.30 },
      { key: "time", weight: 0.30 },
      { key: "growth", weight: 0.25 },
      { key: "energy", weight: 0.15 },
    ],
  },
  visibleMetrics: [
    { label: "Financial Outcome", stateKey: "money", format: "score" },
    { label: "Time Freedom", stateKey: "time", format: "score" },
    { label: "Career Growth", stateKey: "growth", format: "score" },
    { label: "Energy", stateKey: "energy", format: "score" },
  ],
};