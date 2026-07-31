"use client";
import { useState, useCallback, useEffect } from "react";
import type {
  Simulation,
  SimulationState,
  SimulationChoice,
  DecisionRecord,
  SimulationResult,
  DelayedEffect,
  StoredProgress,
} from "@/lib/engine/types";
import { applyChoice, applyDelayedEffects, calculateResult } from "@/lib/engine/engine";
import { storage } from "@/lib/storage/index";

export type Screen = "intro" | "round" | "confirm" | "consequence" | "report";

export function useSimulation(simulation: Simulation) {
  const [screen, setScreen] = useState<Screen>("intro");
  const [state, setState] = useState<SimulationState>(simulation.initialState);
  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<SimulationChoice | null>(null);
  const [decisions, setDecisions] = useState<DecisionRecord[]>([]);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [pendingDelayed, setPendingDelayed] = useState<DelayedEffect[]>([]);
  const [lastConsequence, setLastConsequence] = useState<{
    choice: SimulationChoice;
    stateBefore: SimulationState;
    stateAfter: SimulationState;
    triggered: string[];
  } | null>(null);
  const [hasExistingProgress, setHasExistingProgress] = useState(false);
  const [mode, setMode] = useState<"quick" | "practice">("practice");
  const [simulationStartTime, setSimulationStartTime] = useState<number | null>(null);
  const [decisionTimesMs, setDecisionTimesMs] = useState<number[]>([]);
  const [lastDecisionStartTime, setLastDecisionStartTime] = useState<number | null>(null);

  useEffect(() => {
    const existing = storage.getProgress(simulation.id);
    if (existing) setHasExistingProgress(true);
  }, [simulation.id]);

  const previousChoiceIds = decisions.map((d) => d.choiceId);

  const currentRound = simulation.rounds[roundIndex];

  const getChoices = useCallback((): SimulationChoice[] => {
    if (!currentRound) return [];
    if (currentRound.dynamicChoices) {
      return currentRound.dynamicChoices(state, previousChoiceIds);
    }
    return currentRound.choices ?? [];
  }, [currentRound, state, previousChoiceIds]);

  const start = useCallback(
    (fresh = true, selectedMode: "quick" | "practice" = "practice") => {
      setMode(selectedMode);
      if (!fresh) {
        const existing = storage.getProgress(simulation.id);
        if (existing) {
          setState(existing.state);
          setRoundIndex(existing.currentRoundIndex);
          setDecisions(existing.decisions);
          setPendingDelayed(existing.pendingDelayedEffects);
          const now = Date.now();
          setSimulationStartTime(now);
          setLastDecisionStartTime(now);
          setScreen("round");
          return;
        }
      }
      storage.clearProgress(simulation.id);
      setState(simulation.initialState);
      setRoundIndex(0);
      setDecisions([]);
      setPendingDelayed([]);
      setResult(null);
      setSelectedChoice(null);
      setLastConsequence(null);
      setDecisionTimesMs([]);
      const now = Date.now();
      setSimulationStartTime(now);
      setLastDecisionStartTime(now);
      setScreen("round");
    },
    [simulation]
  );

  const selectChoice = useCallback((choice: SimulationChoice) => {
    setSelectedChoice(choice);
    setScreen("confirm");
  }, []);

  const goBackToRound = useCallback(() => {
    setSelectedChoice(null);
    setScreen("round");
  }, []);

  const confirmChoice = useCallback(() => {
    if (!selectedChoice || !currentRound) return;

    const stateBefore = { ...state };

    // Record decision time
    const now = Date.now();
    const decisionTime = lastDecisionStartTime ? now - lastDecisionStartTime : 0;
    setDecisionTimesMs((prev) => [...prev, decisionTime]);
    setLastDecisionStartTime(now);

    // Apply delayed effects for this round first
    const { newState: stateAfterDelayed, triggered } = applyDelayedEffects(
      state,
      pendingDelayed,
      roundIndex
    );

    // Apply the choice
    const { newState, pendingEffects } = applyChoice(
      stateAfterDelayed,
      selectedChoice,
      previousChoiceIds
    );

    const record: DecisionRecord = {
      roundId: currentRound.id,
      choiceId: selectedChoice.id,
      choiceLabel: selectedChoice.label,
      resourcesBefore: {
        money: stateBefore.money,
        time: stateBefore.time,
        energy: stateBefore.energy,
        trust: stateBefore.trust,
        growth: stateBefore.growth,
      },
      resourcesAfter: {
        money: newState.money,
        time: newState.time,
        energy: newState.energy,
        trust: newState.trust,
        growth: newState.growth,
      },
      week: currentRound.week,
      consequence: selectedChoice.consequence,
      traits: selectedChoice.traits,
    };

    const newDecisions = [...decisions, record];
    const remaining = pendingDelayed.filter((e) => !triggered.includes(e));
    const newPending = [...remaining, ...pendingEffects];

    setState(newState);
    setDecisions(newDecisions);
    setPendingDelayed(newPending);
    setLastConsequence({
      choice: selectedChoice,
      stateBefore,
      stateAfter: newState,
      triggered: triggered.map((e) => e.message),
    });

    // Auto-save progress
    const progress: StoredProgress = {
      simulationId: simulation.id,
      currentRoundIndex: roundIndex + 1,
      state: newState,
      decisions: newDecisions,
      pendingDelayedEffects: newPending,
      startedAt: new Date().toISOString(),
    };
    storage.saveProgress(progress);

    setScreen("consequence");
  }, [
    selectedChoice,
    currentRound,
    state,
    pendingDelayed,
    roundIndex,
    decisions,
    previousChoiceIds,
    simulation.id,
    lastDecisionStartTime,
  ]);

  const continueToNext = useCallback(() => {
    const nextIndex = roundIndex + 1;
    if (nextIndex >= simulation.rounds.length) {
      // Flush ALL remaining delayed effects (including out-of-bounds roundIndex ones)
      const { newState: finalState, triggered: finalTriggered } = applyDelayedEffects(
        state,
        pendingDelayed,
        Infinity
      );
      const finalMessages = finalTriggered.map((e) => e.message);

      const completionTimeMs = simulationStartTime ? Date.now() - simulationStartTime : undefined;
      const TARGET_MS = 600000; // 10 minutes for quick mode
      const timing =
        completionTimeMs !== undefined && mode === "quick"
          ? { completionTimeMs, targetTimeMs: TARGET_MS, decisionTimesMs, mode }
          : undefined;

      const r = calculateResult(
        simulation,
        finalState,
        decisions,
        timing,
        finalMessages.length > 0 ? finalMessages : undefined
      );
      setResult(r);
      storage.saveResult(r);
      storage.clearProgress(simulation.id);
      setScreen("report");
    } else {
      setRoundIndex(nextIndex);
      setSelectedChoice(null);
      setScreen("round");
    }
  }, [roundIndex, simulation, state, decisions, pendingDelayed, simulationStartTime, mode, decisionTimesMs]);

  const restart = useCallback(() => {
    storage.clearProgress(simulation.id);
    setState(simulation.initialState);
    setRoundIndex(0);
    setDecisions([]);
    setPendingDelayed([]);
    setResult(null);
    setSelectedChoice(null);
    setLastConsequence(null);
    setDecisionTimesMs([]);
    setSimulationStartTime(null);
    setLastDecisionStartTime(null);
    setMode("practice");
    setScreen("intro");
  }, [simulation]);

  return {
    screen,
    state,
    currentRound,
    roundIndex,
    totalRounds: simulation.rounds.length,
    selectedChoice,
    decisions,
    result,
    lastConsequence,
    hasExistingProgress,
    mode,
    getChoices,
    previousChoiceIds,
    start,
    selectChoice,
    goBackToRound,
    confirmChoice,
    continueToNext,
    restart,
  };
}
