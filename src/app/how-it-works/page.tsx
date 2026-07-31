import Link from "next/link";
import { ArrowRight, Target, GitBranch, BarChart2, AlertTriangle } from "lucide-react";

const resources = [
  {
    name: "Money",
    color: "#22c55e",
    bg: "rgba(34,197,94,0.08)",
    icon: "💰",
    description:
      "Represents your financial runway, margins, and cash reserves. Every real business decision has a financial dimension — sometimes visible (a direct cost), sometimes hidden (an opportunity cost). In simulations, Money tracks the financial health of your decisions over time.",
    howItMoves:
      "Marketing spend, supplier costs, hiring, and operational investments reduce Money. Strong pricing strategy, customer growth, and revenue optimization improve it.",
  },
  {
    name: "Time",
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.08)",
    icon: "⏱️",
    description:
      "Time represents your capacity — how much bandwidth you and your team have to execute. Founders and leaders who spread themselves too thin make poor decisions and miss critical details. Time is the one resource you cannot buy back.",
    howItMoves:
      "Complex launches, multiple initiatives, and high-touch sales processes drain Time. Delegation, hiring, and operational efficiency restore it.",
  },
  {
    name: "Energy",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.08)",
    icon: "⚡",
    description:
      "Energy measures your team's (and your own) physical and motivational reserves. A burned-out team executes poorly, misses opportunities, and struggles to recover from setbacks. Sustainable entrepreneurship requires protecting Energy as carefully as Money.",
    howItMoves:
      "High-stakes launches, crises, and intensive campaigns drain Energy. Good outcomes, team wins, and operational stability restore it.",
  },
  {
    name: "Trust",
    color: "#a855f7",
    bg: "rgba(168,85,247,0.08)",
    icon: "🤝",
    description:
      "Trust captures your credibility with every stakeholder — customers, suppliers, partners, and employees. It's the most fragile resource in the simulation because it takes time to build and can be destroyed instantly by a single bad decision. High Trust gives you resilience; low Trust makes everything harder.",
    howItMoves:
      "Keeping promises, delivering quality, and transparent communication build Trust. Shrinkflation, product failures, and broken commitments destroy it.",
  },
  {
    name: "Growth",
    color: "#f43f5e",
    bg: "rgba(244,63,94,0.08)",
    icon: "📈",
    description:
      "Growth measures your momentum — market position, awareness trajectory, and expansion rate. High Growth creates opportunities and attracts resources. But Growth without operational support creates its own crises. The fastest path to failure is sometimes growing too fast.",
    howItMoves:
      "Marketing, influencer campaigns, and channel expansion drive Growth. Poor execution, low awareness, and bad product-market fit suppress it.",
  },
];

