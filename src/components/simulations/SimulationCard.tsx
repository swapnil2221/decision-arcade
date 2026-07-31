import type { Simulation } from "@/lib/engine/types";
import Link from "next/link";
import { Clock, BarChart2, Zap, Lock } from "lucide-react";
import { difficultyColor } from "@/lib/utils";

interface Props {
  simulation: Simulation;
  featured?: boolean;
  unlocked?: boolean;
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

export function SimulationCard({ simulation, featured, unlocked = true }: Props) {
  const emoji = categoryEmoji[simulation.category] ?? "🎯";
  const isComingSoon = !!simulation.comingSoon;
  const isLocked = !unlocked && !isComingSoon;

  return (
    <div
      className={`rounded-xl flex flex-col transition-shadow ${isLocked || isComingSoon ? "" : "hover:shadow-md"} ${featured ? "ring-2" : ""}`}
      style={{
        background: "var(--card)",
        border: featured ? "2px solid var(--accent)" : "1px solid var(--border)",
        opacity: isLocked || isComingSoon ? 0.65 : 1,
        position: "relative",
      }}
    >
      {/* Card header */}
      <div
        className="px-5 pt-5 pb-4"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <div className="flex items-start justify-between gap-2 mb-3">
          <span className="text-3xl">{emoji}</span>
          <div className="flex items-center gap-2 flex-wrap justify-end">
            {isComingSoon && (
              <span
                className="text-xs font-semibold px-2 py-0.5 rounded-full"
                style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
              >
                Coming Soon
              </span>
            )}
            {isLocked && !isComingSoon && (
              <span
                className="text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1"
                style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
              >
                <Lock className="w-3 h-3" />
                Locked
              </span>
            )}
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-full ${difficultyColor(simulation.difficulty)}`}
            >
              {simulation.difficulty}
            </span>
          </div>
        </div>

        <div
          className="text-xs font-medium mb-1"
          style={{ color: "var(--accent)" }}
        >
          {simulation.category}
        </div>
        <h3 className="font-bold text-base leading-snug mb-2" style={{ color: "var(--foreground)" }}>
          {simulation.title}
        </h3>
        <p
          className="text-sm leading-relaxed"
          style={{
            color: "var(--muted-foreground)",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
          }}
        >
          {simulation.description}
        </p>
      </div>

      {/* Card footer */}
      <div className="px-5 py-4 mt-auto">
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1.5" style={{ color: "var(--muted-foreground)" }}>
            <Clock className="w-3.5 h-3.5" />
            <span className="text-xs">
              {isComingSoon ? "~10–20 min" : "Quick: ~10 min | Practice: ~20 min"}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1.5" style={{ color: "var(--muted-foreground)" }}>
            <Zap className="w-3.5 h-3.5" />
            <span className="text-xs">{simulation.decisions} decisions</span>
          </div>
          <div className="flex items-center gap-1.5" style={{ color: "var(--muted-foreground)" }}>
            <BarChart2 className="w-3.5 h-3.5" />
            <span className="text-xs">{simulation.difficulty}</span>
          </div>
        </div>

        {isComingSoon ? (
          <div
            className="w-full py-2.5 rounded-lg text-xs font-semibold text-center cursor-not-allowed"
            style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
          >
            Coming Soon{simulation.estimatedRelease ? ` — est. ${simulation.estimatedRelease}` : ""}
          </div>
        ) : isLocked ? (
          <div
            className="w-full py-2.5 rounded-lg text-xs font-semibold text-center cursor-not-allowed flex items-center justify-center gap-1.5"
            style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
          >
            <Lock className="w-3.5 h-3.5" />
            Complete Coffee Brand to unlock
          </div>
        ) : (
          <Link
            href={`/simulate/${simulation.id}`}
            className="block w-full py-2.5 rounded-lg text-sm font-semibold text-center text-white transition-opacity hover:opacity-90"
            style={{ background: "var(--accent)" }}
          >
            Start Simulation
          </Link>
        )}
      </div>
    </div>
  );
}
