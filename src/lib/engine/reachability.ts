import type { Simulation, SimulationState, DelayedEffect } from "./types";
import { applyEffects, applyDelayedEffects, calculateScore } from "./engine";

interface PathResult {
  choiceIds: string[];
  finalState: SimulationState;
  outcome: string;
  score: number;
}

function enumerate(
  sim: Simulation,
  roundIndex: number,
  state: SimulationState,
  pending: DelayedEffect[],
  choiceIds: string[],
  results: PathResult[]
): void {
  if (roundIndex >= sim.rounds.length) {
    // Apply all remaining delayed effects (including out-of-bounds ones via Infinity)
    const { newState } = applyDelayedEffects(state, pending, Infinity);
    const sortedRules = [...sim.resultRules].sort((a, b) => a.priority - b.priority);
    const matched =
      sortedRules.find((r) => r.condition(newState)) ??
      sortedRules[sortedRules.length - 1];
    const score = calculateScore(newState, sim.scoring);
    results.push({ choiceIds, finalState: newState, outcome: matched.label, score });
    return;
  }

  const round = sim.rounds[roundIndex];
  // Only enumerate static choices — dynamic choices can't be enumerated without state enumeration
  const choices = round.choices.length > 0 ? round.choices : [];
  if (choices.length === 0) {
    // Dynamic round — skip (hasDynamicChoices will be true)
    enumerate(sim, roundIndex + 1, state, pending, choiceIds, results);
    return;
  }

  // Apply delayed effects that trigger at this round
  const { newState: stateAfterDelayed } = applyDelayedEffects(state, pending, roundIndex);
  const remainingPending = pending.filter((e) => e.roundIndex > roundIndex);

  for (const choice of choices) {
    const newState = applyEffects(stateAfterDelayed, choice.immediateEffects);
    const newChoiceIds = [...choiceIds, choice.id];
    const newPending = [...remainingPending, ...(choice.delayedEffects ?? [])];
    enumerate(sim, roundIndex + 1, newState, newPending, newChoiceIds, results);
  }
}

export interface ReachabilityReport {
  simulationId: string;
  totalPaths: number;
  reachableOutcomes: string[];
  unreachableOutcomes: string[];
  scoreRange: { min: number; max: number };
  hasDynamicChoices: boolean;
}

export function analyseReachability(sim: Simulation): ReachabilityReport {
  const results: PathResult[] = [];
  const hasDynamic = sim.rounds.some((r) => typeof r.dynamicChoices === "function");

  enumerate(sim, 0, { ...sim.initialState }, [], [], results);

  const reachableOutcomes = [...new Set(results.map((r) => r.outcome))];
  const allOutcomes = sim.resultRules.map((r) => r.label);
  const fallbackLabel = sim.resultRules[sim.resultRules.length - 1].label;
  const unreachableOutcomes = allOutcomes.filter(
    (o) => !reachableOutcomes.includes(o) && o !== fallbackLabel
  );
  const scores = results.map((r) => r.score);

  return {
    simulationId: sim.id,
    totalPaths: results.length,
    reachableOutcomes,
    unreachableOutcomes,
    scoreRange:
      scores.length > 0
        ? { min: Math.min(...scores), max: Math.max(...scores) }
        : { min: 0, max: 0 },
    hasDynamicChoices: hasDynamic,
  };
}

export function analyseAllSimulations(sims: Simulation[]): ReachabilityReport[] {
  return sims.map(analyseReachability);
}
