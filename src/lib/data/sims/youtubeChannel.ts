import type { Simulation } from "@/lib/engine/types";

export const youtubeChannelSimulation: Simulation = {
  id: "youtube-channel",
  title: "Build a YouTube Channel",
  category: "Creator Economy",
  description:
    "You've been posting for 3 months with slow growth. A major creator wants to collaborate — but only on their terms. Do you take the deal?",
  longDescription:
    "The creator economy is brutal. Algorithm changes, burnout, audience expectations, and sponsorship pressure collide with your creative vision. Navigate the decisions that determine whether your channel grows into a real business or fades after the initial burst.",
  duration: "25 min",
  difficulty: "Easy",
  decisions: 6,
  initialState: {
    money: 55,
    time: 60,
    energy: 70,
    trust: 50,
    growth: 35,
    cash: 5000,
    revenue: 500,
    costs: 200,
    customers: 2400,
    satisfaction: 55,
    awareness: 20,
    teamEnergy: 70,
    operationalQuality: 60,
    weeksRemaining: 8,
  },
  rounds: [
    {
      id: "collab-decision",
      week: 1,
      title: "The Collab Offer",
      situation:
        "A creator with 280k subscribers wants to collaborate. But their terms: the video lives on their channel, you're an uncredited contributor, and you produce all the B-roll. They get the views; you get the exposure.",
      context:
        "Creator collaborations are powerful for growth but the terms matter enormously. This deal would cost you time and production resources with asymmetric benefit distribution.",
      choices: [
        {
          id: "decline-collab",
          label: "Decline — the terms are exploitative",
          description:
            "Pass on this one. You're not doing free labor for someone who won't credit you. Focus on building your own audience.",
          immediateEffects: { trust: 5, energy: 5, time: 5, growth: -5, customers: 100 },
          traits: { ethics: 0.7, caution: 0.6, longTerm: 0.5 },
          explanation:
            "Many early-channel creators regret asymmetric collabs. Your first major collab sets the standard for how other creators will approach you.",
          consequence:
            "You decline politely. Two of your regulars tell you they respect your standards. Your independent voice is your competitive advantage.",
        },
        {
          id: "negotiate-terms",
          label: "Counter with better terms — credit + co-ownership of the video",
          description:
            "Respond with a counter: you want a screen credit, a link in the description, and co-ownership so you can also post it to your channel.",
          immediateEffects: { trust: 8, growth: 8, energy: -5, time: -5, customers: 300, awareness: 5 },
          delayedEffects: [
            {
              roundIndex: 1,
              effects: { customers: 400, awareness: 5, trust: 3 },
              message:
                "The collab video brought 400 new subscribers to your channel. The co-ownership clause was the right call.",
            },
          ],
          traits: { assertiveness: 0.7, analytical: 0.6, longTerm: 0.5 },
          explanation:
            "Negotiating for attribution and dual-publishing maximizes the upside of the collaboration while protecting your brand and channel growth.",
          consequence:
            "They accept your terms after a brief negotiation. The video performs well on both channels. You get 400 subscribers from it over two weeks.",
        },
        {
          id: "accept-as-is",
          label: "Accept the terms — 280k eyeballs is exposure you can't buy",
          description:
            "Take the deal as offered. Exposure at this stage is worth more than credit. You can renegotiate future collabs from a position of having done work with a bigger creator.",
          immediateEffects: { growth: 12, awareness: 12, customers: 600, energy: -10, time: -10, trust: -5 },
          traits: { speed: 0.6, growth: 0.6, risk: 0.4 },
          explanation:
            "Exposure collabs can accelerate growth — but accepting exploitative terms early sets the anchor for how creators treat you in the future.",
          consequence:
            "The video brings 600 new subscribers. But the production cost — 3 days of your time — is significant, and you're not credited. You feel good about the numbers and complicated about the process.",
        },
        {
          id: "propose-different-collab",
          label: "Propose a different format — livestream or podcast instead",
          description:
            "Suggest a lower-production-cost format where both parties contribute equally: a live collab or a crossover podcast episode.",
          immediateEffects: { trust: 5, energy: 3, growth: 5, customers: 200, awareness: 5, time: -3 },
          traits: { collaborative: 0.7, assertiveness: 0.6, caution: 0.5 },
          explanation:
            "Proposing an alternative format gives you control over the terms and signals you're a creative partner, not a subcontractor.",
          consequence:
            "They're interested. You do a 1-hour livestream together. It's lower effort and brings 200 new subscribers. Sustainable and fair.",
        },
      ],
    },
    {
      id: "content-strategy",
      week: 2,
      title: "Content Strategy",
      situation:
        "You need to decide what kind of channel you're building. Niche deep-dives build loyal audiences. Broad trending content builds larger but shallower ones. You can't fully do both.",
      context:
        "Algorithm optimization and audience loyalty are often in tension. Trending topics bring views; specific expertise brings trust. Your strategy here determines what your channel becomes.",
      choices: [
        {
          id: "niche-deep",
          label: "Double down on your niche — go deeper, not broader",
          description:
            "Commit to your specific area of expertise. Make content that serves your most engaged viewers, not the largest possible audience.",
          immediateEffects: { trust: 10, satisfaction: 10, customers: 150, growth: 5, awareness: -5 },
          delayedEffects: [
            {
              roundIndex: 3,
              effects: { trust: 8, satisfaction: 8, customers: 300 },
              message:
                "Your niche depth is paying off. Viewers who found you are deeply engaged — watch time is 3x the channel average for your niche.",
            },
          ],
          traits: { longTerm: 0.8, caution: 0.5, analytical: 0.6 },
          explanation:
            "Niche creators have smaller but more monetizable audiences. Engagement rates, watch time, and conversion to paid products are all significantly higher.",
          consequence:
            "Your subscriber growth slows but your watch time doubles. A viewer emails you: 'You're the only person on the internet who covers this properly.' That's your moat.",
        },
        {
          id: "trending-content",
          label: "Chase trending topics in your category",
          description:
            "Make videos about whatever is getting views in your general space right now. Optimize for discovery over depth.",
          immediateEffects: { customers: 500, awareness: 10, growth: 12, trust: -8, satisfaction: -8, energy: -8 },
          traits: { risk: 0.6, growth: 0.7, speed: 0.7 },
          explanation:
            "Trending content grows faster but attracts audiences who don't follow you for your specific perspective — leading to higher churn.",
          consequence:
            "Three trending videos bring 500 new subscribers in two weeks. But your comment section has changed — the new viewers want more trending content, not the deep dives your original audience loves.",
        },
        {
          id: "hybrid-approach",
          label: "One deep-dive per week, one trending topic per week",
          description:
            "Serve both audiences simultaneously. High volume but split attention and effort.",
          immediateEffects: { customers: 300, growth: 8, trust: 3, energy: -12, time: -12, satisfaction: 3 },
          traits: { analytical: 0.6, caution: 0.5, growth: 0.5 },
          explanation:
            "Two-content-type strategies often lead to creative exhaustion. The quality of both suffers when the quantity doubles.",
          consequence:
            "You're publishing twice a week. The volume is hurting quality. By week four your energy is visibly lower and your audience can tell.",
        },
        {
          id: "series-format",
          label: "Launch a dedicated series — episodic content builds habits",
          description:
            "Create a recurring series that viewers return to weekly. Consistency builds habit loops that random publishing doesn't.",
          immediateEffects: { trust: 8, satisfaction: 8, customers: 200, growth: 8, energy: -5, time: -5 },
          traits: { longTerm: 0.7, analytical: 0.6, caution: 0.5 },
          explanation:
            "Series formats increase subscriber retention because viewers have a reason to come back on a schedule. They're harder to launch but compound better.",
          consequence:
            "You launch 'Deep Cut Friday.' Three episodes in, you notice viewers are mentioning it by name. Series format is building something stickier than your one-off videos did.",
        },
      ],
    },
    {
      id: "monetization",
      week: 3,
      title: "Monetization Decision",
      situation:
        "You now have 3,500 subscribers. A small brand wants to pay you $800 for a sponsored segment. It's within your niche but you'd need to promote a product you haven't personally tested.",
      context:
        "Monetization timing is one of the most consequential early channel decisions. Too early can permanently damage trust. Too late leaves money on the table and creates unsustainable economics.",
      choices: [
        {
          id: "decline-sponsor",
          label: "Decline — you'll only work with products you've actually used",
          description:
            "Tell the brand you can't promote something you haven't personally tested. Ask them to send product first.",
          immediateEffects: { trust: 10, satisfaction: 5, revenue: 0, money: -3, growth: 3 },
          traits: { ethics: 0.8, caution: 0.6, longTerm: 0.5 },
          explanation:
            "Audience trust is your most valuable and most fragile asset. A single bad sponsorship can permanently damage the relationship you're building.",
          consequence:
            "You decline. The brand sends product. Three weeks later you've used it and it's actually good. You reach back out and do the deal on your terms.",
        },
        {
          id: "accept-with-disclosure",
          label: "Accept, but be fully transparent about the sponsorship",
          description:
            "Take the $800, clearly disclose it, and be honest in the segment that you haven't long-term tested the product.",
          immediateEffects: { revenue: 800, trust: 3, money: 5, satisfaction: 3, energy: -3 },
          delayedEffects: [
            {
              roundIndex: 3,
              effects: { trust: 3, satisfaction: 3 },
              message:
                "Viewers appreciated the transparent disclosure. Two comments specifically mentioned it. Your honesty became a differentiator.",
            },
          ],
          traits: { ethics: 0.7, analytical: 0.5, growth: 0.5 },
          explanation:
            "Transparent sponsorships with full disclosure often preserve trust better than ad-free channels because they model ethical monetization.",
          consequence:
            "You do the segment with clear disclosure. The comments are fine — nobody's outraged. The $800 helps. Your standards held.",
        },
        {
          id: "accept-native",
          label: "Accept and integrate it as native content — minimize the ad feel",
          description:
            "Take the deal and weave it into the video so it doesn't feel like an ad. Better experience, less transparency.",
          immediateEffects: { revenue: 800, money: 5, trust: -8, satisfaction: -5, energy: -3 },
          traits: { risk: 0.5, growth: 0.6, speed: 0.5 },
          explanation:
            "Native integration without clear disclosure violates FTC guidelines and audience trust when viewers discover it's sponsored — and they usually do.",
          consequence:
            "One viewer with a sharp eye calls it out in the comments. A small controversy starts. Not huge — but you've learned that stealth integration is both legally and ethically risky.",
        },
        {
          id: "build-own-product",
          label: "Skip brands — spend the month building your own digital product",
          description:
            "Instead of one sponsor deal, use the month to build a $29 guide or template your audience would pay for.",
          immediateEffects: { money: -3, trust: 5, time: -12, energy: -10, growth: 5, revenue: 200 },
          traits: { growth: 0.7, longTerm: 0.8, assertiveness: 0.6 },
          explanation:
            "Creator-owned products have higher margins than sponsorships and build a direct customer relationship that doesn't depend on brand budgets.",
          consequence:
            "You spend three weeks building a guide. Launch week brings $600 in sales — comparable to the sponsor deal but you own the asset. Month two it generates another $200 without you touching it.",
        },
      ],
    },
    {
      id: "algorithm-change",
      week: 5,
      title: "Algorithm Change",
      situation:
        "YouTube changes its recommendation algorithm. Your impressions drop 40% overnight. Videos that were getting 800 views are now getting 300. How do you respond?",
      context:
        "Algorithm changes are the defining test of creator resilience. Channels built entirely on algorithmic discovery collapse. Channels with direct audience relationships survive.",
      choices: [
        {
          id: "email-list",
          label: "Build an email list immediately — diversify off YouTube",
          description:
            "Add an email capture in every video and description. Own the audience relationship independent of the platform.",
          immediateEffects: { trust: 8, growth: 5, energy: -5, time: -5, awareness: 5, satisfaction: 5 },
          delayedEffects: [
            {
              roundIndex: 5,
              effects: { trust: 5, customers: 200, growth: 5 },
              message:
                "Your email list hits 400 subscribers. When you release a video, it gets 400 immediate plays regardless of algorithm.",
            },
          ],
          traits: { longTerm: 0.8, caution: 0.6, analytical: 0.6 },
          explanation:
            "An email list transforms algorithmic reach into direct reach. It's the single most important infrastructure investment a creator can make.",
          consequence:
            "You add an email capture. Initial signups are slow. By month two, 400 subscribers are on your list — and when you email them about a new video, it plays regardless of recommendation.",
        },
        {
          id: "optimize-for-algorithm",
          label: "Study the new algorithm and optimize your content for it",
          description:
            "Analyze what's getting recommended now. Adapt your content format, length, and thumbnail strategy to match.",
          immediateEffects: { growth: 10, customers: 400, energy: -8, trust: -5, satisfaction: -5 },
          traits: { analytical: 0.7, speed: 0.6, growth: 0.6 },
          explanation:
            "Algorithm optimization works — until the next algorithm change. It's a treadmill that gets faster over time.",
          consequence:
            "Your views recover. But you've changed what the channel sounds like to catch the algorithm. Some long-term viewers notice and say so.",
        },
        {
          id: "stay-course-algorithm",
          label: "Stay your course — algorithm changes are temporary",
          description:
            "Keep making what you make. Don't let a short-term change alter a long-term strategy.",
          immediateEffects: { trust: 8, satisfaction: 8, energy: 5, time: 5, customers: -100, growth: -8 },
          traits: { caution: 0.7, longTerm: 0.6, ethics: 0.5 },
          explanation:
            "Patience with algorithm changes is sometimes right — but requires a direct audience relationship to survive the wait.",
          consequence:
            "Your views stay low for six weeks. Audience retention metrics are strong. Two months later, the algorithm partially recovers and your long-watch-time content does better.",
        },
        {
          id: "cross-platform",
          label: "Launch on a second platform — TikTok or Instagram short clips",
          description:
            "Repurpose your content as short clips and build presence across platforms. Don't depend on one algorithm.",
          immediateEffects: { awareness: 12, growth: 10, customers: 300, energy: -10, time: -10, trust: 3 },
          traits: { growth: 0.7, risk: 0.5, analytical: 0.5 },
          explanation:
            "Multi-platform presence reduces single-platform risk. Short-form clips often drive discovery that long-form can't.",
          consequence:
            "A TikTok clip of a 60-second excerpt gets 80k views. 300 of those viewers find your YouTube channel. Cross-platform is now a real traffic source.",
        },
      ],
    },
    {
      id: "audience-engagement",
      week: 6,
      title: "Audience Engagement",
      situation:
        "You have 4,800 subscribers. Your most engaged viewers are asking for more. Some want a Discord community; some want live streams; some want longer, deeper content.",
      context:
        "Audience engagement deepens the relationship but costs time. Every format you add is a commitment. The wrong engagement format burns your energy without building your channel.",
      choices: [
        {
          id: "discord-community",
          label: "Launch a Discord server for your community",
          description:
            "Create a free Discord for your most engaged viewers. Build a space for them to connect with each other and with you.",
          immediateEffects: { trust: 12, satisfaction: 10, customers: 200, energy: -8, time: -8, growth: 8 },
          traits: { people: 0.8, collaborative: 0.7, longTerm: 0.6 },
          explanation:
            "Communities are the most defensible moat in the creator economy. They create peer-to-peer value that you don't have to produce.",
          consequence:
            "150 subscribers join in the first week. The server is active within days. Two weeks later, community members are helping each other without you — that's the signal that it's working.",
        },
        {
          id: "monthly-livestream",
          label: "Start a monthly Q&A livestream",
          description:
            "Go live once a month to answer questions and talk with your audience in real time.",
          immediateEffects: { trust: 10, satisfaction: 8, growth: 5, customers: 150, energy: -5, time: -5 },
          traits: { people: 0.7, collaborative: 0.6, growth: 0.5 },
          explanation:
            "Livestreams build parasocial closeness efficiently. One live session often produces the relationship depth of ten regular videos.",
          consequence:
            "Your first stream gets 80 concurrent viewers. The comments are warm and personal. Three viewers say it's their first time seeing you live. They're now stickier subscribers.",
        },
        {
          id: "long-form-deep-dives",
          label: "Publish longer, deeper content — 45+ minute deep-dives",
          description:
            "Your most engaged viewers want more. Go longer. The depth will separate you from everyone doing 10-minute explainers.",
          immediateEffects: { trust: 8, satisfaction: 12, growth: 5, energy: -8, time: -10, customers: 100 },
          traits: { longTerm: 0.7, analytical: 0.6, caution: 0.5 },
          explanation:
            "Long-form content has higher completion barriers but produces 5x higher audience loyalty scores. The people who watch it all are your best customers.",
          consequence:
            "Your first 50-minute deep-dive gets fewer views than your 15-minute videos. But the comments are the most substantive you've ever received. These are your people.",
        },
        {
          id: "focus-on-output",
          label: "Skip community features — focus on more and better videos",
          description:
            "The best community feature is great content. Keep your energy on production quality and volume.",
          immediateEffects: { growth: 8, customers: 200, energy: 5, time: 5, trust: 3, satisfaction: 3 },
          traits: { speed: 0.7, growth: 0.6, assertiveness: 0.5 },
          explanation:
            "Content quality is the foundation. Community engagement built on weak content doesn't survive. For a channel at 5k subscribers, output quality often beats community infrastructure.",
          consequence:
            "You publish three strong videos this month. Subscriber growth is your best in three months. The community craving satisfies itself in the comments section.",
        },
      ],
    },
    {
      id: "scale-or-stay",
      week: 8,
      title: "Scale or Stay Independent",
      situation:
        "You're at 6,200 subscribers. A YouTube multi-channel network (MCN) is offering a 3-year deal: promotional support and brand deals in exchange for 30% of your revenue and content approval rights.",
      context:
        "MCN deals are the creator economy's version of a record label offer. The support is real but the revenue share and approval rights are real too. Your channel at 6k subscribers has already proved something without them.",
      choices: [
        {
          id: "decline-mcn",
          label: "Stay independent — your upside and your creative control are yours",
          description:
            "Turn down the MCN deal. The 30% revenue share and content approval terms are too constraining at this stage.",
          immediateEffects: { trust: 8, money: 5, growth: 5, satisfaction: 8, energy: 5, time: 5 },
          delayedEffects: [
            {
              roundIndex: 6,
              effects: { money: 8, trust: 5, growth: 5 },
              message:
                "The channel continued growing independently. The MCN's promotional value would have cost you 30% of what you're now earning yourself.",
            },
          ],
          traits: { ethics: 0.7, caution: 0.6, longTerm: 0.5 },
          explanation:
            "Most MCN deals favor the network. Independent creators who reach 10k+ subscribers often earn more and have more creative freedom without them.",
          consequence:
            "You decline. The MCN rep says they'll be in touch when you're bigger. You realize that means they'd want better terms then too — and you'll be in a stronger position to refuse.",
        },
        {
          id: "accept-mcn",
          label: "Accept the MCN deal — the promotional infrastructure is worth 30%",
          description:
            "The brand deal pipeline and promotional support could accelerate growth enough to justify the revenue share.",
          immediateEffects: { growth: 12, customers: 500, awareness: 12, money: -8, trust: -5, satisfaction: -5 },
          traits: { growth: 0.7, speed: 0.5, risk: 0.5 },
          explanation:
            "MCN promotional support is real but often oversold. The brand deals are smaller than promised and content approval is exercised more than disclosed.",
          consequence:
            "Three months in, the brand deals are smaller than you expected and the content approval process slowed your publishing cadence. The math is harder than the pitch.",
        },
        {
          id: "negotiate-mcn-terms",
          label: "Counter the MCN with better terms — 15% revenue share, no content approval",
          description:
            "Negotiate hard. 15% for promotional infrastructure and no approval rights is a fair deal. If they won't budge, walk.",
          immediateEffects: { money: 5, trust: 5, growth: 8, customers: 300, energy: -3, time: -3 },
          traits: { assertiveness: 0.7, analytical: 0.6, longTerm: 0.5 },
          explanation:
            "MCNs need channels as much as channels need MCNs. Counter-offers are expected — and the terms you negotiate now lock in for three years.",
          consequence:
            "They come down to 20% and remove content approval rights. That's a deal you can live with. The brand deals they bring in the first month cover the revenue share.",
        },
        {
          id: "hire-editor",
          label: "Skip the MCN — use a freelance editor to scale production instead",
          description:
            "Instead of giving 30% to a network, spend $600/month on an editor. Scale output, not infrastructure.",
          immediateEffects: { money: -5, energy: 8, time: 8, customers: 250, growth: 8, operationalQuality: 8 },
          traits: { longTerm: 0.7, people: 0.6, growth: 0.6 },
          explanation:
            "Hiring production support lets you increase volume without increasing personal burnout. It's the most sustainable path to growth.",
          consequence:
            "With an editor, you go from one video every 10 days to two videos per week. Your publishing cadence is now a competitive advantage.",
        },
      ],
    },
  ],
  resultRules: [
    {
      id: "channel-built",
      label: "Channel Built",
      description:
        "You built a real audience with genuine trust. The numbers reflect something authentic — people follow you because you made something worth following.",
      condition: (s) => s.growth >= 70 && s.awareness >= 50,
      priority: 1,
    },
    {
      id: "niche-authority",
      label: "Niche Authority",
      description:
        "Your audience is small and deeply loyal. You built something the algorithm can't replicate and a competitor can't easily copy. That's a durable creative business.",
      condition: (s) => s.trust >= 75 && s.satisfaction >= 70,
      priority: 2,
    },
    {
      id: "steady-creator",
      label: "Steady Creator",
      description:
        "You're building something real, week by week. The audience is growing, the trust is holding, and you haven't burned out. That's the foundation.",
      condition: (s) => s.energy >= 55 && s.customers >= 4000,
      priority: 3,
    },
    {
      id: "monetized-too-early",
      label: "Monetized Too Early",
      description:
        "You captured revenue before you built trust. It's recoverable — but rebuilding audience trust takes longer than building it in the first place.",
      condition: (s) => s.money >= 65 && s.trust < 45,
      priority: 4,
    },
    {
      id: "algorithm-victim",
      label: "Algorithm Victim",
      description:
        "Your channel was built on algorithmic discovery without a direct audience relationship. When the algorithm changed, so did your reach. Build the email list next time.",
      condition: (s) => s.growth < 30 && s.awareness < 35,
      priority: 5,
    },
    {
      id: "burnout-exit",
      label: "Burnout Exit",
      description:
        "You overextended. The content machine required more than you had. Sustainable creation requires protecting energy as aggressively as you protect your upload schedule.",
      condition: (s) => s.energy < 35,
      priority: 6,
    },
    {
      id: "default",
      label: "Steady Creator",
      description:
        "You made it through eight weeks in an industry where most people quit after three. Keep going.",
      condition: () => true,
      priority: 7,
    },
  ],
  scoring: {
    dimensions: [
      { key: "growth", weight: 0.35 },
      { key: "trust", weight: 0.30 },
      { key: "energy", weight: 0.20 },
      { key: "money", weight: 0.15 },
    ],
  },
  visibleMetrics: [
    { label: "Channel Growth", stateKey: "growth", format: "score" },
    { label: "Audience Trust", stateKey: "trust", format: "score" },
    { label: "Subscribers", stateKey: "customers", format: "integer" },
    { label: "Creator Energy", stateKey: "energy", format: "score" },
  ],
};