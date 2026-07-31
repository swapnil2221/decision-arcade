"use client";
import type { FutureSimulation } from "@/lib/engine/types";
import { Clock, Zap, Lock } from "lucide-react";
import { difficultyColor } from "@/lib/utils";

interface Props {
  case_: FutureSimulation;
  onPreview: (c: FutureSimulation) => void;
}

const categoryEmoji: Record<string, string> = {
  Business: "🏪",
  Career: "💼",
  Leadership: "🧭",
  Finance: "📈",
  Negotiation: "🤝",
  "Personal Life": "🌱",
  "Crisis Management": "🚨",
  "Creator Economy": "🎬",
};

export function FutureSimulationCard({ case_, onPreview }: Props) {
  const emoji = categoryEmoji[case_.category] ?? "🎯";

  return (
    <div
      className="rounded-xl flex flex-col cursor-pointer transition-shadow hover:shadow-md"
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        opacity: 0.75,
      }}
      onClick={() => onPreview(case_)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onPreview(case_);
      }}
      aria-label={`Preview ${case_.title} — Coming Soon`}
    >
      {/* Header */}
      <div
        className="px-5 pt-5 pb-4"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <div className="flex items-start justify-between gap-2 mb-3">
          <span className="text-3xl">{emoji}</span>
          <div className="flex items-center gap-2 flex-wrap justify-end">
            <span
              className="text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{
                background: "var(--muted)",
                color: "var(--muted-foreground)",
              }}
            >
              Coming Soon
            </span>
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-full ${difficultyColor(case_.difficulty)}`}
            >
              {case_.difficulty}
            </span>
          </div>
        </div>
        <div
          className="text-xs font-medium mb-1"
          style={{ color: "var(--accent)" }}
        >
          {case_.category}
        </div>
        <h3
          className="font-bold text-base leading-snug mb-2"
          style={{ color: "var(--foreground)" }}
        >
          {case_.title}
        </h3>
        <p
          className="text-sm leading-relaxed"
          style={{
            color: "var(--muted-foreground)",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
          } as React.CSSProperties}
        >
          {case_.teaser}
        </p>
      </div>

      {/* Footer */}
      <div className="px-5 py-4 mt-auto">
        <div className="flex items-center gap-4 mb-4">
          <div
            className="flex items-center gap-1.5"
            style={{ color: "var(--muted-foreground)" }}
          >
            <Clock className="w-3.5 h-3.5" />
            <span className="text-xs">Quick: ~{case_.quickMinutes} min</span>
          </div>
          <div
            className="flex items-center gap-1.5"
            style={{ color: "var(--muted-foreground)" }}
          >
            <Zap className="w-3.5 h-3.5" />
            <span className="text-xs">{case_.decisions} decisions</span>
          </div>
        </div>
        {/* Tap to preview hint */}
        <div className="text-xs mb-3" style={{ color: "var(--muted-foreground)" }}>
          Tap to preview scenario
        </div>
        {/* Disabled button */}
        <div
          className="w-full py-2.5 rounded-lg text-xs font-semibold text-center cursor-not-allowed flex items-center justify-center gap-1.5 select-none"
          style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
          aria-disabled="true"
        >
          <Lock className="w-3.5 h-3.5" />
          Coming Soon
        </div>
      </div>
    </div>
  );
}
