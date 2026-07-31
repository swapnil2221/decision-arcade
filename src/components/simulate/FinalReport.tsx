"use client";
import type { SimulationResult, Simulation, VisibleMetric, DecisionRecord } from "@/lib/engine/types";
import { formatCash } from "@/lib/utils";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Trophy, Target, Star, AlertCircle, Brain, RotateCcw, Library, Copy, CheckCircle, TrendingUp, Clock, Zap, ShieldCheck, Linkedin } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { track } from "@/lib/analytics/index";
import { getSimulationById } from "@/lib/data/simulations";

// ── helpers ──────────────────────────────────────────────────────────────────

function formatMs(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}m ${s.toString().padStart(2, "0")}s`;
}

function avg(arr: number[]): number {
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function resourceNetGain(d: DecisionRecord): number {
  return (
    (d.resourcesAfter.money - d.resourcesBefore.money) +
    (d.resourcesAfter.time - d.resourcesBefore.time) +
    (d.resourcesAfter.energy - d.resourcesBefore.energy) +
    (d.resourcesAfter.trust - d.resourcesBefore.trust) +
    (d.resourcesAfter.growth - d.resourcesBefore.growth)
  );
}

function topResourceChange(d: DecisionRecord): { name: string; delta: number } {
  const deltas = [
    { name: "Money",  delta: d.resourcesAfter.money  - d.resourcesBefore.money  },
    { name: "Time",   delta: d.resourcesAfter.time   - d.resourcesBefore.time   },
    { name: "Energy", delta: d.resourcesAfter.energy - d.resourcesBefore.energy },
    { name: "Trust",  delta: d.resourcesAfter.trust  - d.resourcesBefore.trust  },
    { name: "Growth", delta: d.resourcesAfter.growth - d.resourcesBefore.growth },
  ];
  return deltas.reduce((a, b) => (Math.abs(b.delta) > Math.abs(a.delta) ? b : a));
}

function bestDecisionWhy(decisions: DecisionRecord[], label: string): string {
  const d = decisions.find((x) => x.choiceLabel === label);
  if (!d) return "";
  const top = topResourceChange(d);
  const sign = top.delta >= 0 ? "+" : "";
  return `Of all decisions, this one moved your resources the most in your favour. Your ${top.name} score shifted by ${sign}${Math.round(top.delta)} points in a single week. ${d.consequence}`;
}

function biggestMistakeWhy(decisions: DecisionRecord[], label: string): string {
  const d = decisions.find((x) => x.choiceLabel === label);
  if (!d) return "";
  const top = topResourceChange(d);
  const sign = top.delta >= 0 ? "+" : "";
  const net = resourceNetGain(d);
  if (net < 0) {
    return `This choice cost you the most overall. Your ${top.name} shifted by ${sign}${Math.round(top.delta)} — the single largest negative swing of the simulation. ${d.consequence}`;
  }
  return `Compared to every other decision you made, this one produced the smallest net improvement in your five key resources — even if it felt reasonable in the moment. Your ${top.name} moved by ${sign}${Math.round(top.delta)}. ${d.consequence}`;
}

function formatMetric(value: number, format: VisibleMetric["format"]): string {
  switch (format) {
    case "cash": return formatCash(value);
    case "percent": return `${Math.round(value)}%`;
    case "score": return `${Math.round(value)}/100`;
    default: return Math.round(value).toString();
  }
}

const skillContext: Record<string, { icon: React.ReactNode; color: string; why: string }> = {
  "Financial Management": {
    icon: <TrendingUp className="w-4 h-4" />,
    color: "#22c55e",
    why: "You consistently made decisions that protected or grew your Money score. In practice that means choosing options with healthy margins, avoiding unnecessary spend, and not sacrificing profitability for short-term buzz. Founders with strong financial discipline tend to outlast competitors who grow fast but burn out.",
  },
  "Time Management": {
    icon: <Clock className="w-4 h-4" />,
    color: "#3b82f6",
    why: "Your Time score finished highest, which means you avoided decisions that would pile unnecessary work onto your plate. You chose paths that kept complexity manageable — a skill that prevents burnout and lets you stay clear-headed under pressure.",
  },
  "Team Energy": {
    icon: <Zap className="w-4 h-4" />,
    color: "#f59e0b",
    why: "You made choices that kept energy high — for yourself and your team. Whether that meant hiring support, not overextending on marketing, or avoiding chaotic pivots, the result is a business that can sustain momentum. High energy scores correlate with better execution quality over time.",
  },
  "Stakeholder Trust": {
    icon: <ShieldCheck className="w-4 h-4" />,
    color: "#a855f7",
    why: "You finished with the highest possible Trust score. This means you consistently chose honesty, quality, and reliability over shortcuts. Trust is the hardest resource to rebuild once lost — and you never had to.",
  },
  "Growth Strategy": {
    icon: <TrendingUp className="w-4 h-4" />,
    color: "#f43f5e",
    why: "You kept Growth as your strongest resource, which means your decisions consistently expanded your reach, demand, and market position. The challenge with high growth is managing the operational pressure that comes with it — something worth watching in future runs.",
  },
};

const blindSpotContext: Record<string, { icon: React.ReactNode; color: string; why: string; reframe: string }> = {
  "Financial Discipline": {
    icon: <TrendingUp className="w-4 h-4" />,
    color: "#22c55e",
    why: "Your Money score finished lowest. That's usually a sign of over-investing in growth or marketing without enough attention to unit economics — whether it's margin, pricing, or supplier costs.",
    reframe: "Try a replay focused on protecting cash early. Premium pricing or cheaper launch locations can change everything.",
  },
  "Time Allocation": {
    icon: <Clock className="w-4 h-4" />,
    color: "#3b82f6",
    why: "Your Time score ended up as your lowest resource. This often happens when you take on too many complex initiatives at once — new launches, campaigns, and negotiations all running in parallel. Each decision felt manageable alone, but together they compressed your runway.",
    reframe: "In a replay, watch how quickly your Time drops after high-complexity choices. Sometimes a slower, more focused path outperforms an aggressive one.",
  },
  "Energy Management": {
    icon: <Zap className="w-4 h-4" />,
    color: "#f59e0b",
    why: "Your Energy score was the weakest link. Energy tends to erode when you skip hiring help, take on ambitious marketing without operational support, or push through crises without a clear plan.",
    reframe: "Hiring a part-time person early or choosing a simpler marketing channel can protect your Energy for the moments that matter.",
  },
  "Trust Building": {
    icon: <ShieldCheck className="w-4 h-4" />,
    color: "#a855f7",
    why: "Trust was your lowest score. The most common causes are reducing quality without transparency, switching to a cheaper supplier, or choosing pricing that doesn't match the brand promise.",
    reframe: "Trust compounds slowly but collapses fast. A replay focusing on consistent quality and transparent communication will look very different.",
  },
  "Growth Thinking": {
    icon: <TrendingUp className="w-4 h-4" />,
    color: "#f43f5e",
    why: "Growth was your weakest resource. Caution paid off in some ways — you kept costs low and avoided big swings — but it also meant you left demand on the table. Growth requires some calculated risk-taking to build awareness and acquire customers.",
    reframe: "Next time, try a more aggressive early launch, then shore up operations before the midpoint.",
  },
};

function buildLinkedInText(result: SimulationResult, simTitle: string, includeBlindSpot: boolean): string {
  return [
    `I just completed "${simTitle}" on Decision Arcade.`,
    ``,
    `Outcome: ${result.outcome}`,
    `Score: ${result.score}/100`,
    `Decision Style: ${result.decisionPersonality}`,
    `Strongest Skill: ${result.strongestSkill}`,
    includeBlindSpot ? `Blind Spot: ${result.blindSpot}` : "",
    result.completionTimeMs ? `Completed in: ${formatMs(result.completionTimeMs)}` : "",
    ``,
    `Decision Arcade is a free interactive simulation platform for business and life decisions.`,
    `Try it free at decisionarcade.app`,
  ].filter(Boolean).join("\n");
}

interface Props {
  result: SimulationResult;
  simulation: Simulation;
  onRestart: () => void;
  simTitle?: string;
}

const scoreColor = (score: number) => {
  if (score >= 75) return "#22c55e";
  if (score >= 55) return "#f59e0b";
  return "#f43f5e";
};

const outcomeColors: Record<string, string> = {
  "Category Leader": "#22c55e",
  "Promising Contender": "#3b82f6",
  "Steady Operator": "#a855f7",
  "Fast-Burning Rocket": "#f59e0b",
  "Trust Recovery Mode": "#ef4444",
  "Cash Crunch Survivor": "#f97316",
  "Burned Out Founder": "#6b7280",
  "Rebuilding from the Ground Up": "#6b7280",
};

export function FinalReport({ result, simulation, onRestart, simTitle = "Business Simulation" }: Props) {
  const [copied, setCopied] = useState(false);
  const [linkedinCopied, setLinkedinCopied] = useState(false);
  const [includeBlindSpot, setIncludeBlindSpot] = useState(false);

  const resourceData = [
    { name: "Money", value: Math.round(result.finalState.money), fill: "#22c55e" },
    { name: "Time", value: Math.round(result.finalState.time), fill: "#3b82f6" },
    { name: "Energy", value: Math.round(result.finalState.energy), fill: "#f59e0b" },
    { name: "Trust", value: Math.round(result.finalState.trust), fill: "#a855f7" },
    { name: "Growth", value: Math.round(result.finalState.growth), fill: "#f43f5e" },
  ];

  const outcomeBg = outcomeColors[result.outcome] ?? "#6b7280";

  // Build visible metrics — use simulation-specific if defined, else Coffee fallback
  const metricsToShow: Array<{ label: string; value: string; color: string }> =
    simulation.visibleMetrics
      ? simulation.visibleMetrics.map((m, i) => {
          const colors = ["#22c55e", "#3b82f6", "#a855f7", "#f59e0b"];
          const raw = (result.finalState as unknown as Record<string, number>)[m.stateKey as string] ?? 0;
          return { label: m.label, value: formatMetric(raw, m.format), color: colors[i % colors.length] };
        })
      : [
          { label: "Cash", value: formatCash(result.finalState.cash), color: "#22c55e" },
          { label: "Customers", value: result.finalState.customers.toString(), color: "#3b82f6" },
          { label: "Satisfaction", value: `${result.finalState.satisfaction}%`, color: "#a855f7" },
          { label: "Awareness", value: `${result.finalState.awareness}%`, color: "#f59e0b" },
        ];

  const copySummary = () => {
    const summary = `Decision Arcade Results
