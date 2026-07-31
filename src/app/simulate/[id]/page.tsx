"use client";
import { use, useState, useEffect } from "react";
import { getSimulationById } from "@/lib/data/simulations";
import { useSimulation } from "@/hooks/useSimulation";
import { useTimer } from "@/hooks/useTimer";
import { ResourceDashboard } from "@/components/simulate/ResourceDashboard";
import { ConsequenceScreen } from "@/components/simulate/ConsequenceScreen";
import { FinalReport } from "@/components/simulate/FinalReport";
import { storage } from "@/lib/storage/index";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle, Clock, Zap, Lock, Timer, BookOpen } from "lucide-react";
import { difficultyColor } from "@/lib/utils";

const QUICK_TARGET_MS = 600000; // 10 minutes

interface Props {
  params: Promise<{ id: string }>;
}

export default function SimulatePage({ params }: Props) {
  const { id } = use(params);
  const simulation = getSimulationById(id);

  if (!simulation) {
    notFound();
  }

  return <SimulationRunner simulation={simulation} />;
}

function formatElapsed(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function TimerBar({ elapsedMs, targetMs, pct }: { elapsedMs: number; targetMs: number; pct: number }) {
  const color = pct < 50 ? "#22c55e" : pct < 80 ? "#f59e0b" : "#ef4444";
  return (
    <div
      className="rounded-xl p-3 flex items-center gap-3"
      style={{ background: "var(--card)", border: `1px solid ${color}40` }}
    >
      <Timer className="w-4 h-4 flex-shrink-0" style={{ color }} />
      <div className="flex-1 min-w-0">
        <div className="flex justify-between text-xs mb-1" style={{ color: "var(--muted-foreground)" }}>
          <span>{formatElapsed(elapsedMs)}</span>
          <span>Target: {formatElapsed(targetMs)}</span>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--muted)" }}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${pct}%`, background: color }}
          />
        </div>
      </div>
      {pct >= 95 && (
        <span className="text-xs font-bold flex-shrink-0" style={{ color: "#ef4444" }}>Over!</span>
      )}
    </div>
  );
}

