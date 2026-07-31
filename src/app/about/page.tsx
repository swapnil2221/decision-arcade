import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-16">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "var(--accent)" }}
          >
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg" style={{ color: "var(--foreground)" }}>
            Decision Arcade
          </span>
        </div>
        <h1 className="text-4xl font-black mb-4" style={{ color: "var(--foreground)" }}>
          About This Project
        </h1>
        <p className="text-lg leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
          Decision Arcade exists because most business education confuses knowing about decisions with getting better at making them.
        </p>
      </div>

      {/* Mission */}
      <div>
        <h2 className="text-2xl font-black mb-4" style={{ color: "var(--foreground)" }}>
          The Problem with Business Education
        </h2>
        <div className="space-y-4 text-base leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
          <p>
            Business schools teach frameworks. YouTube teaches tactics. Podcasts teach inspiration. But none of these teach the thing that actually determines outcomes: how you make decisions under pressure, with incomplete information, when every option has real trade-offs.
          </p>
          <p>
            You cannot read your way to good judgment. You have to practice it. The problem is that practicing real business decisions is expensive — the stakes are high, the learning cycle is slow, and the feedback is often ambiguous.
          </p>
          <p>
            Decision Arcade compresses that learning cycle. It puts you inside real scenarios, forces you to make real choices, and shows you the consequences — not as a case study you read about after the fact, but as a situation you experienced and decided your way through.
          </p>
        </div>
      </div>

      {/* What we believe */}
      <div>
        <h2 className="text-2xl font-black mb-6" style={{ color: "var(--foreground)" }}>
          What We Believe
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: "Experience over information",
              desc: "You learn more from making one difficult decision in a simulation than from reading 10 case studies about similar situations. Active learning beats passive consumption.",
              color: "#E8A427",
            },
            {
              title: "Failure teaches what success can't",
              desc: "The simulations are designed so that 'bad' outcomes are still rich learning experiences. Seeing what happens when you over-spend on marketing or destroy supplier trust is often more valuable than the perfect playthrough.",
              color: "#3b82f6",
            },
            {
              title: "Context changes everything",
              desc: "The right choice in one context is often wrong in another. Decision Arcade exposes you to multiple contexts — different industries, roles, resource levels, and stakeholder dynamics — so you develop situational judgment, not just rules.",
              color: "#22c55e",
            },
            {
              title: "Reflection creates learning",
              desc: "The final report isn't a grade. It's a mirror. The goal is to understand your decision-making patterns — what you optimize for instinctively, where you have blind spots, and what your risk tolerance looks like in practice.",
              color: "#a855f7",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl p-5"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              <div
                className="w-1 h-8 rounded-full mb-3"
                style={{ background: item.color }}
              />
              <h3 className="font-bold mb-2" style={{ color: "var(--foreground)" }}>
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Who it's for */}
      <div>
        <h2 className="text-2xl font-black mb-6" style={{ color: "var(--foreground)" }}>
          Who Decision Arcade Is For
        </h2>
        <div className="space-y-3">
          {[
            {
              role: "Aspiring Entrepreneurs",
              desc: "Founders and future founders who want to understand the real decisions behind building a business — before they're making them with actual money and livelihoods on the line.",
            },
            {
              role: "Early-Career Professionals",
              desc: "People building careers who want to develop strategic thinking, leadership intuition, and the ability to navigate ambiguous situations before they're in senior roles.",
            },
            {
              role: "Business Students",
              desc: "Students who want to go beyond case studies and actually practice the decision-making that business school talks about but rarely simulates.",
            },
            {
              role: "Experienced Leaders",
              desc: "Practitioners who want to stress-test their judgment, explore scenarios they haven't faced, or simply reflect on their decision-making patterns in a low-stakes environment.",
            },
            {
              role: "Anyone Curious",
              desc: "People who have wondered 'what would I do?' about a business situation — a supplier crisis, a tough hire, a pricing decision, a negotiation — and want to find out.",
            },
          ].map((item) => (
            <div
              key={item.role}
              className="flex items-start gap-4 p-4 rounded-xl"
              style={{ background: "var(--muted)" }}
            >
              <div
                className="w-2 h-2 rounded-full flex-shrink-0 mt-2"
                style={{ background: "var(--accent)" }}
              />
              <div>
                <h3 className="font-semibold mb-1" style={{ color: "var(--foreground)" }}>
                  {item.role}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div
        className="rounded-xl p-5"
        style={{ background: "var(--card)", border: "1px solid var(--border)" }}
      >
        <h3 className="font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Disclaimer
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
          Decision Arcade is a simulation tool for educational and entertainment purposes only. All scenarios, characters, companies, financial figures, and outcomes are entirely fictional. Nothing in this application constitutes financial, legal, or business advice. Simulated outcomes do not predict or guarantee real-world results. The goal is to build intuition and prompt reflection — not to replace professional judgment or domain expertise.
        </p>
      </div>

      {/* CTA */}
      <div
        className="rounded-2xl p-8 text-center"
        style={{
          background: "linear-gradient(135deg, rgba(232,164,39,0.1), rgba(59,130,246,0.05))",
          border: "1px solid var(--border)",
        }}
      >
        <h2 className="text-2xl font-black mb-3" style={{ color: "var(--foreground)" }}>
          Start with the Coffee Brand
        </h2>
        <p className="text-base mb-6" style={{ color: "var(--muted-foreground)" }}>
          The Coffee Brand Launch simulation is the flagship scenario — 7 decisions, 35 minutes, and a complete report. It's the best way to understand what Decision Arcade is about.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            href="/simulate/coffee-brand"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
            style={{ background: "var(--accent)" }}
          >
            Play Now
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/simulations"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-opacity hover:opacity-80"
            style={{
              background: "var(--card)",
              color: "var(--foreground)",
              border: "1px solid var(--border)",
            }}
          >
            Browse All Scenarios
          </Link>
        </div>
      </div>
    </div>
  );
}
