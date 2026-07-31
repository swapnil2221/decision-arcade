"use client";
import { useEffect, useState } from "react";
import { storage } from "@/lib/storage/index";
import type { SimulationAttempt } from "@/lib/engine/types";
import { simulations } from "@/lib/data/simulations";
import Link from "next/link";
import { Trophy, Clock, ArrowRight, Target } from "lucide-react";
import { formatCash } from "@/lib/utils";

const scoreColor = (score: number) => {
  if (score >= 75) return "#22c55e";
  if (score >= 55) return "#f59e0b";
  return "#f43f5e";
};

function formatMetricValue(stateKey: string, value: number, format: string): string {
  if (format === "cash") return formatCash(value);
  if (format === "percent") return `${Math.round(value)}%`;
  if (format === "score") return `${Math.round(value)}/100`;
  return Math.round(value).toString();
}

function ResultCard({ result, attemptCount }: { result: SimulationAttempt; attemptCount: number }) {
  const sim = simulations.find((s) => s.id === result.simulationId);
  const state = result.finalState as unknown as Record<string, number>;

  // Use simulation visibleMetrics if available (first 3), else fallback
  const metricsToShow =
    sim?.visibleMetrics && sim.visibleMetrics.length > 0
      ? sim.visibleMetrics.slice(0, 3).map((m) => ({
          label: m.label,
          value: formatMetricValue(m.stateKey as string, state[m.stateKey as string] ?? 0, m.format),
        }))
      : [
          { label: "Cash", value: formatCash(result.finalState.cash) },
          { label: "Customers", value: result.finalState.customers.toString() },
          { label: "Satisfaction", value: `${result.finalState.satisfaction}%` },
        ];

  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <div
        className="h-1.5"
        style={{ background: scoreColor(result.score) }}
      />

      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <div className="text-xs font-medium mb-1" style={{ color: "var(--muted-foreground)" }}>
              {result.simulationId.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
            </div>
            <h3 className="font-bold text-base" style={{ color: "var(--foreground)" }}>
              {result.outcome}
            </h3>
          </div>
          <div
            className="text-2xl font-black flex-shrink-0"
            style={{ color: scoreColor(result.score) }}
          >
            {result.score}
          </div>
        </div>

        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted-foreground)" }}>
          {result.outcomeDescription.slice(0, 120)}...
        </p>

        <div className="grid grid-cols-3 gap-3 mb-4">
          {metricsToShow.map((m) => (
            <div
              key={m.label}
              className="text-center p-2 rounded-lg"
              style={{ background: "var(--muted)" }}
            >
              <div className="text-sm font-bold" style={{ color: "var(--foreground)" }}>{m.value}</div>
              <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>{m.label}</div>
            </div>
          ))}
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2">
            <Target className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "var(--accent)" }} />
            <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>
              Personality: <strong style={{ color: "var(--foreground)" }}>{result.decisionPersonality}</strong>
            </span>
          </div>
          {result.mode && (
            <div className="flex items-center gap-2">
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
              >
                {result.mode === "quick" ? "Quick Challenge" : "Practice Mode"}
              </span>
            </div>
          )}
          {attemptCount > 1 && (
            <div className="flex items-center gap-2">
              <span
                className="text-xs px-2 py-0.5 rounded-full font-medium"
                style={{ background: "rgba(232,164,39,0.12)", color: "var(--accent)" }}
              >
                Attempt {result.attemptNumber} of {attemptCount}
              </span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "var(--muted-foreground)" }} />
            <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>
              {new Date(result.completedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
        </div>

        <Link
          href={`/simulate/${result.simulationId}`}
          className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
          style={{
            background: "var(--muted)",
            color: "var(--foreground)",
          }}
        >
          Play Again
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  const [latestAttempts, setLatestAttempts] = useState<SimulationAttempt[]>([]);
  const [attemptCounts, setAttemptCounts] = useState<Record<string, number>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const latest = storage.getAllLatestAttempts();
    setLatestAttempts(latest);

    // Count total attempts per sim
    const counts: Record<string, number> = {};
    for (const a of latest) {
      const all = storage.getAttempts(a.simulationId);
      counts[a.simulationId] = all.length;
    }
    setAttemptCounts(counts);
    setLoaded(true);
  }, []);

  if (!loaded) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-base" style={{ color: "var(--muted-foreground)" }}>
          Loading results...
        </div>
      </div>
    );
  }

  const avgScore =
    latestAttempts.length > 0
      ? Math.round(latestAttempts.reduce((sum, r) => sum + r.score, 0) / latestAttempts.length)
      : 0;

  const totalAttempts = Object.values(attemptCounts).reduce((a, b) => a + b, 0);
  const totalDecisions = latestAttempts.reduce((sum, r) => sum + r.decisions.length, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-black mb-2" style={{ color: "var(--foreground)" }}>
          My Results
        </h1>
        <p className="text-base" style={{ color: "var(--muted-foreground)" }}>
          Your simulation history, scores, and decision analysis.
        </p>
      </div>

      {latestAttempts.length === 0 ? (
        <div
          className="rounded-2xl p-12 text-center max-w-lg mx-auto"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <div className="text-5xl mb-4">🎮</div>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--foreground)" }}>
            No simulations completed yet
          </h2>
          <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--muted-foreground)" }}>
            Complete your first simulation to see your results here. Your score, decision personality, and full analysis will appear after each run.
          </p>
          <Link
            href="/simulate/coffee-brand"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
            style={{ background: "var(--accent)" }}
          >
            Start Coffee Brand Launch
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <>
          {/* Summary stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {[
              { label: "Simulations Played", value: latestAttempts.length.toString(), color: "var(--accent)" },
              { label: "Average Score", value: `${avgScore}/100`, color: scoreColor(avgScore) },
              { label: "Total Attempts", value: totalAttempts.toString(), color: "#3b82f6" },
              { label: "Decisions Made", value: totalDecisions.toString(), color: "#a855f7" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl p-5 text-center"
                style={{ background: "var(--card)", border: "1px solid var(--border)" }}
              >
                <div className="text-2xl font-black mb-1" style={{ color: stat.color }}>
                  {stat.value}
                </div>
                <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Results grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {latestAttempts.map((result, i) => (
              <ResultCard
                key={i}
                result={result}
                attemptCount={attemptCounts[result.simulationId] ?? 1}
              />
            ))}
          </div>

          {/* CTA */}
          <div className="mt-10 text-center">
            <Link
              href="/simulations"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-opacity hover:opacity-80"
              style={{
                background: "var(--muted)",
                color: "var(--foreground)",
                border: "1px solid var(--border)",
              }}
            >
              <Trophy className="w-4 h-4" />
              Explore More Simulations
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
