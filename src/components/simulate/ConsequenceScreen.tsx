"use client";
import type { SimulationChoice, SimulationState } from "@/lib/engine/types";
import { ResourceDashboard } from "./ResourceDashboard";
import { ArrowRight, TrendingUp, TrendingDown, Minus, Bell } from "lucide-react";
import { formatDelta } from "@/lib/utils";

interface ConsequenceData {
  choice: SimulationChoice;
  stateBefore: SimulationState;
  stateAfter: SimulationState;
  triggered: string[];
}

interface Props {
  consequence: ConsequenceData;
  weekNumber: number;
  roundTitle: string;
  onContinue: () => void;
}

const resourceLabels: Record<string, { label: string; color: string }> = {
  money: { label: "Money", color: "#22c55e" },
  time: { label: "Time", color: "#3b82f6" },
  energy: { label: "Energy", color: "#f59e0b" },
  trust: { label: "Trust", color: "#a855f7" },
  growth: { label: "Growth", color: "#f43f5e" },
};

export function ConsequenceScreen({ consequence, weekNumber, roundTitle, onContinue }: Props) {
  const { choice, stateBefore, stateAfter, triggered } = consequence;

  const resourceChanges = Object.entries(resourceLabels).map(([key, meta]) => {
    const before = (stateBefore as unknown as Record<string, number>)[key] ?? 0;
    const after = (stateAfter as unknown as Record<string, number>)[key] ?? 0;
    const delta = Math.round(after - before);
    return { key, label: meta.label, color: meta.color, before, after, delta };
  });

  const hasChanges = resourceChanges.some((r) => r.delta !== 0);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span
            className="text-xs font-semibold uppercase tracking-wide px-2 py-1 rounded-full"
            style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
          >
            Week {weekNumber} — {roundTitle}
          </span>
        </div>
        <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          You chose: <span style={{ color: "var(--accent)" }}>{choice.label}</span>
        </h2>
      </div>

      {/* Consequence narrative */}
      <div
        className="rounded-xl p-5"
        style={{ background: "var(--card)", border: "1px solid var(--border)" }}
      >
        <p className="text-base leading-relaxed" style={{ color: "var(--foreground)" }}>
          {choice.consequence}
        </p>
      </div>

      {/* Resource changes */}
      {hasChanges && (
        <div
          className="rounded-xl p-5"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <h3 className="text-sm font-semibold mb-4 uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>
            Impact on Resources
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {resourceChanges.filter((r) => r.delta !== 0).map((r) => (
              <div
                key={r.key}
                className="flex items-center gap-3 p-3 rounded-lg"
                style={{ background: "var(--muted)" }}
              >
                <div
                  className="w-2 h-8 rounded-full flex-shrink-0"
                  style={{ background: r.color }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
                      {r.label}
                    </span>
                    <div className="flex items-center gap-1">
                      {r.delta > 0 ? (
                        <TrendingUp className="w-3.5 h-3.5" style={{ color: "#22c55e" }} />
                      ) : r.delta < 0 ? (
                        <TrendingDown className="w-3.5 h-3.5" style={{ color: "#ef4444" }} />
                      ) : (
                        <Minus className="w-3.5 h-3.5" style={{ color: "var(--muted-foreground)" }} />
                      )}
                      <span
                        className="text-sm font-bold"
                        style={{ color: r.delta > 0 ? "#22c55e" : r.delta < 0 ? "#ef4444" : "var(--muted-foreground)" }}
                      >
                        {formatDelta(r.delta)}
                      </span>
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full mt-1.5 overflow-hidden" style={{ background: "var(--border)" }}>
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${Math.max(0, Math.min(100, r.after))}%`, background: r.color }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Strategic explanation */}
      <div
        className="rounded-xl p-5"
        style={{ background: "var(--muted)", border: "1px solid var(--border)" }}
      >
        <h3 className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: "var(--muted-foreground)" }}>
          Strategic Context
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--foreground)" }}>
          {choice.explanation}
        </p>
      </div>

      {/* Triggered delayed effects */}
      {triggered.length > 0 && (
        <div
          className="rounded-xl p-5 space-y-2"
          style={{ background: "rgba(232,164,39,0.08)", border: "1px solid rgba(232,164,39,0.3)" }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Bell className="w-4 h-4" style={{ color: "var(--accent)" }} />
            <h3 className="text-sm font-semibold" style={{ color: "var(--accent)" }}>
              Events Triggered by Earlier Decisions
            </h3>
          </div>
          {triggered.map((msg, i) => (
            <p key={i} className="text-sm leading-relaxed" style={{ color: "var(--foreground)" }}>
              {msg}
            </p>
          ))}
        </div>
      )}

      {/* Updated resource dashboard */}
      <ResourceDashboard state={stateAfter} />

      {/* Continue button */}
      <button
        onClick={onContinue}
        className="w-full py-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
        style={{ background: "var(--accent)" }}
      >
        Continue to Next Decision
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
