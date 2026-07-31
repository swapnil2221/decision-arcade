import type { Simulation } from "@/lib/engine/types";

export const investPortfolioSimulation: Simulation = {
  id: "invest-portfolio",
  title: "Build an Investment Portfolio",
  category: "Finance",
  description:
    "You inherit $100k and have 12 months to allocate it. Markets are volatile, inflation is running hot, and everyone has a different opinion about where the world is going.",
  longDescription:
    "Make a series of asset allocation decisions across equities, bonds, real estate, and alternatives as market conditions shift around you. This isn't about picking stocks — it's about understanding risk tolerance, diversification, and how your decisions affect your financial outcomes under different scenarios.",
  duration: "30 min",
  difficulty: "Medium",
  decisions: 6,
  initialState: {
    money: 80,
    time: 70,
    energy: 80,
    trust: 60,
    growth: 15,
    cash: 100000,
    revenue: 0,
    costs: 0,
    customers: 0,
    satisfaction: 70,
    awareness: 20,
    teamEnergy: 80,
    operationalQuality: 70,
    weeksRemaining: 12,
  },
  rounds: [
    {
      id: "initial-allocation",
      week: 1,
      title: "Initial Allocation",
      situation:
        "You've just received $100k. The market is at all-time highs with mixed economic signals. Where do you put the money first?",
      context:
        "Asset allocation is the most important investment decision you'll make. Studies consistently show it explains over 90% of long-term portfolio performance. Your mix here shapes everything that follows.",
      choices: [
        {
          id: "diversified-portfolio",
          label: "60% stocks / 30% bonds / 10% cash",
          description:
            "A classic balanced portfolio: broad equity exposure, bond stability, and a cash buffer for opportunities.",
          immediateEffects: { money: 5, growth: 10, trust: 8, cash: -60000, satisfaction: 5 },
          delayedEffects: [
            {
              roundIndex: 2,
              effects: { money: 5, growth: 5 },
              message:
                "Your diversified approach cushions the market volatility event. Bonds held their value while equities dipped.",
            },
          ],
          traits: { caution: 0.7, analytical: 0.7, longTerm: 0.7 },
          explanation:
            "Diversification doesn't maximize returns — it maximizes risk-adjusted returns. Over 30-year periods, balanced portfolios beat concentrated ones 80% of the time.",
          consequence:
            "You allocate across a total market index, a bond fund, and keep $10k in a high-yield savings account. Simple, defensible, and you can sleep at night.",
        },
        {
          id: "heavy-equities",
          label: "90% stocks / 10% bonds — growth-oriented",
          description:
            "You're young and have time to ride out volatility. Maximize equity exposure for long-term growth.",
          immediateEffects: { growth: 18, money: 3, cash: -85000, trust: -3, satisfaction: -5 },
          traits: { risk: 0.7, growth: 0.8, longTerm: 0.6 },
          explanation:
            "Higher equity allocation does produce higher long-term returns — but only if you don't sell during downturns. Behavioral risk is real.",
          consequence:
            "Your portfolio is in high-growth territory from day one. You feel good about it until the first market correction.",
        },
        {
          id: "real-estate-heavy",
          label: "50% real estate investment trusts / 30% stocks / 20% bonds",
          description:
            "Lean into inflation-resistant real assets. REITs provide income and inflation hedge.",
          immediateEffects: { money: 8, growth: 8, trust: 5, cash: -70000, satisfaction: 8, awareness: 5 },
          traits: { caution: 0.5, longTerm: 0.7, analytical: 0.6 },
          explanation:
            "REITs perform well in inflationary environments and provide income. They add real estate exposure without the illiquidity of owning property.",
          consequence:
            "Your REIT allocation pays quarterly dividends from month one. The income feels good even when the market moves against you.",
        },
        {
          id: "wait-and-see",
          label: "Keep $70k in cash, deploy gradually over 6 months",
          description:
            "Dollar-cost average into the market. Don't try to time it — but don't go all in at the top either.",
          immediateEffects: { money: 3, trust: 5, energy: 5, growth: -5, satisfaction: 3 },
          traits: { caution: 0.8, analytical: 0.5, risk: 0.2 },
          explanation:
            "Dollar-cost averaging reduces timing risk but also reduces expected returns — you earn nothing on the cash waiting to be deployed.",
          consequence:
            "You feel protected. If the market drops, you'll buy cheaper. If it rises, you'll miss some gains. The psychological comfort is real.",
        },
      ],
    },
    {
      id: "market-volatility",
      week: 3,
      title: "Market Volatility Event",
      situation:
        "The Fed announces unexpected rate increases. The S&P 500 drops 12% in two weeks. Your portfolio is down $8,000 from its peak. What do you do?",
      context:
        "Market corrections are certain. The uncertainty is when and how severe. Your response to volatility defines your investor identity — and your actual returns.",
      choices: [
        {
          id: "buy-the-dip",
          label: "Buy the dip — deploy your cash reserve",
          description:
            "Use your cash allocation to buy equities at lower prices. This is what downturns are for.",
          immediateEffects: { growth: 12, money: -5, cash: -10000, trust: -3, energy: -3 },
          delayedEffects: [
            {
              roundIndex: 3,
              effects: { money: 8, growth: 5, cash: 5000 },
              message:
                "Markets recovered. Your dip-buying position is up 15% three months later. The discipline paid off.",
            },
          ],
          traits: { risk: 0.7, growth: 0.8, assertiveness: 0.6 },
          explanation:
            "Buying during corrections is correct in theory and extremely difficult in practice. Investors who do it consistently outperform those who don't.",
          consequence:
            "You buy into the fear. It feels wrong in the moment. Three months later it's your best decision of the year.",
        },
        {
          id: "hold-steady",
          label: "Do nothing — hold your current allocation",
          description:
            "Your allocation was right before the drop. It's still right. Don't let short-term volatility change a long-term strategy.",
          immediateEffects: { trust: 8, energy: 5, money: 3, growth: -3 },
          traits: { caution: 0.7, longTerm: 0.7, analytical: 0.5 },
          explanation:
            "The average equity investor underperforms the market by 1.5% annually due to poor timing decisions. The best move is often no move.",
          consequence:
            "You watch the portfolio decline with discipline. You don't sell. Two months later, markets recover and your patient non-action was exactly right.",
        },
        {
          id: "reduce-risk",
          label: "Shift 20% from equities to bonds",
          description:
            "Reduce your equity exposure while markets are volatile. Protect what you have.",
          immediateEffects: { money: 5, trust: 3, growth: -8, satisfaction: 5 },
          traits: { caution: 0.8, risk: 0.1, longTerm: 0.4 },
          explanation:
            "Reducing risk during volatility feels prudent but locks in losses and means you miss the recovery. It's one of the most common and costly investor mistakes.",
          consequence:
            "You feel better for three weeks. Then markets recover and your reduced equity exposure means you recover more slowly than the index.",
        },
        {
          id: "panic-sell",
          label: "Move to 80% cash until things stabilize",
          description:
            "Better to be safe. Get to cash and wait for clear skies before reinvesting.",
          immediateEffects: { money: -8, trust: -5, growth: -12, satisfaction: -5, cash: 30000 },
          traits: { risk: 0.3, caution: 0.2, speed: 0.8 },
          explanation:
            "Market timing requires two correct decisions: when to sell and when to buy back. Almost no investor gets both right consistently.",
          consequence:
            "You sell. You feel relief. Then markets reverse sharply and you watch a full recovery happen without you. You buy back in at a higher price.",
        },
      ],
    },
    {
      id: "rebalancing",
      week: 5,
      title: "Rebalancing Decision",
      situation:
        "Six months in. Your equities have outperformed: stocks are now 75% of your portfolio when you targeted 60%. Do you rebalance?",
      context:
        "Rebalancing means selling winners to buy laggards. It feels wrong. That's exactly why most investors don't do it consistently — and why those who do consistently outperform.",
      choices: [
        {
          id: "rebalance-now",
          label: "Rebalance to your original targets",
          description:
            "Sell enough equities to bring back to 60% and buy bonds with the proceeds.",
          immediateEffects: { trust: 8, growth: -3, money: 5, operationalQuality: 8, satisfaction: 3 },
          traits: { analytical: 0.8, caution: 0.6, longTerm: 0.7 },
          explanation:
            "Systematic rebalancing forces you to sell high and buy low automatically — the opposite of what emotions tell you to do.",
          consequence:
            "You rebalance despite your equities running hot. Selling winners feels wrong. But you've locked in gains and reduced concentration risk.",
        },
        {
          id: "let-winners-run",
          label: "Let the winners run — don't sell what's working",
          description:
            "Your equity thesis is playing out. Don't interrupt compounding by selling into the gains.",
          immediateEffects: { growth: 8, money: 3, trust: -3, operationalQuality: -5 },
          delayedEffects: [
            {
              roundIndex: 4,
              effects: { money: -5, growth: -5 },
              message:
                "Your overweight equities took the brunt of a sector rotation. The lack of rebalancing amplified the loss.",
            },
          ],
          traits: { risk: 0.6, growth: 0.7, longTerm: 0.5 },
          explanation:
            "Letting winners run increases concentration risk. The stocks that drove your gains are now a larger percent of a more fragile portfolio.",
          consequence:
            "Your portfolio is increasingly concentrated in the sectors that ran up. It feels great — until it doesn't.",
        },
        {
          id: "partial-rebalance",
          label: "Partially rebalance — sell half the overallocation",
          description:
            "Take some gains but don't fully disrupt a portfolio that's working.",
          immediateEffects: { money: 5, growth: 3, trust: 5, operationalQuality: 5 },
          traits: { caution: 0.6, analytical: 0.6, longTerm: 0.5 },
          explanation:
            "Partial rebalancing is a reasonable compromise between systematic discipline and trend-following. It reduces concentration without fully fighting momentum.",
          consequence:
            "You split the difference. Your portfolio is less concentrated but still overweight equities. It's a defensible position you can explain to yourself.",
        },
        {
          id: "add-new-funds",
          label: "Don't rebalance — add new funds to bring proportions back",
          description:
            "Instead of selling, invest new savings into bonds to bring the portfolio back to target.",
          immediateEffects: { money: -3, trust: 5, growth: 5, cash: -8000, operationalQuality: 3 },
          traits: { growth: 0.7, risk: 0.5, longTerm: 0.6 },
          explanation:
            "Rebalancing with new funds avoids tax events and preserves equity positions — but requires capital you may not have.",
          consequence:
            "You put another $8k into bonds without selling. Portfolio proportions improve. You paid no taxes on gains. Smart if you have the cash.",
        },
      ],
    },
    {
      id: "opportunity-alternative",
      week: 7,
      title: "Alternative Asset Opportunity",
      situation:
        "A trusted friend is raising a round for their seed-stage startup. They want $10k at a $2M valuation. Separately, a crypto ETF just launched. Do you add alternatives to your portfolio?",
      context:
        "Alternative assets can improve diversification but add complexity and illiquidity. The question is never 'is this a good investment?' — it's 'is this right for my portfolio at this stage?'",
      choices: [
        {
          id: "invest-startup",
          label: "Put $10k into the startup",
          description:
            "Your friend is a strong founder with a proven track record. Seed stage is the highest potential — and you can afford to lose $10k.",
          immediateEffects: { growth: 10, trust: 5, cash: -10000, money: -5, satisfaction: 5 },
          delayedEffects: [
            {
              roundIndex: 5,
              effects: { growth: 5 },
              message:
                "The startup closed their Series A at a $12M valuation. Your $10k is theoretically worth $60k — but it's still illiquid.",
            },
          ],
          traits: { risk: 0.8, growth: 0.8, assertiveness: 0.6 },
          explanation:
            "Seed-stage startup investments have a 90% failure rate and a 10-year liquidity horizon. The expected value can be positive — but only with a diversified approach and high risk tolerance.",
          consequence:
            "You write the check. The startup is making progress. You have no idea what it's worth, and you won't for years. But you believe in the founder.",
        },
        {
          id: "add-crypto-etf",
          label: "Allocate 5% to a crypto ETF",
          description:
            "A regulated ETF gives you crypto exposure without custody complexity. 5% allocation limits downside.",
          immediateEffects: { growth: 8, money: -3, trust: -3, satisfaction: 3, cash: -5000 },
          traits: { risk: 0.8, growth: 0.7, speed: 0.6 },
          explanation:
            "A small crypto allocation adds volatility but may improve risk-adjusted returns through low correlation with traditional assets — the evidence is still developing.",
          consequence:
            "The ETF is volatile from day one. It's up 30% one month and down 25% the next. Your 5% position swings but doesn't move the portfolio meaningfully.",
        },
        {
          id: "skip-alternatives",
          label: "Skip both — stay with traditional assets",
          description:
            "Your portfolio is working. Don't add complexity with illiquid or speculative positions.",
          immediateEffects: { trust: 8, money: 5, satisfaction: 5, growth: -5 },
          traits: { caution: 0.8, analytical: 0.6, longTerm: 0.5 },
          explanation:
            "Simplicity is an investment strategy. Many sophisticated investors do better by adding fewer, not more, asset types.",
          consequence:
            "You pass on both. Your friend's startup is making progress and you watch from the sideline. Your traditional portfolio is doing fine. No regrets.",
        },
        {
          id: "both-alternatives",
          label: "Do both — $5k startup, 3% crypto ETF",
          description:
            "Diversify your alternative exposure. Small positions in both limits the downside of either going to zero.",
          immediateEffects: { growth: 12, money: -8, trust: 3, cash: -8000, satisfaction: 5 },
          traits: { risk: 0.9, growth: 0.9, assertiveness: 0.7 },
          explanation:
            "Diversifying even within alternatives reduces concentration risk. Two small positions are less dangerous than one larger one.",
          consequence:
            "You have exposure to both. They're both volatile but each represents a small enough position that you're more curious than anxious.",
        },
      ],
    },
    {
      id: "tax-harvesting",
      week: 9,
      title: "Tax-Loss Harvesting",
      situation:
        "Year-end approaching. Your bond fund is down 4% from cost basis — a $3,200 unrealized loss. Your equities are up significantly. Do you harvest the bond losses?",
      context:
        "Tax-loss harvesting is one of the few free lunches in investing. Done correctly, it reduces your tax bill without changing your investment exposure.",
      choices: [
        {
          id: "harvest-losses",
          label: "Harvest the bond losses and reinvest in a similar fund",
          description:
            "Sell the bond fund, realize the $3,200 loss for tax purposes, and immediately buy a similar (but not identical) bond fund to maintain exposure.",
          immediateEffects: { money: 8, trust: 8, growth: 3, operationalQuality: 8, satisfaction: 5 },
          traits: { analytical: 0.9, caution: 0.6, longTerm: 0.7 },
          explanation:
            "Tax-loss harvesting at the right scale can add 0.3–0.5% annual return over time. It's one of the most underused tools available to retail investors.",
          consequence:
            "You execute the harvest cleanly. The $3,200 loss offsets capital gains. You immediately reinvest in a similar fund so your allocation doesn't change.",
        },
        {
          id: "ignore-harvesting",
          label: "Don't bother — it's not worth the complexity",
          description:
            "Tax optimization adds complexity and transaction costs. Keep it simple.",
          immediateEffects: { time: 5, energy: 5, money: -3, growth: -3 },
          traits: { caution: 0.4, speed: 0.5, analytical: 0.2 },
          explanation:
            "Simplicity has value. Tax harvesting at small scales may not be worth the attention — but at $100k+, the math usually favors action.",
          consequence:
            "You skip it. At year end, you pay slightly more in taxes. It's not catastrophic but it was a free optimization you chose not to take.",
        },
        {
          id: "consult-advisor",
          label: "Talk to a tax advisor before acting",
          description:
            "Tax situations are personal. Get professional advice before executing any tax strategy.",
          immediateEffects: { trust: 8, time: -5, energy: -3, money: 5, operationalQuality: 5 },
          traits: { collaborative: 0.8, caution: 0.6, analytical: 0.5 },
          explanation:
            "Tax advisors cost money but often save more than they charge. For a $100k portfolio with meaningful gains, professional guidance is usually worth the fee.",
          consequence:
            "The advisor catches a wash-sale rule issue in your plan. Without this call, your harvest would have been disallowed. You save the $3,200 deduction.",
        },
        {
          id: "accelerate-harvesting",
          label: "Harvest all positions with unrealized losses across the portfolio",
          description:
            "Review every position and harvest any loss, not just the bond fund.",
          immediateEffects: { money: 10, time: -8, energy: -8, growth: 3, operationalQuality: 5, trust: 3 },
          traits: { analytical: 0.8, assertiveness: 0.6, longTerm: 0.6 },
          explanation:
            "Systematic harvesting across the whole portfolio maximizes the tax benefit — but requires discipline to avoid wash sales and maintain target allocation.",
          consequence:
            "You identify $5,800 in total harvestable losses. The tax saving at your bracket is real. But the process takes two full days and creates tracking complexity.",
        },
      ],
    },
    {
      id: "final-review",
      week: 12,
      title: "Year-End Portfolio Review",
      situation:
        "Twelve months in. Your portfolio has grown but market conditions are shifting. How do you position for the next 12 months?",
      context:
        "Year-end portfolio reviews are the moment investors either anchor to what happened last year or focus on what's likely to happen next. Recency bias is real and costly.",
      choices: [
        {
          id: "stay-course",
          label: "Stay with your current allocation — it's working",
          description:
            "Your strategy has served you well. Don't change what's working based on short-term speculation.",
          immediateEffects: { money: 8, trust: 10, growth: 5, satisfaction: 8 },
          traits: { caution: 0.7, longTerm: 0.7, analytical: 0.6 },
          explanation:
            "Investment policy consistency is one of the highest-correlated predictors of long-term performance. Changing strategy is expensive.",
          consequence:
            "You resist the urge to chase last year's winners. Your portfolio continues on its trajectory, uninterrupted.",
        },
        {
          id: "increase-defensive",
          label: "Shift 15% to more defensive assets ahead of uncertainty",
          description:
            "Move more into dividend stocks, inflation-protected bonds, and real assets before volatility returns.",
          immediateEffects: { money: 5, trust: 5, growth: -5, satisfaction: 5, operationalQuality: 8 },
          traits: { caution: 0.8, risk: 0.1, longTerm: 0.5 },
          explanation:
            "Defensive tilting can reduce drawdown but usually reduces returns over long periods. It works if the predicted downturn materializes — and costs you if it doesn't.",
          consequence:
            "You reduce risk. If the predicted volatility materializes, you'll be glad. If it doesn't, you'll have left returns on the table.",
        },
        {
          id: "increase-international",
          label: "Add 20% international equity exposure",
          description:
            "Domestic markets have outperformed for a decade. Diversifying globally reduces concentration risk.",
          immediateEffects: { growth: 10, trust: 3, money: 3, satisfaction: 3, awareness: 5 },
          delayedEffects: [
            {
              roundIndex: 6,
              effects: { growth: 5, money: 3 },
              message:
                "International markets outperformed domestic by 4% this year. The diversification paid off.",
            },
          ],
          traits: { growth: 0.6, risk: 0.5, analytical: 0.6 },
          explanation:
            "International diversification adds currency risk but reduces single-market concentration. Over long horizons, global diversification improves Sharpe ratios.",
          consequence:
            "You add international exposure. Your portfolio now has geographic diversification to complement asset class diversification.",
        },
        {
          id: "take-profits",
          label: "Take profits and reduce portfolio by 20% for a major purchase",
          description:
            "You had a good year. Take some gains and fund a goal you've been deferring — a down payment, travel fund, or emergency buffer.",
          immediateEffects: { money: 10, satisfaction: 12, growth: -8, cash: 20000, trust: 5 },
          traits: { caution: 0.6, assertiveness: 0.5, analytical: 0.6 },
          explanation:
            "Investing is a means to an end. Taking profits for real goals isn't bad financial behavior — it's the point of the exercise.",
          consequence:
            "You liquidate $20k for a meaningful life goal. The portfolio is smaller but the investment in your actual life is real. No spreadsheet captures that value.",
        },
      ],
    },
  ],
  resultRules: [
    {
      id: "wealth-builder",
      label: "Wealth Builder",
      description:
        "You made disciplined decisions under uncertainty and came out with a portfolio that's positioned for long-term wealth creation. That's the goal.",
      condition: (s) => s.money >= 75 && s.growth >= 55,
      priority: 1,
    },
    {
      id: "conservative-win",
      label: "Conservative Win",
      description:
        "You played it safe and still won. Not every investor needs to take maximum risk. Capital preservation with steady growth is a perfectly valid strategy.",
      condition: (s) => s.money >= 80 && s.growth >= 40,
      priority: 2,
    },
    {
      id: "opportunity-seized",
      label: "Opportunity Seized",
      description:
        "You found growth where others didn't look and captured meaningful returns. Risk tolerance, when calibrated correctly, creates real wealth.",
      condition: (s) => s.growth >= 60,
      priority: 3,
    },
    {
      id: "portfolio-established",
      label: "Portfolio Established",
      description:
        "You built a real investment practice over 12 months. The habits you developed are worth more than the returns you generated.",
      condition: (s) => s.money >= 60 && s.trust >= 55,
      priority: 4,
    },
    {
      id: "analysis-paralysis",
      label: "Analysis Paralysis",
      description:
        "You thought about it more than you acted on it. A good enough strategy executed early beats a perfect strategy executed late.",
      condition: (s) => s.time < 40 && s.growth < 30,
      priority: 5,
    },
    {
      id: "risk-backfire",
      label: "Risk Backfire",
      description:
        "The bets didn't pay off. Risk is asymmetric — losses hurt more than equivalent gains feel good. Position sizing discipline matters more than picking the right assets.",
      condition: (s) => s.money < 45,
      priority: 6,
    },
    {
      id: "default",
      label: "Portfolio Established",
      description:
        "You navigated 12 months of markets and came out the other side. That's more than most people do.",
      condition: () => true,
      priority: 7,
    },
  ],
  scoring: {
    dimensions: [
      { key: "money", weight: 0.50 },
      { key: "growth", weight: 0.30 },
      { key: "time", weight: 0.20 },
    ],
  },
  visibleMetrics: [
    { label: "Portfolio Health", stateKey: "money", format: "score" },
    { label: "Portfolio Growth", stateKey: "growth", format: "score" },
    { label: "Cash", stateKey: "cash", format: "cash" },
    { label: "Confidence", stateKey: "trust", format: "score" },
  ],
};