Simulation: ${simTitle}
Outcome: ${result.outcome}
Score: ${result.score}/100

${result.outcomeDescription}

Decision Personality: ${result.decisionPersonality}
Strongest Skill: ${result.strongestSkill}
Blind Spot: ${result.blindSpot}
Best Decision: ${result.bestDecision}`;
    navigator.clipboard.writeText(summary).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const shareOnLinkedIn = () => {
    const text = buildLinkedInText(result, simTitle, includeBlindSpot);
    const url = "https://decisionarcade.app";
    const linkedInUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(`Decision Arcade — ${result.outcome}`)}&summary=${encodeURIComponent(text)}`;
    window.open(linkedInUrl, "_blank", "noopener,noreferrer");
    navigator.clipboard.writeText(text).then(() => {
      setLinkedinCopied(true);
      setTimeout(() => setLinkedinCopied(false), 3000);
    });
    track({ type: "result_shared", simulationId: result.simulationId });
  };

  const downloadText = () => {
    const lines = [
      "DECISION ARCADE — SIMULATION REPORT",
      "=".repeat(40),
      "",
      `Outcome: ${result.outcome}`,
      `Score: ${result.score}/100`,
      "",
      result.outcomeDescription,
      "",
      "FINAL METRICS",
      "-".repeat(30),
      ...metricsToShow.map((m) => `${m.label}: ${m.value}`),
      "",
      "RESOURCE SCORES",
      "-".repeat(30),
      ...resourceData.map((r) => `${r.name}: ${r.value}/100`),
      "",
      "DECISION ANALYSIS",
      "-".repeat(30),
      `Decision Personality: ${result.decisionPersonality}`,
      `${result.personalityExplanation}`,
      "",
      `Strongest Skill: ${result.strongestSkill}`,
      `Blind Spot: ${result.blindSpot}`,
      `Best Decision: ${result.bestDecision}`,
      `Biggest Mistake: ${result.biggestMistake}`,
      "",
      ...(result.completionTimeMs
        ? [
            "TIMING",
            "-".repeat(30),
            `Total Time: ${formatMs(result.completionTimeMs)}`,
            `Target: ${formatMs(result.targetTimeMs ?? 0)}`,
            `Within Target: ${result.withinTarget ? "Yes" : "No"}`,
            "",
          ]
        : []),
      "DECISION HISTORY",
      "-".repeat(30),
      ...result.decisions.map((d, i) => `${i + 1}. Week ${d.week}: ${d.choiceLabel}`),
      "",
      `Completed: ${new Date(result.completedAt).toLocaleDateString()}`,
      "",
      "Decision Arcade simulations are for educational purposes only.",
      "Scores are not qualifications or professional assessments.",
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "decision-arcade-report.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  // Skill/blind spot context — use sim-specific if available
  const skillCtx = (() => {
    const simSpecific = simulation.resultCopy?.skillExplanations?.[result.strongestSkill];
    const generic = skillContext[result.strongestSkill];
    return simSpecific ? { ...generic, why: simSpecific } : generic;
  })();

  const blindSpotCtx = (() => {
    const simSpecific = simulation.resultCopy?.blindSpotExplanations?.[result.blindSpot];
    const generic = blindSpotContext[result.blindSpot];
    return simSpecific ? { ...generic, why: simSpecific } : generic;
  })();

  const suggestedNextSim = simulation.resultCopy?.suggestedNext
    ? getSimulationById(simulation.resultCopy.suggestedNext)
    : null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      {/* Outcome header */}
      <div
        className="rounded-2xl p-6 text-white text-center"
        style={{ background: `linear-gradient(135deg, ${outcomeBg}, ${outcomeBg}cc)` }}
      >
        <Trophy className="w-10 h-10 mx-auto mb-3 opacity-90" />
        <div className="text-xs font-semibold uppercase tracking-widest mb-1 opacity-80">
          Your Outcome
        </div>
        <h1 className="text-3xl font-bold mb-3">{result.outcome}</h1>
        <p className="text-sm leading-relaxed opacity-90 max-w-xl mx-auto">
          {result.outcomeDescription}
        </p>
      </div>

      {/* Score */}
      <div
        className="rounded-xl p-5 text-center"
        style={{ background: "var(--card)", border: "1px solid var(--border)" }}
      >
        <div className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: "var(--muted-foreground)" }}>
          Final Score
        </div>
        <div className="text-5xl font-black" style={{ color: scoreColor(result.score) }}>
          {result.score}
        </div>
        <div className="text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>out of 100</div>
        <div className="mt-3 h-2 rounded-full overflow-hidden" style={{ background: "var(--muted)" }}>
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${result.score}%`, background: scoreColor(result.score) }}
          />
        </div>
        <div className="mt-3 text-sm" style={{ color: "var(--muted-foreground)" }}>
          Beta benchmark unavailable — your result is based on your simulation decisions.
        </div>
      </div>

      {/* Final consequence messages */}
      {result.finalConsequenceMessages && result.finalConsequenceMessages.length > 0 && (
        <div
          className="rounded-xl p-5"
          style={{ background: "rgba(232,164,39,0.08)", border: "1px solid rgba(232,164,39,0.25)" }}
        >
          <h3
            className="text-sm font-semibold uppercase tracking-wide mb-3"
            style={{ color: "var(--muted-foreground)" }}
          >
            Final Consequences
          </h3>
          <div className="space-y-2">
            {result.finalConsequenceMessages.map((msg, i) => (
              <p key={i} className="text-sm leading-relaxed" style={{ color: "var(--foreground)" }}>
                {msg}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Key metrics */}
      <div
        className="rounded-xl p-5"
        style={{ background: "var(--card)", border: "1px solid var(--border)" }}
      >
        <h3 className="text-sm font-semibold uppercase tracking-wide mb-4" style={{ color: "var(--muted-foreground)" }}>
          Final Metrics
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {metricsToShow.map((m) => (
            <div key={m.label} className="text-center">
              <div className="text-2xl font-bold" style={{ color: m.color }}>
                {m.value}
              </div>
              <div className="text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resource chart */}
      <div
        className="rounded-xl p-5"
        style={{ background: "var(--card)", border: "1px solid var(--border)" }}
      >
        <h3 className="text-sm font-semibold uppercase tracking-wide mb-4" style={{ color: "var(--muted-foreground)" }}>
          Resource Scores
        </h3>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={resourceData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
            <Tooltip
              contentStyle={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                color: "var(--foreground)",
                fontSize: "12px",
              }}
            />
            <Bar dataKey="value" radius={[4, 4, 0, 0]} fill="#E8A427" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Timing analysis — only when timing data exists */}
      {result.completionTimeMs !== undefined && (
        <div
          className="rounded-xl p-5"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <h3 className="text-sm font-semibold uppercase tracking-wide mb-4" style={{ color: "var(--muted-foreground)" }}>
            Timing Analysis
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <div className="text-xl font-bold" style={{ color: "var(--foreground)" }}>
                {formatMs(result.completionTimeMs)}
              </div>
              <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>Total Time</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold" style={{ color: "var(--muted-foreground)" }}>
                {formatMs(result.targetTimeMs ?? 0)}
              </div>
              <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>Target</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold" style={{ color: result.withinTarget ? "#22c55e" : "#f59e0b" }}>
                {result.withinTarget ? "Within target" : "Over target"}
              </div>
              <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>Status</div>
            </div>
          </div>
          {result.decisionTimesMs && result.decisionTimesMs.length > 0 && (
            <div className="grid grid-cols-3 gap-3 text-center text-xs" style={{ color: "var(--muted-foreground)" }}>
              <div>
                <div className="font-bold text-sm" style={{ color: "var(--foreground)" }}>
                  {formatMs(avg(result.decisionTimesMs))}
                </div>
                <div>Avg per decision</div>
              </div>
              <div>
                <div className="font-bold text-sm" style={{ color: "#22c55e" }}>
                  {formatMs(Math.min(...result.decisionTimesMs))}
                </div>
                <div>Fastest</div>
              </div>
              <div>
                <div className="font-bold text-sm" style={{ color: "#f59e0b" }}>
                  {formatMs(Math.max(...result.decisionTimesMs))}
                </div>
                <div>Slowest</div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Decision personality */}
      <div
        className="rounded-xl p-5"
        style={{ background: "rgba(232,164,39,0.08)", border: "1px solid rgba(232,164,39,0.25)" }}
      >
        <div className="flex items-start gap-3">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: "var(--accent)" }}
          >
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "var(--accent)" }}>
              Your Decision Personality
            </div>
            <div className="text-lg font-bold mb-1" style={{ color: "var(--foreground)" }}>
              {result.decisionPersonality}
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
              {result.personalityExplanation}
            </p>
          </div>
        </div>
      </div>

      {/* Best decision + biggest mistake */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div
          className="rounded-xl p-5 flex flex-col gap-3"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 flex-shrink-0" style={{ color: "#22c55e" }} />
            <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>
              Best Decision
            </span>
          </div>
          <p className="text-base font-bold" style={{ color: "var(--foreground)" }}>
            {result.bestDecision}
          </p>
          <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
            {bestDecisionWhy(result.decisions, result.bestDecision)}
          </p>
        </div>

        <div
          className="rounded-xl p-5 flex flex-col gap-3"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" style={{ color: "#ef4444" }} />
            <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>
              Biggest Mistake
            </span>
          </div>
          <p className="text-base font-bold" style={{ color: "var(--foreground)" }}>
            {result.biggestMistake}
          </p>
          <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
            {biggestMistakeWhy(result.decisions, result.biggestMistake)}
          </p>
        </div>
      </div>

      {/* Strongest skill */}
      {(() => {
        const ctx = skillCtx;
        return (
          <div
            className="rounded-xl p-5"
            style={{ background: "var(--card)", border: `1px solid ${ctx?.color ?? "var(--border)"}30` }}
          >
            <div className="flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-white"
                style={{ background: ctx?.color ?? "#3b82f6" }}
              >
                {ctx?.icon ?? <Target className="w-4 h-4" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>
                    Strongest Skill
                  </span>
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded-full text-white"
                    style={{ background: ctx?.color ?? "#3b82f6" }}
                  >
                    {result.strongestSkill}
                  </span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                  {ctx?.why ?? `Your ${result.strongestSkill} score finished highest across all five resources.`}
                </p>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Blind spot */}
      {(() => {
        const ctx = blindSpotCtx;
        return (
          <div
            className="rounded-xl p-5"
            style={{ background: "rgba(239,68,68,0.04)", border: "1px solid rgba(239,68,68,0.15)" }}
          >
            <div className="flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-white"
                style={{ background: ctx?.color ?? "#ef4444" }}
              >
                {ctx?.icon ?? <AlertCircle className="w-4 h-4" />}
              </div>
              <div className="flex-1 min-w-0 space-y-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>
                      Blind Spot
                    </span>
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full text-white"
                      style={{ background: ctx?.color ?? "#ef4444" }}
                    >
                      {result.blindSpot}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                    {ctx?.why ?? `Your ${result.blindSpot} score finished lowest.`}
                  </p>
                </div>
                {ctx?.reframe && (
                  <div
                    className="rounded-lg p-3 text-sm"
                    style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
                  >
                    <span className="font-semibold" style={{ color: "var(--foreground)" }}>Try next time: </span>
                    {ctx.reframe}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Decision timeline */}
      <div
        className="rounded-xl p-5"
        style={{ background: "var(--card)", border: "1px solid var(--border)" }}
      >
        <h3 className="text-sm font-semibold uppercase tracking-wide mb-4" style={{ color: "var(--muted-foreground)" }}>
          Decision Timeline
        </h3>
        <div className="space-y-3">
          {result.decisions.map((d, i) => (
            <div key={i} className="flex items-start gap-3">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                style={{ background: "var(--accent)", color: "#fff" }}
              >
                {i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
                  >
                    Week {d.week}
                  </span>
                  <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                    {d.choiceLabel}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Suggested next simulation */}
      {suggestedNextSim && (
        <div
          className="rounded-xl p-5"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <div className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: "var(--muted-foreground)" }}>
            Suggested Next
          </div>
          <Link
            href={`/simulate/${simulation.resultCopy?.suggestedNext}`}
            className="text-sm font-medium hover:opacity-70 transition-opacity"
            style={{ color: "var(--accent)" }}
          >
            {suggestedNextSim.title} →
          </Link>
          {simulation.resultCopy?.replayFocus && (
            <p className="text-xs mt-2" style={{ color: "var(--muted-foreground)" }}>
              Replay tip: {simulation.resultCopy.replayFocus}
            </p>
          )}
        </div>
      )}

      {/* LinkedIn share */}
      <div
        className="rounded-xl p-5 space-y-3"
        style={{ background: "var(--card)", border: "1px solid var(--border)" }}
      >
        <h3 className="text-sm font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>
          Share Your Result
        </h3>
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={includeBlindSpot}
            onChange={(e) => setIncludeBlindSpot(e.target.checked)}
            className="w-4 h-4 rounded"
          />
          <span className="text-sm" style={{ color: "var(--foreground)" }}>Include blind spot in share text</span>
        </label>
        <button
          onClick={shareOnLinkedIn}
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
          style={{ background: "#0077B5" }}
        >
          <Linkedin className="w-4 h-4" />
          {linkedinCopied ? "LinkedIn opened — text copied!" : "Share on LinkedIn"}
        </button>
        <p className="text-xs text-center" style={{ color: "var(--muted-foreground)" }}>
          This opens LinkedIn. Decision Arcade is not affiliated with LinkedIn.
        </p>
      </div>

      {/* Action buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <button
          onClick={onRestart}
          className="flex flex-col items-center gap-1.5 p-3 rounded-xl font-medium text-sm transition-opacity hover:opacity-80"
          style={{ background: "var(--muted)", color: "var(--foreground)" }}
        >
          <RotateCcw className="w-4 h-4" />
          Replay
        </button>
        <Link
          href="/simulations"
          className="flex flex-col items-center gap-1.5 p-3 rounded-xl font-medium text-sm transition-opacity hover:opacity-80"
          style={{ background: "var(--muted)", color: "var(--foreground)" }}
        >
          <Library className="w-4 h-4" />
          Library
        </Link>
        <button
          onClick={copySummary}
          className="flex flex-col items-center gap-1.5 p-3 rounded-xl font-medium text-sm transition-opacity hover:opacity-80"
          style={{ background: "var(--muted)", color: copied ? "#22c55e" : "var(--foreground)" }}
        >
          {copied ? <CheckCircle className="w-4 h-4" style={{ color: "#22c55e" }} /> : <Copy className="w-4 h-4" />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      {/* Download button */}
      <button
        onClick={downloadText}
        className="w-full py-3 rounded-xl font-semibold text-sm text-white transition-opacity hover:opacity-90"
        style={{ background: "var(--accent)" }}
      >
        Download Full Report (.txt)
      </button>

      {/* Educational disclaimer */}
      <div
        className="rounded-xl p-4 text-xs leading-relaxed"
        style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
      >
        Decision Arcade simulations are designed for education, reflection, and entertainment.
        Scores are not qualifications, certifications, or professional assessments.
        Simulated outcomes do not represent real-world guarantees.{" "}
        <Link href="/educational-disclaimer" className="underline hover:opacity-70">
          Learn more.
        </Link>
      </div>
    </div>
  );
}
