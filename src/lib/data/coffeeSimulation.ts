import type { Simulation, SimulationState, SimulationChoice } from "@/lib/engine/types";

export const coffeeSimulation: Simulation = {
  id: "coffee-brand",
  title: "Launch a Coffee Brand",
  category: "Business",
  description:
    "You have $50k and a dream to launch a premium coffee brand. Eight weeks to prove the concept before your money runs out.",
  longDescription:
    "You've spent months perfecting your roasting process and have $50,000 in startup capital. Now it's time to bring your coffee brand to market. Every week brings a new decision — product selection, city launch, pricing strategy, marketing channels, supplier negotiations, and more. The choices you make will determine whether you build a thriving business or burn through your runway. Will you play it safe and build slowly, or swing big and risk it all?",
  duration: "35 min",
  difficulty: "Medium",
  decisions: 7,
  initialState: {
    money: 70,
    time: 60,
    energy: 75,
    trust: 50,
    growth: 20,
    cash: 50000,
    revenue: 0,
    costs: 0,
    customers: 0,
    satisfaction: 70,
    awareness: 10,
    teamEnergy: 80,
    operationalQuality: 70,
    weeksRemaining: 8,
  },
  rounds: [
    {
      id: "choose-product",
      week: 1,
      title: "Choose Your Product",
      situation:
        "You're standing in your apartment surrounded by roasting equipment and coffee samples. Before you can sell anything, you need to decide what your brand stands for. Three options are on the table, and this decision will shape every choice that follows.",
      context:
        "Your product determines your target customer, price ceiling, production complexity, and market positioning. There's no single right answer — each path has different risks and opportunities.",
      choices: [
        {
          id: "premium-cold-brew",
          label: "Premium Cold Brew",
          description:
            "Launch a line of slow-steeped, nitrogen-infused cold brew in 12oz cans. Target health-conscious millennials and office professionals willing to pay $6–$8 per can.",
          cost: "$18,000 production setup",
          immediateEffects: {
            money: -10,
            time: -8,
            energy: -5,
            growth: 15,
            trust: 5,
            cash: -8000,
            costs: 2000,
            awareness: 5,
            operationalQuality: 5,
            weeksRemaining: -1,
          },
          traits: { caution: 0.3, growth: 0.4, longTerm: 0.7, analytical: 0.5 },
          explanation:
            "Premium cold brew commands higher margins but requires significant upfront investment in canning equipment and refrigerated distribution. The category is growing at 25% annually.",
          consequence:
            "You invest in canning equipment and cold-chain logistics. Your margins will be strong at $4.50 per can, but you need significant volume to cover fixed costs. The premium positioning gives you room to build a premium brand narrative.",
        },
        {
          id: "affordable-coffee",
          label: "Affordable Bottled Coffee",
          description:
            "Launch ready-to-drink bottled coffee at $3–$4 per bottle. Focus on volume and broad appeal rather than niche premium positioning.",
          cost: "$9,000 production setup",
          immediateEffects: {
            money: -5,
            time: -5,
            energy: -3,
            growth: 8,
            trust: 8,
            cash: -4000,
            costs: 1200,
            awareness: 8,
            operationalQuality: 3,
            weeksRemaining: -1,
          },
          traits: { risk: 0.4, growth: 0.6, speed: 0.5 },
          explanation:
            "The mass-market RTD coffee segment is highly competitive, but lower prices mean faster volume. Margins are thinner, but your initial investment is lower.",
          consequence:
            "You launch with a straightforward bottled coffee product. Lower entry barrier gets you to market faster, and the accessible price point makes customer acquisition easier. But you'll need high volume to generate meaningful revenue.",
        },
        {
          id: "functional-energy",
          label: "Functional Energy Coffee",
          description:
            "Add adaptogens (ashwagandha, lion's mane) and collagen to create a 'performance coffee' line at $7–$9 per unit. Ride the wellness trend.",
          cost: "$14,000 formulation + production",
          immediateEffects: {
            money: -8,
            time: -12,
            energy: -8,
            growth: 20,
            trust: 3,
            cash: -6000,
            costs: 1800,
            awareness: 3,
            operationalQuality: -2,
            weeksRemaining: -1,
          },
          traits: { risk: 0.6, growth: 0.7, analytical: 0.4 },
          explanation:
            "The functional beverage market is exploding. Adaptogens and nootropics command premium prices, but sourcing quality ingredients and getting formulations right is time-intensive and expensive.",
          consequence:
            "Your functional coffee concept generates buzz in wellness circles. The formulation challenges eat into your time and energy reserves, but the differentiation gives you a strong story to tell. Early adopters will pay a premium — if you can reach them.",
        },
      ],
    },
    {
      id: "choose-city",
      week: 2,
      title: "Pick Your Launch Market",
      situation:
        "Your product is locked in. Now you need to decide where to launch first. You only have resources for one city, and each market has a different profile of risk, cost, and opportunity.",
      context:
        "Your launch city determines your distribution costs, competition intensity, cost of living for any hires, media market size, and the quality of early feedback you'll get before scaling.",
      choices: [
        {
          id: "new-york-city",
          label: "New York City",
          description:
            "Go straight for the biggest market. High foot traffic, media attention, and coffee culture. But rent, distribution costs, and competition are brutal.",
          cost: "$12,000/month burn rate",
          immediateEffects: {
            money: -15,
            time: -10,
            energy: -12,
            trust: 5,
            growth: 18,
            cash: -7000,
            costs: 4000,
            customers: 15,
            awareness: 20,
            weeksRemaining: -1,
          },
          delayedEffects: [
            {
              roundIndex: 4,
              effects: { customers: 20, awareness: 10 },
              message:
                "Your NYC presence is generating organic buzz. Word of mouth is driving new customer inquiries.",
            },
          ],
          traits: { risk: 0.8, growth: 0.8, speed: 0.7, assertiveness: 0.7 },
          explanation:
            "NYC is the ultimate proving ground. If you can make it there, you have a story that works everywhere. But the burn rate is punishing and competition is fierce.",
          consequence:
            "You sign a distribution deal with a NYC specialty grocer network. Your awareness numbers spike immediately — this is a media market that pays attention to new food and beverage brands. The costs are eye-watering, but you're in the room where it happens.",
        },
        {
          id: "austin",
          label: "Austin, TX",
          description:
            "A tech-forward, foodie city with lower costs than coastal metros. Strong coffee culture and an adventurous consumer base.",
          cost: "$6,000/month burn rate",
          immediateEffects: {
            money: -5,
            time: -5,
            energy: -5,
            trust: 10,
            growth: 12,
            cash: -3500,
            costs: 2000,
            customers: 12,
            awareness: 12,
            weeksRemaining: -1,
          },
          delayedEffects: [
            {
              roundIndex: 5,
              effects: { trust: 8, satisfaction: 8 },
              message:
                "Austin's tight-knit food community is embracing your brand. Local press coverage is building credibility.",
            },
          ],
          traits: { caution: 0.7, longTerm: 0.6, analytical: 0.5 },
          explanation:
            "Austin offers a balance of cost efficiency and market quality. The city's tech culture means early adopters with disposable income and a taste for new brands.",
          consequence:
            "You launch in Austin's South Congress district, partnering with independent coffee shops and specialty grocers. The city's word-of-mouth culture works in your favor — satisfied customers become evangelists. You're building slowly, but the foundation is solid.",
        },
        {
          id: "chicago",
          label: "Chicago, IL",
          description:
            "A major market with a strong working-class coffee culture. Lower costs than NYC, more diverse consumer base, strong foodservice distribution networks.",
          cost: "$7,500/month burn rate",
          immediateEffects: {
            money: -8,
            time: -6,
            energy: -7,
            trust: 8,
            growth: 10,
            cash: -4500,
            costs: 2500,
            customers: 10,
            awareness: 14,
            weeksRemaining: -1,
          },
          traits: { caution: 0.5, longTerm: 0.5, analytical: 0.6 },
          explanation:
            "Chicago's foodservice industry is massive. Getting into institutional accounts — offices, hospitals, universities — could be a fast path to volume.",
          consequence:
            "You establish distribution through Chicago's dense foodservice network. Getting into office buildings and institutions gives you steady, predictable volume. The brand story takes longer to build, but revenue is more predictable.",
        },
        {
          id: "miami",
          label: "Miami, FL",
          description:
            "A hot market — literally and figuratively. High-income consumers, a growing tech scene, and strong Latin coffee culture. Year-round cold brew weather.",
          cost: "$8,000/month burn rate",
          immediateEffects: {
            money: -12,
            time: -7,
            energy: -10,
            trust: 6,
            growth: 16,
            cash: -5500,
            costs: 3000,
            customers: 14,
            awareness: 18,
            weeksRemaining: -1,
          },
          delayedEffects: [
            {
              roundIndex: 3,
              effects: { growth: 8, awareness: 8 },
              message:
                "Miami's social media culture is amplifying your brand. Several micro-influencers have posted about your product.",
            },
          ],
          traits: { risk: 0.7, growth: 0.7, speed: 0.6 },
          explanation:
            "Miami's demographic is uniquely suited to premium cold brew. The city's social media culture means organic amplification if the product resonates.",
          consequence:
            "Miami's instagrammable culture immediately picks up your aesthetic. You're seeing strong social media traction and your awareness numbers are climbing faster than expected. The costs are high, but the organic amplification is real.",
        },
      ],
    },
    {
      id: "set-price",
      week: 3,
      title: "Set Your Pricing Strategy",
      situation:
        "You've locked in your product and market. Now you need to set your retail price. This decision affects your margins, your brand perception, and how many customers you'll attract in the early weeks.",
      context:
        "Price is never just a number — it's a signal. A premium price tells customers your product is worth it. A low price gets you trial but might undermine your brand story. Get this wrong and it's hard to recover.",
      dynamicChoices: (state: SimulationState, previousChoiceIds: string[]): SimulationChoice[] => {
        const isPremium = previousChoiceIds.includes("premium-cold-brew");
        const isFunctional = previousChoiceIds.includes("functional-energy");
        const isAffordable = previousChoiceIds.includes("affordable-coffee");

        const baseMultiplier = isPremium ? 1.2 : isFunctional ? 1.3 : 1.0;
        const growthMultiplier = isPremium ? 1.1 : 1.0;

        void state;

        return [
          {
            id: "low-price-penetration",
            label: "Penetration Pricing",
            description: isPremium
              ? "Price your cold brew at $4.99 — below market rate. Get trial fast, but sacrifice margin and risk cheapening the premium brand story."
              : isAffordable
              ? "Price at $2.49. Extremely aggressive. You'll drive volume but margins will be razor-thin."
              : "Price your functional coffee at $4.99. Below cost in many cases, but you'll get trial numbers fast.",
            cost: isPremium ? "~$1.50 margin/unit" : isAffordable ? "~$0.80 margin/unit" : "~$1.20 margin/unit",
            immediateEffects: {
              money: -12,
              time: -3,
              energy: -5,
              trust: -5,
              growth: Math.round(15 * baseMultiplier),
              cash: -1000,
              customers: 18,
              awareness: 12,
              satisfaction: -8,
            },
            explanation:
              "Penetration pricing drives initial volume but signals low value. Once customers anchor to a low price, raising it later feels like a betrayal.",
            consequence: isPremium
              ? "Customers love the value, but you're getting asked 'Is this really premium?' at every tasting. Your margins are suffering and you're burning cash faster than expected. Volume is up, but the brand story is muddied."
              : "You're moving units fast. The low price is attracting trial, but thin margins mean you need very high volume to be sustainable. Every dollar of marketing spend needs to generate significant customer lifetime value.",
          },
          {
            id: "market-average",
            label: "Market Rate Pricing",
            description: isPremium
              ? "Price at $6.49 — in line with established premium cold brew brands. Solid margins, credible positioning."
              : isAffordable
              ? "Price at $3.49. Competitive with major RTD brands, decent margins."
              : "Price at $6.99. In line with other functional beverages.",
            immediateEffects: {
              money: -3,
              time: -2,
              energy: -2,
              trust: 8,
              growth: Math.round(10 * growthMultiplier),
              customers: 10,
              awareness: 6,
              satisfaction: 5,
              cash: -500,
            },
            explanation:
              "Market rate pricing is the safe play. You won't stand out on price, but you won't alienate anyone either. Execution becomes the differentiator.",
            consequence:
              "You price at market rate and customers don't blink. The pricing is credible and doesn't invite skepticism. Now everything depends on your product quality and marketing ability to differentiate.",
          },
          {
            id: "premium-pricing",
            label: "Premium Pricing",
            description: isPremium
              ? "Price at $8.99 — above the category average. Strong margin story, but you need a compelling reason why you're worth more."
              : isAffordable
              ? "Price at $4.99. Much higher than competitors in your segment. Risky, but potentially repositions the product upmarket."
              : "Price at $9.49. Top of the functional beverage market. Requires strong brand story and ingredient transparency.",
            immediateEffects: {
              money: 8,
              time: -5,
              energy: -3,
              trust: -5,
              growth: Math.round(18 * baseMultiplier * growthMultiplier),
              customers: 5,
              awareness: 3,
              satisfaction: -5,
              cash: 2000,
            },
            delayedEffects: [
              {
                roundIndex: 5,
                effects: { money: 15, cash: 8000, trust: 10 },
                message:
                  "Your premium pricing is paying off. Customers who bought in are loyal and recommending you to friends. The margins are funding your growth.",
              },
            ],
            explanation:
              "Premium pricing protects your brand story and funds growth through higher margins. The risk is slower initial customer acquisition.",
            consequence:
              "Your premium price point slows initial trial — customers need to be convinced before they spend $9 on a drink they've never tried. But those who convert love it. Your early customers are high-value and vocal advocates.",
          },
        ];
      },
      choices: [],
    },
    {
      id: "choose-marketing",
      week: 4,
      title: "Launch Your Marketing Strategy",
      situation:
        "Sales are starting to trickle in, but you need to accelerate awareness. You have budget for one primary marketing channel. Each has a different risk/reward profile and timeline to results.",
      context:
        "Marketing in the early stage is about getting the right people to try your product. Mass awareness is expensive and inefficient. Targeted channels work better, but each has its own trade-offs.",
      choices: [
        {
          id: "paid-social",
          label: "Paid Social Advertising",
          description:
            "Run targeted Meta and TikTok ad campaigns. Precise targeting, fast feedback, measurable results — but ad costs are rising and attribution is tricky.",
          cost: "$8,000 budget",
          immediateEffects: {
            money: -12,
            time: -8,
            energy: -6,
            trust: 2,
            growth: 12,
            cash: -6000,
            customers: 20,
            awareness: 20,
            weeksRemaining: -1,
          },
          traits: { risk: 0.5, growth: 0.7, speed: 0.6, analytical: 0.5 },
          explanation:
            "Paid social provides fast, measurable reach but requires ongoing spend to maintain results. Stop spending, and the traffic stops. It's renting an audience, not building one.",
          consequence:
            "Your ads are performing above average. CPM is $18 and your conversion rate is 3.2%, giving you a customer acquisition cost of around $22. At your current margin, you need each customer to buy 5+ times to break even. You're building scale but also dependency on ad spend.",
        },
        {
          id: "influencer-campaign",
          label: "Influencer Campaign",
          description:
            "Partner with 3 mid-tier food/wellness influencers (100k–500k followers each). Authentic endorsement, high engagement — but results vary wildly and can't be fully controlled.",
          cost: "$5,000 in products + fees",
          immediateEffects: {
            money: -8,
            time: -10,
            energy: -8,
            trust: 8,
            growth: 18,
            cash: -4000,
            customers: 25,
            awareness: 30,
            satisfaction: 5,
            weeksRemaining: -1,
          },
          delayedEffects: [
            {
              roundIndex: 6,
              effects: { customers: 30, awareness: 15, growth: 10 },
              message:
                "One of your influencer partners posted a follow-up video about how they've incorporated your product into their daily routine. It's getting massive engagement.",
            },
          ],
          traits: { risk: 0.7, growth: 0.8, speed: 0.7 },
          explanation:
            "Influencer partnerships generate authentic endorsements that audiences trust. The risk: influencer campaigns can go sideways, and you can't control the narrative completely.",
          consequence:
            "All three influencers posted within a week and the reception is positive. Your awareness metrics jumped significantly and you're seeing a wave of first-time customers. The challenge now is fulfillment — can your operations handle the spike?",
        },
        {
          id: "sampling-campaign",
          label: "In-Person Sampling Events",
          description:
            "Set up sampling tables at farmers markets, gyms, and office buildings. High conversion from trial, strong brand experience — but limited reach and time-intensive.",
          cost: "$3,000 in product + logistics",
          immediateEffects: {
            money: -5,
            time: -15,
            energy: -12,
            trust: 15,
            growth: 8,
            cash: -2500,
            customers: 12,
            awareness: 8,
            satisfaction: 12,
            weeksRemaining: -1,
          },
          delayedEffects: [
            {
              roundIndex: 5,
              effects: { trust: 10, satisfaction: 8, customers: 8 },
              message:
                "Your sampling customers are returning and bringing friends. The direct brand experience created a loyal early adopter community.",
            },
          ],
          traits: { caution: 0.6, people: 0.6, longTerm: 0.5 },
          explanation:
            "In-person sampling is expensive per customer but creates the highest quality customer relationship. People who try before buying become loyal advocates.",
          consequence:
            "Fourteen events in four weeks. You're exhausted but energized — every tasting table brings real-time customer feedback and high-quality customer relationships. Word of mouth from sampling events has started compounding. Slow but powerful.",
        },
        {
          id: "retail-partnerships",
          label: "Retail Placement Push",
          description:
            "Focus energy on getting into local specialty grocers and coffee shops. Shelf placement is the distribution game — once you're in, you're in.",
          cost: "$2,000 slotting + demos",
          immediateEffects: {
            money: -6,
            time: -10,
            energy: -8,
            trust: 10,
            growth: 10,
            cash: -2000,
            customers: 8,
            awareness: 10,
            revenue: 2000,
            weeksRemaining: -1,
          },
          delayedEffects: [
            {
              roundIndex: 6,
              effects: { customers: 15, revenue: 5000, cash: 4000 },
              message:
                "Your retail partners placed a reorder. The product is performing on shelf and you're being asked about regional expansion.",
            },
          ],
          traits: { collaborative: 0.7, longTerm: 0.6, caution: 0.5 },
          explanation:
            "Retail distribution creates passive revenue — products sell while you sleep. The challenge is getting past gatekeepers and keeping shelves stocked.",
          consequence:
            "You land placement in 8 specialty retailers and 5 coffee shops. The retail partnerships generate steady, passive revenue. It took relationship-building and some slotting fees, but now you have a durable distribution channel.",
        },
      ],
    },
    {
      id: "supplier-crisis",
      week: 5,
      title: "Supplier Crisis",
      situation:
        "Your coffee bean supplier just called. Due to a drought in Colombia, raw bean prices are up 40%. Your current contract doesn't cover price spikes of this magnitude and your supplier is pushing for a renegotiation. You have four options.",
      context:
        "Supply chain disruptions are one of the most common early-stage business challenges. How you handle this will affect your costs, product quality, and supplier relationships — potentially for years.",
      choices: [
        {
          id: "accept-increase",
          label: "Accept the Price Increase",
          description:
            "Agree to the supplier's new terms immediately. Preserve the relationship and your supply chain stability, but take the hit on margins.",
          immediateEffects: {
            money: -18,
            time: 5,
            energy: 5,
            trust: 15,
            growth: -3,
            cash: -6000,
            costs: 800,
            satisfaction: 3,
            operationalQuality: 5,
            weeksRemaining: -1,
          },
          traits: { caution: 0.5, people: 0.6, longTerm: 0.4 },
          explanation:
            "Accepting the increase is expensive short-term but preserves the relationship and keeps operations running smoothly. Your supplier knows you're reliable.",
          consequence:
            "Your supplier is relieved and grateful. You've demonstrated that you're a trustworthy partner in hard times. The margin hit hurts your cash position, but your supply chain is rock solid and your product quality won't change. Supplier relationships built in hard times tend to be the most durable.",
        },
        {
          id: "switch-supplier",
          label: "Switch to a Cheaper Supplier",
          description:
            "Find a lower-cost supplier in Vietnam or Brazil. Save $4,000/month — but risk quality inconsistency and a 3-week transition period with no product.",
          cost: "3-week production gap",
          immediateEffects: {
            money: 5,
            time: -15,
            energy: -15,
            trust: -15,
            growth: -5,
            cash: -2000,
            operationalQuality: -15,
            satisfaction: -12,
            weeksRemaining: -1,
          },
          delayedEffects: [
            {
              roundIndex: 6,
              effects: {
                operationalQuality: -8,
                satisfaction: -10,
                customers: -8,
                trust: -5,
              },
              message:
                "The new supplier's beans are inconsistent — roasters are reporting variance in flavor profiles. Some customers have noticed the change and are asking questions.",
            },
          ],
          traits: { risk: 0.6, assertiveness: 0.7, growth: 0.4 },
          explanation:
            "Switching suppliers saves money but introduces quality risk. Early-stage brands live and die by product consistency — customers who fall in love with your product expect it to taste exactly the same every time.",
          consequence:
            "You find a cheaper Vietnamese supplier and make the switch. The transition is chaotic — three weeks of production gaps cost you customer momentum. And the new beans? They're different. Not bad, but different. Some of your early adopters can taste it.",
        },
        {
          id: "negotiate-contract",
          label: "Negotiate a New Long-Term Contract",
          description:
            "Counter-propose: you'll commit to a 12-month supply agreement in exchange for locking in prices at a 15% increase (not 40%).",
          immediateEffects: {
            money: -8,
            time: -10,
            energy: -8,
            trust: 10,
            growth: 5,
            cash: -2000,
            costs: 300,
            satisfaction: 2,
            operationalQuality: 3,
            weeksRemaining: -1,
          },
          delayedEffects: [
            {
              roundIndex: 6,
              effects: { money: 12, cash: 5000, trust: 8 },
              message:
                "Your 12-month supply contract is paying dividends. Bean prices spiked again, but you're locked in at your negotiated rate. Competitors are scrambling.",
            },
          ],
          traits: { assertiveness: 0.6, analytical: 0.6, longTerm: 0.5 },
          explanation:
            "Negotiating a long-term contract shares risk between you and the supplier. You accept a moderate price increase; they get revenue certainty. Both sides benefit.",
          consequence:
            "After three days of tense back-and-forth, you settle on a 12-month contract with a 15% price increase. Your supplier respects the counter-proposal and appreciates the commitment. You're protected from further volatility, and the supply chain stays intact.",
        },
        {
          id: "shrink-package",
          label: "Shrink the Package Size",
          description:
            "Keep your retail price the same but reduce package size by 15%. A classic 'shrinkflation' move. Preserves margins but risks customer backlash if noticed.",
          immediateEffects: {
            money: 5,
            time: -5,
            energy: -5,
            trust: -12,
            growth: -8,
            cash: 1000,
            satisfaction: -15,
            awareness: -5,
            weeksRemaining: -1,
          },
          delayedEffects: [
            {
              roundIndex: 6,
              effects: { trust: -15, satisfaction: -12, customers: -10 },
              message:
                "A food blogger noticed your package size reduction and wrote about it. The post is getting traction. Customers are leaving negative reviews calling out the shrinkflation.",
            },
          ],
          traits: { risk: 0.5, caution: 0.3, growth: 0.3, speed: 0.5 },
          explanation:
            "Shrinkflation protects margins in the short term but is a trust-destroyer when discovered. In the age of social media, it almost always gets discovered.",
          consequence:
            "You quietly reduce the can size by 15% while keeping the price the same. Margins improve immediately. But in week 6, a sharp-eyed customer notices and tweets about it. The backlash is swift — trust takes a significant hit that will be hard to recover.",
        },
      ],
    },
    {
      id: "customer-feedback",
      week: 6,
      title: "Responding to Customer Feedback",
      situation:
        "You're receiving strong signals from the market. But the nature of that signal depends on the decisions you've made so far.",
      context:
        "Weeks 1 through 5 have created a specific business reality. The challenge you face now is a direct consequence of the path you've chosen.",
      choices: [],
      dynamicChoices: (state: SimulationState, previousChoiceIds: string[]): SimulationChoice[] => {
        const hasInfluencer = previousChoiceIds.includes("influencer-campaign");
        const hasCheapSupplier = previousChoiceIds.includes("switch-supplier");
        const hasPremiumColdBrew = previousChoiceIds.includes("premium-cold-brew");
        const hasPremiumPricing = previousChoiceIds.includes("premium-pricing");
        const hasShrinkFlation = previousChoiceIds.includes("shrink-package");

        void state;

        if (hasShrinkFlation) {
          return [
            {
              id: "public-apology",
              label: "Issue a Public Apology",
              description:
                "Write a transparent founder letter explaining the supply chain situation and promising to restore the original package size as soon as possible.",
              immediateEffects: {
                money: -5,
                time: -8,
                energy: -10,
                trust: 20,
                growth: 5,
                satisfaction: 12,
                awareness: 8,
                customers: 5,
                weeksRemaining: -1,
              },
              explanation:
                "Radical transparency is the fastest way to recover trust. Brands that come clean quickly often emerge stronger.",
              consequence:
                "Your founder letter goes viral in the best way — people respect the honesty. Several media outlets pick it up as a positive story about brand accountability. Trust begins recovering faster than expected.",
            },
            {
              id: "loyalty-program",
              label: "Launch a Loyalty Program",
              description:
                "Respond to backlash by launching a loyalty rewards program that gives frequent buyers bonus product. Converts critics into advocates.",
              immediateEffects: {
                money: -10,
                time: -10,
                energy: -8,
                trust: 12,
                growth: 8,
                cash: -3000,
                customers: 10,
                satisfaction: 10,
                weeksRemaining: -1,
              },
              explanation:
                "Loyalty programs convert complainers into retained customers. The cost is real, but so is the relationship repair.",
              consequence:
                "Customers who join the loyalty program become your most vocal defenders. The program costs money but transforms the backlash into a retention asset.",
            },
            {
              id: "ignore-backlash",
              label: "Stay Silent and Weather It",
              description:
                "Don't respond publicly. Keep operating and hope the news cycle moves on.",
              immediateEffects: {
                money: 3,
                time: 3,
                energy: 3,
                trust: -20,
                growth: -10,
                customers: -15,
                satisfaction: -18,
                awareness: -5,
                weeksRemaining: -1,
              },
              explanation:
                "Silence in a trust crisis is read as guilt. It rarely works and usually makes things worse.",
              consequence:
                "The backlash compounds. Without a response, critics fill the void. Your ratings drop and customers begin switching to competitors. The silence is interpreted as indifference.",
            },
            {
              id: "restore-size",
              label: "Immediately Restore Original Package Size",
              description:
                "Take the margin hit and restore the original 12oz size. Make it a big announcement about putting customers first.",
              immediateEffects: {
                money: -12,
                time: -5,
                energy: -5,
                trust: 25,
                growth: 10,
                cash: -4000,
                customers: 12,
                satisfaction: 18,
                weeksRemaining: -1,
              },
              explanation:
                "Sometimes the right thing and the business thing are the same. Restoring trust has long-term value that outweighs short-term margin pain.",
              consequence:
                "Your announcement gets huge positive coverage. 'Company does the right thing' is a headline people love to share. Trust shoots back up and new customers come in specifically because of how you handled this.",
            },
          ];
        }

        if (hasInfluencer && !hasCheapSupplier) {
          return [
            {
              id: "scale-fulfillment",
              label: "Rush to Scale Fulfillment",
              description:
                "Your influencer campaign drove demand you didn't anticipate. Hire a 3PL fulfillment partner immediately to handle the order volume.",
              cost: "$7,000 setup + per-order fees",
              immediateEffects: {
                money: -15,
                time: -8,
                energy: -10,
                trust: 8,
                growth: 15,
                cash: -7000,
                customers: 20,
                satisfaction: 5,
                operationalQuality: 10,
                weeksRemaining: -1,
              },
              explanation:
                "Scaling fulfillment quickly is expensive but necessary when demand spikes. Failing to fulfill orders is a brand killer.",
              consequence:
                "The 3PL is operational within 5 days. Orders ship on time and your influencer customers have a great first experience. Expensive, but you didn't drop the ball when it mattered most.",
            },
            {
              id: "cap-orders",
              label: "Cap Orders and Manage Expectations",
              description:
                "Temporarily limit new orders and communicate transparently about shipping timelines. Protect quality over volume.",
              immediateEffects: {
                money: -3,
                time: -5,
                energy: -5,
                trust: 15,
                growth: 5,
                customers: -5,
                satisfaction: 10,
                weeksRemaining: -1,
              },
              explanation:
                "Managing expectations proactively is a trust-building move. Customers who know what to expect are more forgiving than customers who feel surprised.",
              consequence:
                "Some customers drop off when they see limited availability. But those who stick around receive their orders perfectly and become loyal advocates. 'Small batch, honest brand' becomes part of your identity.",
            },
            {
              id: "repost-content",
              label: "Double Down with More Influencer Partnerships",
              description:
                "Ride the momentum. Reach out to 5 more influencers while your content is hot and your credibility is high.",
              cost: "$8,000 in product + fees",
              immediateEffects: {
                money: -15,
                time: -12,
                energy: -15,
                trust: 5,
                growth: 25,
                cash: -7000,
                customers: 30,
                awareness: 25,
                weeksRemaining: -1,
              },
              explanation:
                "Momentum compounding is a real thing in influencer marketing. But more campaigns mean more operational pressure.",
              consequence:
                "The second wave of influencer campaigns is massive. Awareness goes through the roof. But fulfillment is straining under the demand and your team is exhausted. Growth is happening fast — almost too fast.",
            },
            {
              id: "collect-testimonials",
              label: "Capture Customer Testimonials for Social Proof",
              description:
                "Reach out to your best influencer-driven customers for UGC and reviews. Turn the momentum into durable brand assets.",
              immediateEffects: {
                money: -3,
                time: -8,
                energy: -6,
                trust: 12,
                growth: 8,
                customers: 8,
                satisfaction: 8,
                awareness: 10,
                weeksRemaining: -1,
              },
              explanation:
                "Social proof compounds over time. Testimonials and UGC keep working for you long after you collect them.",
              consequence:
                "You gather 40+ customer reviews and 20 pieces of UGC from your influencer wave. These become your most effective ads — authentic peer recommendations that outperform paid content every time.",
            },
          ];
        }

        if (hasCheapSupplier) {
          return [
            {
              id: "blend-beans",
              label: "Blend Old and New Beans",
              description:
                "Purchase a small batch of your premium Colombian beans and blend with the Vietnamese supply to restore the original flavor profile.",
              cost: "$4,000 in premium beans",
              immediateEffects: {
                money: -10,
                time: -8,
                energy: -6,
                trust: 12,
                growth: 5,
                cash: -4000,
                satisfaction: 12,
                operationalQuality: 10,
                weeksRemaining: -1,
              },
              explanation:
                "Blending is a classic quality control technique. It's more expensive than using just the cheaper beans but restores consistency.",
              consequence:
                "The blended product is nearly identical to your original recipe. Customers who noticed the difference are satisfied. Your roaster is happy. The cost is higher but it's the right call for the brand.",
            },
            {
              id: "rebrand-product",
              label: "Reposition as 'Craft + Value'",
              description:
                "Lean into the new price point. Update packaging and messaging to emphasize accessibility. Make the cheaper supply an intentional brand decision.",
              immediateEffects: {
                money: -8,
                time: -12,
                energy: -10,
                trust: 5,
                growth: 10,
                cash: -3000,
                customers: 10,
                awareness: 8,
                satisfaction: 5,
                weeksRemaining: -1,
              },
              explanation:
                "Brand pivots are risky but can open new markets. Reframing as accessible premium might attract new customer segments.",
              consequence:
                "The repositioning creates some confusion among early adopters but opens the door to a broader market. The 'craft value' messaging resonates with cost-conscious millennials. Not what you planned, but a viable path.",
            },
            {
              id: "return-original-supplier",
              label: "Return to Original Supplier",
              description:
                "Swallow your pride and go back to the Colombian supplier. Accept their terms and resume the original supply chain.",
              cost: "$5,000 reactivation + higher prices",
              immediateEffects: {
                money: -15,
                time: -10,
                energy: -8,
                trust: 18,
                growth: 5,
                cash: -5000,
                satisfaction: 15,
                operationalQuality: 15,
                weeksRemaining: -1,
              },
              explanation:
                "Sometimes the fastest path forward is admitting you made the wrong call. Returning to quality costs money but restores product integrity.",
              consequence:
                "Your original supplier takes you back, though they drive a harder bargain this time. The product returns to its original quality and customers who noticed the difference are relieved. Trust recovers faster than expected.",
            },
            {
              id: "direct-source",
              label: "Begin Direct Sourcing from Farms",
              description:
                "Cut out the middlemen entirely. Travel to Colombia to establish direct farm relationships. More expensive short-term but better long-term control.",
              cost: "$8,000 sourcing trip + setup",
              immediateEffects: {
                money: -18,
                time: -15,
                energy: -15,
                trust: 20,
                growth: 15,
                cash: -8000,
                satisfaction: 8,
                operationalQuality: 8,
                awareness: 12,
                weeksRemaining: -1,
              },
              delayedEffects: [
                {
                  roundIndex: 7,
                  effects: { money: 20, operationalQuality: 20, trust: 15, growth: 15 },
                  message:
                    "Your direct farm partnerships are an extraordinary brand story. 'From the farm we know by name' is becoming your most compelling marketing message.",
                },
              ],
              explanation:
                "Direct trade sourcing is the gold standard in specialty coffee. It costs more in the short term but builds an unassailable brand story and supply chain resilience.",
              consequence:
                "The sourcing trip is intense. Two weeks, three farms, dozens of cupping sessions. But you establish relationships that will define your brand for years. The story you can now tell is worth more than the money spent.",
            },
          ];
        }

        if (hasPremiumColdBrew && hasPremiumPricing) {
          return [
            {
              id: "expand-sku",
              label: "Launch a Second SKU",
              description:
                "Introduce a seasonal oat milk cold brew variant. Capture the dairy-alternative market while your momentum is strong.",
              cost: "$6,000 product development",
              immediateEffects: {
                money: -12,
                time: -12,
                energy: -10,
                trust: 5,
                growth: 18,
                cash: -6000,
                customers: 12,
                awareness: 15,
                operationalQuality: -5,
                weeksRemaining: -1,
              },
              explanation:
                "SKU expansion is a growth lever but adds operational complexity. The key question is whether you can handle the added complexity.",
              consequence:
                "The oat milk cold brew launches to strong initial demand. Instagrammable and on-trend. But managing two products simultaneously is harder than expected — quality control becomes more difficult.",
            },
            {
              id: "raise-price",
              label: "Raise Price Again",
              description:
                "Your premium cold brew at premium pricing is working. Push further — raise to $10.99 and own the ultra-premium tier.",
              immediateEffects: {
                money: 12,
                time: -3,
                energy: -3,
                trust: -8,
                growth: 8,
                customers: -8,
                satisfaction: -5,
                cash: 3000,
                weeksRemaining: -1,
              },
              delayedEffects: [
                {
                  roundIndex: 7,
                  effects: { money: 15, cash: 6000, trust: 8 },
                  message:
                    "The ultra-premium positioning is working. A luxury food editor featured you as 'the coffee for people who take their coffee seriously.' New customers are arriving.",
                },
              ],
              explanation:
                "Ultra-premium positioning is a valid strategy if your product quality and brand story can support it. The risk is pricing yourself out of the mainstream.",
              consequence:
                "The price increase triggers some customer grumbling, but your loyal base absorbs it. You're now in a tier by yourself — which is exactly the point. A niche brand at an ultra-premium price has its own kind of power.",
            },
            {
              id: "enter-foodservice",
              label: "Pitch Premium Restaurants and Hotels",
              description:
                "Target Michelin-starred restaurants and boutique hotels as premium foodservice accounts. High-value B2B deals.",
              cost: "$3,000 samples + sales effort",
              immediateEffects: {
                money: -8,
                time: -15,
                energy: -12,
                trust: 18,
                growth: 15,
                cash: -3000,
                customers: 5,
                revenue: 8000,
                awareness: 10,
                weeksRemaining: -1,
              },
              delayedEffects: [
                {
                  roundIndex: 7,
                  effects: { trust: 20, revenue: 12000, cash: 8000, customers: 10 },
                  message:
                    "Two high-end hotel restaurants have placed standing weekly orders. The B2B revenue stream is becoming your most reliable income source.",
                },
              ],
              explanation:
                "Foodservice accounts at premium establishments validate your brand story in a way consumers can see and experience directly.",
              consequence:
                "You land meetings with three notable restaurants. Two say yes. Being on menus at respected establishments gives your brand instant credibility that money can't buy.",
            },
            {
              id: "competitor-differentiation",
              label: "Lean Into Your Origin Story",
              description:
                "A well-funded competitor just entered your market. Respond by doubling down on your founder story and craft narrative to differentiate from the corporate entrant.",
              immediateEffects: {
                money: -5,
                time: -10,
                energy: -8,
                trust: 18,
                growth: 10,
                customers: 8,
                satisfaction: 12,
                awareness: 12,
                weeksRemaining: -1,
              },
              explanation:
                "Small brands can't outspend large competitors. But they can out-story them. Authenticity and founder narrative are advantages that can't be replicated.",
              consequence:
                "Your 'real people, real craft' narrative resonates strongly in contrast to the corporate competitor's polished ads. Customers who value authenticity become your loudest advocates. You're winning on values, not budget.",
            },
          ];
        }

        return [
          {
            id: "optimize-retention",
            label: "Launch a Customer Retention Program",
            description:
              "Build a subscription model. Offer existing customers 15% off with a monthly auto-ship. Lock in recurring revenue.",
            cost: "$2,000 platform setup",
            immediateEffects: {
              money: -6,
              time: -10,
              energy: -8,
              trust: 12,
              growth: 10,
              cash: -2000,
              customers: 10,
              satisfaction: 10,
              revenue: 3000,
              weeksRemaining: -1,
            },
            delayedEffects: [
              {
                roundIndex: 7,
                effects: { revenue: 5000, cash: 5000, trust: 8 },
                message:
                  "Your subscription base has grown to 45 subscribers. Monthly recurring revenue is now covering your operating costs.",
              },
            ],
            explanation:
              "Subscription models transform transactional customers into reliable recurring revenue. The unit economics improve dramatically with higher LTV.",
            consequence:
              "The subscription launch drives 38 signups in the first two weeks. Monthly recurring revenue begins to stabilize your cash flow. Each new subscriber is worth significantly more to you than a one-time buyer.",
          },
          {
            id: "expand-channel",
            label: "Expand to New Sales Channels",
            description:
              "Launch a direct-to-consumer website with optimized product pages. Add Amazon and specialty marketplaces to reach national customers.",
            cost: "$3,000 development + fees",
            immediateEffects: {
              money: -8,
              time: -12,
              energy: -10,
              trust: 5,
              growth: 15,
              cash: -3000,
              customers: 15,
              awareness: 15,
              weeksRemaining: -1,
            },
            explanation:
              "Multi-channel distribution reduces dependency on any single channel and expands total addressable reach.",
            consequence:
              "Your DTC website launches and immediately starts attracting national customers. Amazon takes its cut but the volume offsets the fees. You've broken out of your local market.",
          },
          {
            id: "invest-operations",
            label: "Invest in Operational Quality",
            description:
              "Hire a part-time operations manager. Standardize your production process and reduce waste. Build the backend infrastructure for scale.",
            cost: "$4,000/month",
            immediateEffects: {
              money: -10,
              time: 10,
              energy: 8,
              trust: 8,
              growth: 5,
              cash: -4000,
              satisfaction: 8,
              operationalQuality: 18,
              teamEnergy: 12,
              weeksRemaining: -1,
            },
            explanation:
              "Operational excellence creates the foundation for sustainable scale. Chaotic operations can't support growth.",
            consequence:
              "Your new ops manager introduces process improvements that reduce waste by 18% and free up your time to focus on sales and brand building. The infrastructure investment will pay dividends as you scale.",
          },
          {
            id: "hire-sales",
            label: "Hire a Part-Time Sales Rep",
            description:
              "Bring on a commission-based sales rep with existing distributor relationships. Pay 12% commission on new accounts.",
            cost: "12% commission on sales",
            immediateEffects: {
              money: -5,
              time: 12,
              energy: 10,
              trust: 8,
              growth: 12,
              customers: 15,
              revenue: 4000,
              cash: 2000,
              weeksRemaining: -1,
            },
            explanation:
              "A great sales rep with existing relationships can open doors that would take you months to open yourself. Commission-only structures align incentives.",
            consequence:
              "Your sales rep's existing relationships land three new retail accounts in her first two weeks. Her network is worth more than her commission rate. You're scaling distribution faster than you could alone.",
          },
        ];
      },
    },
    {
      id: "allocate-cash",
      week: 7,
      title: "Final Resource Allocation",
      situation:
        "You have $18,000 left in the bank and one week to go before your evaluation period ends. How you allocate this final capital will determine whether you end with momentum or on fumes. You can only choose one priority.",
      context:
        "This is the last major decision of your simulation. Your cash is limited and every dollar counts. Think carefully about which investment creates the most durable value.",
      choices: [
        {
          id: "increase-marketing",
          label: "All-In on Marketing",
          description:
            "Invest the remaining $12,000 in a final marketing push. Go wide with paid social and a PR outreach campaign. End with maximum awareness.",
          cost: "$12,000",
          immediateEffects: {
            money: -15,
            time: -8,
            energy: -12,
            trust: -3,
            growth: 20,
            cash: -12000,
            customers: 25,
            awareness: 25,
            weeksRemaining: -1,
          },
          traits: { risk: 0.6, growth: 0.8, speed: 0.6 },
          explanation:
            "A final marketing sprint can dramatically change your ending trajectory. But it consumes cash and energy that might be needed to operate.",
          consequence:
            "The final marketing push generates a surge of new customers and awareness. Your metrics end at peak visibility. The question is whether you have enough operational strength to convert this awareness into lasting business.",
        },
        {
          id: "improve-operations",
          label: "Invest in Operations",
          description:
            "Spend $8,000 on operational infrastructure — better inventory management software, a dedicated production day, and process documentation.",
          cost: "$8,000",
          immediateEffects: {
            money: -8,
            time: 15,
            energy: 10,
            trust: 8,
            growth: 8,
            cash: -8000,
            satisfaction: 10,
            operationalQuality: 20,
            teamEnergy: 15,
            weeksRemaining: -1,
          },
          traits: { caution: 0.6, longTerm: 0.7, analytical: 0.6 },
          explanation:
            "Operational investments don't make flashy headlines but create the foundation for durable scale. A business that runs smoothly can grow efficiently.",
          consequence:
            "Your operational systems are now genuinely good. Production is consistent, fulfillment is reliable, and you have documentation for future hires. Less exciting than a big marketing push, but you've built something that can scale.",
        },
        {
          id: "hire-help",
          label: "Hire a Part-Time Team Member",
          description:
            "Bring on a part-time marketing coordinator and an operations helper. Two people, 20 hours each per week. You stop being the bottleneck.",
          cost: "$6,000/month",
          immediateEffects: {
            money: -10,
            time: 20,
            energy: 18,
            trust: 12,
            growth: 10,
            cash: -6000,
            teamEnergy: 20,
            satisfaction: 8,
            weeksRemaining: -1,
          },
          delayedEffects: [
            {
              roundIndex: 8,
              effects: { time: 10, energy: 10, growth: 10 },
              message:
                "Your team is humming. The new hires are handling tasks you used to spend 20 hours a week on. You have capacity to think strategically again.",
            },
          ],
          traits: { people: 0.7, collaborative: 0.6, longTerm: 0.6 },
          explanation:
            "People are leverage. The right hires free you from operational tasks and let you focus on the decisions only you can make.",
          consequence:
            "Your team members hit the ground running. You immediately feel the weight lift. Tasks that used to take you a day take them an hour. You end the simulation with the most important resource of all: capacity.",
        },
        {
          id: "preserve-cash",
          label: "Preserve Cash for Runway",
          description:
            "Don't make any major investments. Hold the cash. Extend your runway and prove the business can operate efficiently with minimal spend.",
          immediateEffects: {
            money: 15,
            time: 8,
            energy: 10,
            trust: 5,
            growth: -5,
            cash: 2000,
            weeksRemaining: -1,
          },
          traits: { caution: 0.9, risk: 0.1, longTerm: 0.5 },
          explanation:
            "Cash preservation is a valid strategy when uncertainty is high. A longer runway means more time to find the right path.",
          consequence:
            "You end the simulation with $20,000 in the bank and a business that runs lean. Growth metrics are lower, but your financial runway is the longest of any path. Investors and partners often respect capital efficiency over growth at all costs.",
        },
      ],
    },
  ],
  resultRules: [
    {
      id: "thriving",
      label: "Category Leader",
      description:
        "You built something exceptional. Your brand has real traction, loyal customers, strong unit economics, and a clear path to scale. Investors would fund this. This is what success looks like in early-stage consumer brands.",
      condition: (state) =>
        state.money >= 70 &&
        state.trust >= 65 &&
        state.customers >= 50 &&
        state.satisfaction >= 70,
      priority: 1,
    },
    {
      id: "strong",
      label: "Promising Contender",
      description:
        "You built a real business. Revenue is growing, customers are satisfied, and the team is energized. A few missteps along the way, but the fundamentals are solid. You're in the game.",
      condition: (state) =>
        state.money >= 55 &&
        state.customers >= 35 &&
        state.satisfaction >= 60,
      priority: 2,
    },
    {
      id: "balanced",
      label: "Steady Operator",
      description:
        "You ran the business carefully and avoided major mistakes. Growth is slower than it could be, but you've built something real and sustainable. You prioritized stability over speed — a valid approach.",
      condition: (state) =>
        state.money >= 45 &&
        state.trust >= 50 &&
        state.cash >= 15000,
      priority: 3,
    },
    {
      id: "growth-focus",
      label: "Fast-Burning Rocket",
      description:
        "You chased growth aggressively and it showed — awareness is high, customers are excited, but your cash is burning fast and operations are strained. You'll need to raise capital or dramatically cut costs to survive.",
      condition: (state) =>
        state.growth >= 60 &&
        state.money <= 40,
      priority: 4,
    },
    {
      id: "trust-issues",
      label: "Trust Recovery Mode",
      description:
        "Some of your decisions damaged customer and supplier trust. The product is good, but the brand story has taken hits. Rebuilding trust is possible — it just takes time and consistent behavior.",
      condition: (state) =>
        state.trust <= 35 &&
        state.satisfaction <= 50,
      priority: 5,
    },
    {
      id: "cash-crisis",
      label: "Cash Crunch Survivor",
      description:
        "You made it, but just barely. The cash position is precarious and you'll need to find revenue or funding quickly. The business model is stressed but not dead. Triage and prioritize.",
      condition: (state) => state.cash <= 8000,
      priority: 6,
    },
    {
      id: "burnout",
      label: "Burned Out Founder",
      description:
        "You gave everything to this business — too much. Your energy and time reserves are depleted. The business might be alive, but you aren't thriving. Sustainable entrepreneurship requires protecting yourself too.",
      condition: (state) =>
        state.energy <= 30 &&
        state.time <= 30,
      priority: 7,
    },
    {
      id: "rebuilding",
      label: "Rebuilding from the Ground Up",
      description:
        "This wasn't the launch you envisioned. Multiple challenges converged and the metrics reflect it. But you learned things that only failure can teach. The next version of this business will be built on hard-earned wisdom.",
      condition: () => true,
      priority: 8,
    },
  ],
  scoring: {
    dimensions: [
      { key: "money", weight: 0.25 },
      { key: "growth", weight: 0.20 },
      { key: "trust", weight: 0.20 },
      { key: "satisfaction", weight: 0.20 },
      { key: "energy", weight: 0.15 },
    ],
  },
  visibleMetrics: [
    { label: "Cash Remaining", stateKey: "cash", format: "cash" },
    { label: "Customers", stateKey: "customers", format: "integer" },
    { label: "Satisfaction", stateKey: "satisfaction", format: "percent" },
    { label: "Brand Awareness", stateKey: "awareness", format: "percent" },
  ],
  resultCopy: {
    skillExplanations: {
      "Stakeholder Trust": "In a consumer brand, trust is your moat. You earned it by choosing quality and transparency over shortcuts. Customers who trust you spend more and complain less.",
      "Financial Management": "Coffee is a low-margin business. Your financial discipline kept you alive while competitors overspent on growth they couldn't sustain.",
      "Growth Strategy": "You found customers before you perfected operations. That growth creates opportunity — but watch what happens to quality when demand outpaces capacity.",
    },
    blindSpotExplanations: {
      "Time Allocation": "You took on too many complex initiatives simultaneously. In a physical product business, operational complexity compounds quickly.",
      "Financial Discipline": "Every dollar you spend on marketing you can't spend on product quality or operations. Coffee brands live and die on margin.",
    },
    replayFocus: "Try premium pricing with the cold brew product and a quieter city — Austin gives you room to build without burning cash.",
    suggestedNext: "startup-pivot",
  },
};