function SimulationRunner({ simulation }: { simulation: NonNullable<ReturnType<typeof getSimulationById>> }) {
  const [unlocked, setUnlocked] = useState<boolean | null>(null);
  const [selectedMode, setSelectedMode] = useState<"quick" | "practice" | null>(null);
  const sim = useSimulation(simulation);

  const timerActive = sim.screen === "round" || sim.screen === "confirm" || sim.screen === "consequence";
  const timer = useTimer(QUICK_TARGET_MS, sim.mode === "quick" && timerActive);

  useEffect(() => {
    setUnlocked(storage.isUnlocked(simulation.id));
  }, [simulation.id]);

  // Show locked screen if not unlocked
  if (unlocked === false) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <Link
          href="/simulations"
          className="inline-flex items-center gap-1.5 text-sm mb-8 transition-opacity hover:opacity-70"
          style={{ color: "var(--muted-foreground)" }}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to simulations
        </Link>
        <div
          className="rounded-2xl p-10 text-center"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: "var(--muted)" }}
          >
            <Lock className="w-8 h-8" style={{ color: "var(--muted-foreground)" }} />
          </div>
          <h2 className="text-2xl font-black mb-3" style={{ color: "var(--foreground)" }}>
            Simulation Locked
          </h2>
          <p className="text-base leading-relaxed mb-8" style={{ color: "var(--muted-foreground)" }}>
            Complete <strong>Launch a Coffee Brand</strong> first to unlock all other simulations.
            It takes about 35 minutes and teaches you the fundamentals the other scenarios build on.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/simulate/coffee-brand"
              className="px-6 py-3 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)" }}
            >
              Start Coffee Brand
            </Link>
            <Link
              href="/simulations"
              className="px-6 py-3 rounded-xl font-semibold transition-opacity hover:opacity-80"
              style={{ background: "var(--muted)", color: "var(--foreground)", border: "1px solid var(--border)" }}
            >
              Browse All Simulations
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (unlocked === null) return null;

  // INTRO SCREEN
  if (sim.screen === "intro") {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <Link
          href="/simulations"
          className="inline-flex items-center gap-1.5 text-sm mb-8 transition-opacity hover:opacity-70"
          style={{ color: "var(--muted-foreground)" }}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to simulations
        </Link>

        <div
          className="rounded-2xl p-8"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <div className="mb-6">
            <div className="text-sm font-medium mb-2" style={{ color: "var(--accent)" }}>
              {simulation.category}
            </div>
            <h1 className="text-3xl font-black mb-3" style={{ color: "var(--foreground)" }}>
              {simulation.title}
            </h1>
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <span
                className={`text-xs font-semibold px-2 py-0.5 rounded-full ${difficultyColor(simulation.difficulty)}`}
              >
                {simulation.difficulty}
              </span>
              <span className="flex items-center gap-1 text-xs" style={{ color: "var(--muted-foreground)" }}>
                <Clock className="w-3.5 h-3.5" />
                {simulation.duration}
              </span>
              <span className="flex items-center gap-1 text-xs" style={{ color: "var(--muted-foreground)" }}>
                <Zap className="w-3.5 h-3.5" />
                {simulation.decisions} decisions
              </span>
            </div>
            <p className="text-base leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
              {simulation.longDescription}
            </p>
          </div>

          {/* Starting resources */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--muted-foreground)" }}>
              Starting Resources
            </h3>
            <ResourceDashboard state={simulation.initialState} compact />
          </div>

          {/* What to expect */}
          <div
            className="rounded-xl p-4 mb-6"
            style={{ background: "var(--muted)" }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: "var(--muted-foreground)" }}>
              What to Expect
            </h3>
            <ul className="space-y-2">
              {[
                "Each decision affects 5 resource dimensions simultaneously",
                "Some consequences appear immediately; others surface rounds later",
                "Your choices in earlier rounds shape what options are available later",
                "A detailed report analyzes your decision-making style when you finish",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm" style={{ color: "var(--foreground)" }}>
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "var(--accent)" }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Mode selection — only when starting fresh */}
          {!sim.hasExistingProgress && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--foreground)" }}>
                Choose Your Mode
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Quick Challenge */}
                <button
                  onClick={() => setSelectedMode("quick")}
                  className="text-left rounded-xl p-4 transition-all"
                  style={{
                    background: selectedMode === "quick" ? "rgba(232,164,39,0.08)" : "var(--muted)",
                    border: selectedMode === "quick" ? "2px solid var(--accent)" : "2px solid transparent",
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Timer className="w-4 h-4" style={{ color: "var(--accent)" }} />
                    <span className="font-bold text-sm" style={{ color: "var(--foreground)" }}>
                      Quick Challenge
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                    Timed — 8 to 12 min. Recommended for workshops and LinkedIn sharing. Records your decision speed.
                  </p>
                </button>

                {/* Practice Mode */}
                <button
                  onClick={() => setSelectedMode("practice")}
                  className="text-left rounded-xl p-4 transition-all"
                  style={{
                    background: selectedMode === "practice" ? "rgba(232,164,39,0.08)" : "var(--muted)",
                    border: selectedMode === "practice" ? "2px solid var(--accent)" : "2px solid transparent",
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-4 h-4" style={{ color: "#3b82f6" }} />
                    <span className="font-bold text-sm" style={{ color: "var(--foreground)" }}>
                      Practice Mode
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                    No countdown — 15 to 25 min. Deeper explanations. Best for reflection and learning.
                  </p>
                </button>
              </div>
              {selectedMode === null && (
                <p className="text-xs mt-2" style={{ color: "var(--muted-foreground)" }}>
                  Select a mode to begin.
                </p>
              )}
            </div>
          )}

          {/* Buttons */}
          {sim.hasExistingProgress ? (
            <div className="space-y-3">
              <button
                onClick={() => sim.start(false, "practice")}
                className="w-full py-4 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: "var(--accent)" }}
              >
                Resume Where I Left Off
              </button>
              <button
                onClick={() => {
                  setSelectedMode(null);
                  sim.restart();
                }}
                className="w-full py-4 rounded-xl font-semibold transition-opacity hover:opacity-80"
                style={{
                  background: "var(--muted)",
                  color: "var(--foreground)",
                  border: "1px solid var(--border)",
                }}
              >
                Start Fresh
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                if (selectedMode) sim.start(true, selectedMode);
              }}
              disabled={selectedMode === null}
              className="w-full py-4 rounded-xl font-semibold text-white transition-opacity"
              style={{
                background: "var(--accent)",
                opacity: selectedMode === null ? 0.4 : 1,
                cursor: selectedMode === null ? "not-allowed" : "pointer",
              }}
            >
              Begin Simulation
            </button>
          )}
        </div>
      </div>
    );
  }

  // REPORT SCREEN
  if (sim.screen === "report" && sim.result) {
    return <FinalReport result={sim.result} simulation={simulation} onRestart={sim.restart} simTitle={simulation.title} />;
  }

  // CONSEQUENCE SCREEN
  if (sim.screen === "consequence" && sim.lastConsequence && sim.currentRound) {
    return (
      <ConsequenceScreen
        consequence={sim.lastConsequence}
        weekNumber={sim.lastConsequence.choice ? sim.currentRound.week - 1 || sim.currentRound.week : sim.currentRound.week}
        roundTitle={sim.lastConsequence.choice.label}
        onContinue={sim.continueToNext}
      />
    );
  }

  // CONFIRM SCREEN
  if (sim.screen === "confirm" && sim.selectedChoice) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div
          className="rounded-2xl p-8"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <div className="mb-2">
            <span
              className="text-xs font-semibold uppercase tracking-wide"
              style={{ color: "var(--muted-foreground)" }}
            >
              Week {sim.currentRound?.week} — {sim.currentRound?.title}
            </span>
          </div>
          <h2 className="text-2xl font-black mb-2" style={{ color: "var(--foreground)" }}>
            Confirm Your Decision
          </h2>
          <p className="text-sm mb-6" style={{ color: "var(--muted-foreground)" }}>
            Once you confirm, this decision is final. Think carefully.
          </p>

          <div
            className="rounded-xl p-5 mb-6"
            style={{
              background: "rgba(232,164,39,0.08)",
              border: "1px solid rgba(232,164,39,0.3)",
            }}
          >
            <div className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "var(--accent)" }}>
              You Chose
            </div>
            <h3 className="text-lg font-bold mb-2" style={{ color: "var(--foreground)" }}>
              {sim.selectedChoice.label}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
              {sim.selectedChoice.description}
            </p>
            {sim.selectedChoice.cost && (
              <div
                className="mt-3 text-xs font-medium px-2 py-1 rounded-full inline-block"
                style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444" }}
              >
                Cost: {sim.selectedChoice.cost}
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <button
              onClick={sim.goBackToRound}
              className="flex-1 py-3.5 rounded-xl font-semibold transition-opacity hover:opacity-80"
              style={{
                background: "var(--muted)",
                color: "var(--foreground)",
                border: "1px solid var(--border)",
              }}
            >
              Go Back
            </button>
            <button
              onClick={sim.confirmChoice}
              className="flex-1 py-3.5 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)" }}
            >
              Confirm Decision
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ROUND SCREEN
  if (sim.screen === "round" && sim.currentRound) {
    const choices = sim.getChoices();
    const progressPct = ((sim.roundIndex) / sim.totalRounds) * 100;

    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Timer bar — only in quick mode */}
            {sim.mode === "quick" && (
              <TimerBar elapsedMs={timer.elapsedMs} targetMs={QUICK_TARGET_MS} pct={timer.pct} />
            )}

            {/* Progress bar */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold" style={{ color: "var(--muted-foreground)" }}>
                  Decision {sim.roundIndex + 1} of {sim.totalRounds}
                </span>
                <span className="text-xs font-semibold" style={{ color: "var(--accent)" }}>
                  Week {sim.currentRound.week}
                </span>
              </div>
              <div
                className="h-1.5 rounded-full overflow-hidden"
                style={{ background: "var(--muted)" }}
              >
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPct}%`, background: "var(--accent)" }}
                />
              </div>
            </div>

            {/* Round header */}
            <div>
              <div
                className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold mb-2"
                style={{ background: "rgba(232,164,39,0.12)", color: "var(--accent)" }}
              >
                Week {sim.currentRound.week}
              </div>
              <h2 className="text-2xl font-black mb-3" style={{ color: "var(--foreground)" }}>
                {sim.currentRound.title}
              </h2>
              <p className="text-base leading-relaxed" style={{ color: "var(--foreground)" }}>
                {sim.currentRound.situation}
              </p>
            </div>

            {/* Context card */}
            {sim.currentRound.context && (
              <div
                className="rounded-xl p-4"
                style={{ background: "var(--muted)", border: "1px solid var(--border)" }}
              >
                <p className="text-sm leading-relaxed italic" style={{ color: "var(--muted-foreground)" }}>
                  {sim.currentRound.context}
                </p>
              </div>
            )}

            {/* Choices */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>
                Your Options
              </h3>
              {choices.map((choice) => {
                const isSelected = sim.selectedChoice?.id === choice.id;
                return (
                  <button
                    key={choice.id}
                    onClick={() => sim.selectChoice(choice)}
                    className="w-full text-left rounded-xl p-5 transition-all hover:shadow-sm"
                    style={{
                      background: isSelected ? "rgba(232,164,39,0.08)" : "var(--card)",
                      border: isSelected
                        ? "2px solid var(--accent)"
                        : "1px solid var(--border)",
                    }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold mb-1" style={{ color: "var(--foreground)" }}>
                          {choice.label}
                        </h4>
                        <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                          {choice.description}
                        </p>
                        {choice.cost && (
                          <span
                            className="inline-block mt-2 text-xs font-medium px-2 py-0.5 rounded-full"
                            style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444" }}
                          >
                            {choice.cost}
                          </span>
                        )}
                      </div>
                      <div
                        className="w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center"
                        style={{
                          borderColor: isSelected ? "var(--accent)" : "var(--border)",
                          background: isSelected ? "var(--accent)" : "transparent",
                        }}
                      >
                        {isSelected && (
                          <div className="w-2 h-2 rounded-full bg-white" />
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sidebar: resource dashboard */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-4">
              <ResourceDashboard state={sim.state} />

              {/* Decision history */}
              {sim.decisions.length > 0 && (
                <div
                  className="rounded-xl p-4"
                  style={{ background: "var(--card)", border: "1px solid var(--border)" }}
                >
                  <h3
                    className="text-xs font-semibold uppercase tracking-wide mb-3"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    Previous Decisions
                  </h3>
                  <div className="space-y-2">
                    {sim.decisions.map((d, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                          style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
                        >
                          {i + 1}
                        </div>
                        <div>
                          <div className="text-xs font-medium" style={{ color: "var(--foreground)" }}>
                            {d.choiceLabel}
                          </div>
                          <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                            Week {d.week}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