const faqs = [
  {
    question: "Are the simulations based on real scenarios?",
    answer:
      "Each scenario is inspired by patterns from hundreds of real business situations, but the specifics — names, numbers, companies, and characters — are entirely fictional. The decision dynamics and consequences are calibrated to reflect how these situations actually play out.",
  },
  {
    question: "Can I fail a simulation?",
    answer:
      "There is no 'fail' state in the traditional sense. Every simulation ends with an outcome — some are better than others, but even a poor outcome teaches something. The report tells you what you could do differently.",
  },
  {
    question: "How are scores calculated?",
    answer:
      "Scores are a weighted composite of your five resource scores, cash remaining, customer count, and satisfaction level. Different simulations weight these differently depending on what the scenario is fundamentally testing.",
  },
  {
    question: "Are the percentile rankings real?",
    answer:
      "Percentile rankings are generated algorithmically based on your score — they give you a relative benchmark but do not reflect actual player data. Decision Arcade is a solo learning tool, not a competitive platform.",
  },
  {
    question: "Why are some decisions locked until later rounds?",
    answer:
      "Some options only unlock based on your previous choices — a realistic simulation of how real opportunities work. If you chose an influencer campaign in round 4, you're dealing with different opportunities and problems in round 6 than if you'd chosen sampling events.",
  },
  {
    question: "Is my data saved anywhere?",
    answer:
      "All results and progress are stored locally in your browser's localStorage. Nothing is sent to any server. Clearing browser data will erase your history.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-16">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-black mb-4" style={{ color: "var(--foreground)" }}>
          How Decision Arcade Works
        </h1>
        <p className="text-lg leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
          Decision Arcade is a decision-making simulator. You step into a real-world scenario, face a series of difficult choices, and watch the consequences unfold over time. There are no lectures, no multiple choice questions with obvious answers, and no certificate at the end. There is only the scenario, your decisions, and the results.
        </p>
      </div>

      {/* Step-by-step */}
      <div>
        <h2 className="text-2xl font-black mb-6" style={{ color: "var(--foreground)" }}>
          The Simulation Flow
        </h2>
        <div className="space-y-4">
          {[
            {
              icon: Target,
              step: "Step 1",
              title: "Choose a Scenario",
              desc: "Pick from a library of simulations spanning business, career, finance, leadership, and more. Each scenario comes with a difficulty rating, estimated time, and a brief description of the situation you're walking into.",
            },
            {
              icon: GitBranch,
              step: "Step 2",
              title: "Face a Series of Decisions",
              desc: "Each simulation has 5–8 decision points — real-world moments where you must choose a path. Decisions are not multiple choice quizzes. They're genuine trade-offs: each option has costs, benefits, and downstream consequences that aren't always obvious.",
            },
            {
              icon: AlertTriangle,
              step: "Step 3",
              title: "Watch Consequences Unfold",
              desc: "Some consequences are immediate — you see them right after your choice. Others are delayed, surfacing two or three rounds later. Your Week 4 marketing decision affects what opportunities are available in Week 6. Just like real life.",
            },
            {
              icon: BarChart2,
              step: "Step 4",
              title: "Get Your Full Report",
              desc: "At the end, you receive a detailed analysis covering your final resource scores, outcome label, key metrics, decision personality type, strongest skill, blind spot, best decision, and biggest mistake. This is where the learning happens.",
            },
          ].map(({ icon: Icon, step, title, desc }) => (
            <div
              key={step}
              className="flex items-start gap-5 p-5 rounded-xl"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(232,164,39,0.12)" }}
              >
                <Icon className="w-6 h-6" style={{ color: "var(--accent)" }} />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "var(--accent)" }}>
                  {step}
                </div>
                <h3 className="font-bold mb-1" style={{ color: "var(--foreground)" }}>
                  {title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resources */}
      <div>
        <h2 className="text-2xl font-black mb-2" style={{ color: "var(--foreground)" }}>
          The 5 Resource Dimensions
        </h2>
        <p className="text-base mb-6" style={{ color: "var(--muted-foreground)" }}>
          Every decision you make affects some combination of these five resources. The art of good decision-making is understanding which trade-offs are worth making.
        </p>
        <div className="space-y-4">
          {resources.map((r) => (
            <div
              key={r.name}
              className="rounded-xl p-5"
              style={{ background: r.bg, border: `1px solid ${r.color}30` }}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{r.icon}</span>
                <h3 className="font-bold text-lg" style={{ color: r.color }}>
                  {r.name}
                </h3>
              </div>
              <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--foreground)" }}>
                {r.description}
              </p>
              <div
                className="rounded-lg p-3"
                style={{ background: "var(--card)" }}
              >
                <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>
                  How It Moves:{" "}
                </span>
                <span className="text-xs leading-relaxed" style={{ color: "var(--foreground)" }}>
                  {r.howItMoves}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div>
        <h2 className="text-2xl font-black mb-6" style={{ color: "var(--foreground)" }}>
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-xl p-5"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              <h3 className="font-bold mb-2" style={{ color: "var(--foreground)" }}>
                {faq.question}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div
        className="rounded-xl p-5"
        style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.25)" }}
      >
        <h3 className="font-bold mb-2" style={{ color: "var(--accent)" }}>
          A Note on Realism
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
          Decision Arcade scenarios are inspired by real business patterns but are simplified for educational clarity. Real business decisions are more complex, involve more stakeholders, and have more ambiguous outcomes than any simulation can capture. Use this as a thinking tool, not a prediction engine. The goal is to build decision-making intuition — not to provide financial or business advice.
        </p>
      </div>

      {/* CTA */}
      <div className="text-center">
        <h2 className="text-2xl font-black mb-3" style={{ color: "var(--foreground)" }}>
          Ready to Try It?
        </h2>
        <p className="text-base mb-6" style={{ color: "var(--muted-foreground)" }}>
          The Coffee Brand Launch simulation is the best place to start. 35 minutes, 7 decisions, and a complete report at the end.
        </p>
        <Link
          href="/simulate/coffee-brand"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
          style={{ background: "var(--accent)" }}
        >
          Start Coffee Brand Launch
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
