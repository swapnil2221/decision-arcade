"use client";
import { X, Clock, Zap, BarChart2, Lock } from "lucide-react";
import type { FutureSimulation } from "@/lib/engine/types";
import { difficultyColor } from "@/lib/utils";
import { openForm } from "@/lib/forms";

interface Props {
  case_: FutureSimulation;
  onClose: () => void;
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

export function PreviewModal({ case_, onClose }: Props) {
  const interestFormUrl = process.env.NEXT_PUBLIC_CASE_INTEREST_FORM_URL ?? null;
  const emoji = categoryEmoji[case_.category] ?? "🎯";

  return (
    // Backdrop
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.5)" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-lg rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
        style={{ background: "var(--card)", border: "1px solid var(--border)" }}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-6 pb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{emoji}</span>
            <div>
              <div
                className="text-xs font-medium mb-0.5"
                style={{ color: "var(--accent)" }}
              >
                {case_.category}
                {case_.secondaryCategory ? ` · ${case_.secondaryCategory}` : ""}
              </div>
              <h2
                className="text-xl font-bold"
                style={{ color: "var(--foreground)" }}
              >
                {case_.title}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:opacity-70 transition-opacity flex-shrink-0"
            style={{
              color: "var(--muted-foreground)",
              background: "var(--muted)",
            }}
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 pb-6 space-y-5">
          {/* Status */}
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium"
            style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
          >
            <Lock className="w-4 h-4" />
            Coming Soon — not yet available to play
          </div>

          {/* Teaser */}
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--foreground)" }}
          >
            {case_.teaser}
          </p>

          {/* Meta chips */}
          <div className="flex flex-wrap gap-2">
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full ${difficultyColor(case_.difficulty)}`}
            >
              {case_.difficulty}
            </span>
            <span
              className="text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1"
              style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
            >
              <Clock className="w-3 h-3" />
              Quick Challenge: ~{case_.quickMinutes} min
            </span>
            <span
              className="text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1"
              style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
            >
              <Zap className="w-3 h-3" />
              {case_.decisions} decisions
            </span>
            {case_.audienceTags &&
              case_.audienceTags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium px-2.5 py-1 rounded-full"
                  style={{
                    background: "rgba(232,164,39,0.12)",
                    color: "var(--accent)",
                  }}
                >
                  {tag}
                </span>
              ))}
          </div>

          {/* Skills */}
          {case_.suggestedSkills && case_.suggestedSkills.length > 0 && (
            <div>
              <div
                className="text-xs font-semibold uppercase tracking-wide mb-2"
                style={{ color: "var(--muted-foreground)" }}
              >
                Skills likely to be tested
              </div>
              <div className="flex flex-wrap gap-1.5">
                {case_.suggestedSkills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      background: "var(--muted)",
                      color: "var(--muted-foreground)",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Roadmap */}
          {case_.roadmapCollection && (
            <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>
              <BarChart2 className="w-3 h-3 inline mr-1" />
              Roadmap collection:{" "}
              <span
                className="font-medium"
                style={{ color: "var(--foreground)" }}
              >
                {case_.roadmapCollection}
              </span>
            </div>
          )}

          {/* Interest CTA */}
          <div
            className="pt-2 border-t"
            style={{ borderColor: "var(--border)" }}
          >
            <p className="text-xs mb-3" style={{ color: "var(--muted-foreground)" }}>
              Interested in this case? Let us know and we'll notify you when it's
              ready.
            </p>
            <button
              onClick={() => openForm(interestFormUrl || null)}
              className="w-full py-2.5 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)" }}
            >
              {interestFormUrl
                ? "Notify me when available"
                : "Interest form coming soon"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
