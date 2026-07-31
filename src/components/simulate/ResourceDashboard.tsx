"use client";
import type { SimulationState } from "@/lib/engine/types";
import { formatCash } from "@/lib/utils";

interface ResourceBar {
  key: keyof SimulationState;
  label: string;
  color: string;
  bgColor: string;
}

const resources: ResourceBar[] = [
  { key: "money", label: "Money", color: "#22c55e", bgColor: "rgba(34,197,94,0.12)" },
  { key: "time", label: "Time", color: "#3b82f6", bgColor: "rgba(59,130,246,0.12)" },
  { key: "energy", label: "Energy", color: "#f59e0b", bgColor: "rgba(245,158,11,0.12)" },
  { key: "trust", label: "Trust", color: "#a855f7", bgColor: "rgba(168,85,247,0.12)" },
  { key: "growth", label: "Growth", color: "#f43f5e", bgColor: "rgba(244,63,94,0.12)" },
];

interface Props {
  state: SimulationState;
  compact?: boolean;
}

export function ResourceDashboard({ state, compact = false }: Props) {
  return (
    <div
      className="rounded-xl p-4"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>
          Resources
        </span>
        <span
          className="text-sm font-bold"
          style={{ color: "#22c55e" }}
        >
          {formatCash(state.cash)}
        </span>
      </div>

      <div className={`${compact ? "space-y-2" : "space-y-3"}`}>
        {resources.map((r) => {
          const value = state[r.key] as number;
          const pct = Math.max(0, Math.min(100, value));
          return (
            <div key={r.key}>
              <div className="flex justify-between items-center mb-1">
                <span
                  className="text-xs font-medium"
                  style={{ color: "var(--foreground)" }}
                >
                  {r.label}
                </span>
                <span
                  className="text-xs font-semibold"
                  style={{ color: r.color }}
                >
                  {Math.round(pct)}
                </span>
              </div>
              <div
                className="h-2 rounded-full overflow-hidden"
                style={{ background: r.bgColor }}
              >
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${pct}%`,
                    background: r.color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {!compact && (
        <div
          className="mt-3 pt-3 grid grid-cols-2 gap-2"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <div className="text-center">
            <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>Customers</div>
            <div className="text-sm font-bold" style={{ color: "var(--foreground)" }}>{state.customers}</div>
          </div>
          <div className="text-center">
            <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>Satisfaction</div>
            <div className="text-sm font-bold" style={{ color: "var(--foreground)" }}>{state.satisfaction}%</div>
          </div>
        </div>
      )}
    </div>
  );
}
