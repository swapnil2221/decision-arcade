"use client";
import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";

const resources = [
  { label: "Money", value: 70, color: "#22c55e" },
  { label: "Time", value: 55, color: "#3b82f6" },
  { label: "Energy", value: 80, color: "#f59e0b" },
  { label: "Trust", value: 65, color: "#a855f7" },
  { label: "Growth", value: 40, color: "#f43f5e" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 25% 50%, rgba(232,164,39,0.15) 0%, transparent 50%), radial-gradient(circle at 75% 50%, rgba(59,130,246,0.1) 0%, transparent 50%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: copy */}
          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6"
              style={{ background: "rgba(232,164,39,0.12)", color: "var(--accent)" }}
            >
              <Zap className="w-3 h-3" />
              Interactive Business Simulations
            </div>

            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6"
              style={{ color: "var(--foreground)" }}
            >
              What would happen if{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #E8A427, #C4851A)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                you were in charge?
              </span>
            </h1>

            <p
              className="text-lg leading-relaxed mb-8 max-w-lg"
              style={{ color: "var(--muted-foreground)" }}
            >
              Step into high-stakes business scenarios. Make real decisions. Watch the consequences unfold.
              Build decision-making skills that no course can teach.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/simulate/coffee-brand"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: "var(--accent)" }}
              >
                Start a Simulation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/simulations"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold transition-opacity hover:opacity-80"
                style={{
                  background: "var(--card)",
                  color: "var(--foreground)",
                  border: "1px solid var(--border)",
                }}
              >
                Browse Scenarios
              </Link>
            </div>

            <div className="flex items-center gap-6 mt-8">
              {["12 Scenarios", "No Signup", "Free to Play"].map((tag) => (
                <div key={tag} className="flex items-center gap-1.5">
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: "var(--accent)" }}
                  />
                  <span className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                    {tag}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: dashboard preview */}
          <div className="relative">
            <div
              className="rounded-2xl p-6 shadow-xl"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
              }}
            >
              <div className="flex items-center justify-between mb-5">
                <div>
                  <div
                    className="text-xs font-semibold uppercase tracking-wide"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    Coffee Brand Launch
                  </div>
                  <div className="text-sm font-bold mt-0.5" style={{ color: "var(--foreground)" }}>
                    Week 4 — Choose Marketing Strategy
                  </div>
                </div>
                <span
                  className="text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{ background: "rgba(34,197,94,0.12)", color: "#22c55e" }}
                >
                  $42,000
                </span>
              </div>

              <div className="space-y-3 mb-5">
                {resources.map((r) => (
                  <div key={r.label}>
                    <div className="flex justify-between mb-1">
                      <span className="text-xs font-medium" style={{ color: "var(--foreground)" }}>
                        {r.label}
                      </span>
                      <span className="text-xs font-semibold" style={{ color: r.color }}>
                        {r.value}
                      </span>
                    </div>
                    <div
                      className="h-2 rounded-full overflow-hidden"
                      style={{ background: "var(--muted)" }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${r.value}%`, background: r.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                {["Paid Social Ads", "Influencer Campaign", "Sampling Events"].map((opt, i) => (
                  <div
                    key={opt}
                    className="flex items-center gap-3 p-3 rounded-lg text-sm font-medium transition-all"
                    style={{
                      background: i === 1 ? "rgba(232,164,39,0.12)" : "var(--muted)",
                      border: i === 1 ? "1px solid rgba(232,164,39,0.4)" : "1px solid transparent",
                      color: i === 1 ? "var(--accent)" : "var(--foreground)",
                    }}
                  >
                    <div
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: i === 1 ? "var(--accent)" : "var(--border)" }}
                    />
                    {opt}
                  </div>
                ))}
              </div>
            </div>

            {/* Floating consequence card */}
            <div
              className="absolute -bottom-4 -right-4 rounded-xl p-3 shadow-lg max-w-xs"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              <div className="text-xs font-semibold mb-1" style={{ color: "var(--accent)" }}>
                Consequence
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                The influencer campaign drove 3x expected demand. Can your operations keep up?
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
