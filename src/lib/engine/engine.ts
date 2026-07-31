import type {
  Simulation,
  SimulationState,
  SimulationChoice,
  DecisionRecord,
  SimulationResult,
  DelayedEffect,
  ScoringConfig,
} from "./types";

export function clampState(state: SimulationState): SimulationState {
  const clamp = (v: number, min = 0, max = 100) => Math.max(min, Math.min(max, v));
  return {
    ...state,
    money: clamp(state.money),
    time: clamp(state.time),
    energy: clamp(state.energy),
    trust: clamp(state.trust),
    growth: clamp(state.growth),
    satisfaction: clamp(state.satisfaction),
    awareness: clamp(state.awareness),
    teamEnergy: clamp(state.teamEnergy),
    operationalQuality: clamp(state.operationalQuality),
    cash: Math.max(0, state.cash),
    customers: Math.max(0, state.customers),
    revenue: Math.max(0, state.revenue),
    costs: Math.max(0, state.costs),
    weeksRemaining: Math.max(0, state.weeksRemaining),
  };
}

export function applyEffects(
  state: SimulationState,
  effects: Partial<SimulationState>
): SimulationState {
  const next = { ...state };
  for (const [key, value] of Object.entries(effects)) {
    if (value !== undefined) {
      (next as unknown as Record<string, number>)[key] =
        ((state as unknown as Record<string, number>)[key] ?? 0) + (value as number);
    }
  }
  return clampState(next);
}

export function applyChoice(
  state: SimulationState,
  choice: SimulationChoice,
  _previousChoiceIds: string[]
): { newState: SimulationState; pendingEffects: DelayedEffect[] } {
  const newState = applyEffects(state, choice.immediateEffects);
  const pendingEffects = choice.delayedEffects ?? [];
  return { newState, pendingEffects };
}

export function applyDelayedEffects(
  state: SimulationState,
  pending: DelayedEffect[],
  currentRoundIndex: number
): { newState: SimulationState; triggered: DelayedEffect[] } {
  const triggered: DelayedEffect[] = [];
  let newState = { ...state };
  for (const effect of pending) {
    if (effect.roundIndex <= currentRoundIndex) {
      newState = applyEffects(newState, effect.effects);
      triggered.push(effect);
    }
  }
  return { newState, triggered };
}

export function calculateScore(state: SimulationState, scoring?: ScoringConfig): number {
  if (scoring) {
    const raw = scoring.dimensions.reduce((sum, dim) => {
      const val = (state as unknown as Record<string, number>)[dim.key as string] ?? 0;
      const clamped = Math.max(0, Math.min(100, val));
      return sum + clamped * dim.weight;
    }, 0);
    const totalWeight = scoring.dimensions.reduce((s, d) => s + d.weight, 0);
    const normalised = totalWeight > 0 ? raw / totalWeight : raw;
    const floor = scoring.scoreFloor ?? 0;
    const ceiling = scoring.scoreCeiling ?? 100;
    return Math.round(Math.max(floor, Math.min(ceiling, normalised)));
  }
  // Default fallback (Coffee Brand style)
  const resourceScore =
    (state.money + state.time + state.energy + state.trust + state.growth) / 5;
  const cashScore = Math.min(100, (state.cash / 50000) * 80);
  const customerScore = Math.min(100, state.customers * 1.2);
  const satisfactionScore = state.satisfaction;
  return Math.round(
    resourceScore * 0.3 +
      cashScore * 0.25 +
      customerScore * 0.25 +
      satisfactionScore * 0.2
  );
}

export function calculatePersonality(decisions: DecisionRecord[]): {
  personality: string;
  explanation: string;
} {
  // Aggregate traits from all decisions that have them
  const totals: Record<string, number> = {};
  const counts: Record<string, number> = {};
  let traitedDecisions = 0;

  for (const d of decisions) {
    if (!d.traits || Object.keys(d.traits).length === 0) continue;
    traitedDecisions++;
    for (const [k, v] of Object.entries(d.traits)) {
      if (typeof v === "number") {
        totals[k] = (totals[k] ?? 0) + v;
        counts[k] = (counts[k] ?? 0) + 1;
      }
    }
  }

  const avg = (key: string) => (counts[key] ? totals[key] / counts[key] : 0);

  const risk = avg("risk");
  const caution = avg("caution");
  const people = avg("people");
  const ethics = avg("ethics");
  const speed = avg("speed");
  const analytical = avg("analytical");
  const collaborative = avg("collaborative");
  const longTerm = avg("longTerm");
  const assertiveness = avg("assertiveness");
  const growth = avg("growth");

  // If no trait data, return generic description
  if (traitedDecisions === 0) {
    return {
      personality: "Adaptive Decision-Maker",
      explanation: "You navigated this simulation with a balanced mix of approaches.",
    };
  }

  // Personality mapping — first match wins
  if (risk > 0.65 && speed > 0.55) {
    return {
      personality: "Fast-Moving Gambler",
      explanation: `You consistently chose high-risk, high-speed options — ${Math.round(risk * 100)}% of your decisions leaned toward bold moves. You trust momentum over analysis.`,
    };
  }
  if (ethics > 0.6 && people > 0.5) {
    return {
      personality: "Principled Leader",
      explanation: `You put ethics and people first across ${Math.round(ethics * 100)}% of your decisions. You're driven by values more than outcomes — a rare and valuable instinct.`,
    };
  }
  if (analytical > 0.6 && caution > 0.5) {
    return {
      personality: "Calculated Builder",
      explanation: `You combined analytical thinking with disciplined caution. You don't move until the data makes sense, and that consistency shows in your results.`,
    };
  }
  if (people > 0.65 && collaborative > 0.55) {
    return {
      personality: "People-First Leader",
      explanation: `You prioritised relationships and collaboration throughout. Trust was your currency, and you spent and invested it carefully.`,
    };
  }
  if (longTerm > 0.6 && caution > 0.5) {
    return {
      personality: "Long-Term Strategist",
      explanation: `You consistently looked past the immediate outcome. Your decisions reflect a preference for sustainable gains over short-term wins.`,
    };
  }
  if (assertiveness > 0.65 && growth > 0.55) {
    return {
      personality: "Opportunity Chaser",
      explanation: `You spotted openings and moved decisively. Your assertiveness and growth orientation drove you toward bigger bets and faster moves.`,
    };
  }
  if (caution > 0.7) {
    return {
      personality: "Cautious Protector",
      explanation: `Safety and stability dominated your thinking. You protected what you had — sometimes at the cost of growth, but always with care.`,
    };
  }
  if (speed > 0.65 && analytical < 0.4) {
    return {
      personality: "Instinct-Driven Operator",
      explanation: `You moved fast and trusted your gut. Analysis played a smaller role — you rely on experience and pattern recognition.`,
    };
  }

  return {
    personality: "Adaptive Decision-Maker",
    explanation: `You showed flexibility across different decision types — sometimes bold, sometimes cautious. Context shaped your approach more than any fixed style.`,
  };
}

export function determineStrongestSkill(state: SimulationState): string {
  const skills: Record<string, number> = {
    "Financial Management": state.money,
    "Time Management": state.time,
    "Team Energy": state.energy,
    "Stakeholder Trust": state.trust,
    "Growth Strategy": state.growth,
  };
  return Object.entries(skills).sort(([, a], [, b]) => b - a)[0][0];
}

export function determineBlindSpot(state: SimulationState): string {
  const skills: Record<string, number> = {
    "Financial Discipline": state.money,
    "Time Allocation": state.time,
    "Energy Management": state.energy,
    "Trust Building": state.trust,
    "Growth Thinking": state.growth,
  };
  return Object.entries(skills).sort(([, a], [, b]) => a - b)[0][0];
}

export function findBestDecision(decisions: DecisionRecord[]): string {
  if (!decisions.length) return "No decisions recorded";
  let best = decisions[0];
  let bestGain = -Infinity;
  for (const d of decisions) {
    const gain =
      (d.resourcesAfter.money - d.resourcesBefore.money) +
      (d.resourcesAfter.time - d.resourcesBefore.time) +
      (d.resourcesAfter.energy - d.resourcesBefore.energy) +
      (d.resourcesAfter.trust - d.resourcesBefore.trust) +
      (d.resourcesAfter.growth - d.resourcesBefore.growth);
    if (gain > bestGain) {
      bestGain = gain;
      best = d;
    }
  }
  return best.choiceLabel;
}

export function findBiggestMistake(decisions: DecisionRecord[]): string {
  if (!decisions.length) return "No decisions recorded";
  let worst = decisions[0];
  let worstGain = Infinity;
  for (const d of decisions) {
    const gain =
      (d.resourcesAfter.money - d.resourcesBefore.money) +
      (d.resourcesAfter.time - d.resourcesBefore.time) +
      (d.resourcesAfter.energy - d.resourcesBefore.energy) +
      (d.resourcesAfter.trust - d.resourcesBefore.trust) +
      (d.resourcesAfter.growth - d.resourcesBefore.growth);
    if (gain < worstGain) {
      worstGain = gain;
      worst = d;
    }
  }
  return worst.choiceLabel;
}

export function validateSimulation(sim: Simulation): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  const lastRoundIndex = sim.rounds.length - 1;

  for (const round of sim.rounds) {
    for (const choice of round.choices) {
      for (const de of choice.delayedEffects ?? []) {
        if (de.roundIndex > lastRoundIndex) {
          errors.push(
            `Sim "${sim.id}" round "${round.id}" choice "${choice.id}": ` +
              `delayedEffect.roundIndex=${de.roundIndex} exceeds lastRoundIndex=${lastRoundIndex} — ` +
              `will only fire via Infinity flush at end-of-game`
          );
        }
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

export function calculateResult(
  simulation: Simulation,
  finalState: SimulationState,
  decisions: DecisionRecord[],
  timing?: {
    completionTimeMs: number;
    targetTimeMs: number;
    decisionTimesMs: number[];
    mode: "quick" | "practice";
  },
  finalConsequenceMessages?: string[]
): SimulationResult {
  const score = calculateScore(finalState, simulation.scoring);
  const { personality, explanation } = calculatePersonality(decisions);

  const sortedRules = [...simulation.resultRules].sort(
    (a, b) => a.priority - b.priority
  );
  const matchedRule =
    sortedRules.find((r) => r.condition(finalState)) ??
    sortedRules[sortedRules.length - 1];

  return {
    simulationId: simulation.id,
    outcome: matchedRule.label,
    outcomeDescription: matchedRule.description,
    score,
    finalState,
    decisions,
    bestDecision: findBestDecision(decisions),
    biggestMistake: findBiggestMistake(decisions),
    strongestSkill: determineStrongestSkill(finalState),
    blindSpot: determineBlindSpot(finalState),
    decisionPersonality: personality,
    personalityExplanation: explanation,
    completedAt: new Date().toISOString(),
    finalConsequenceMessages:
      finalConsequenceMessages && finalConsequenceMessages.length > 0
        ? finalConsequenceMessages
        : undefined,
    completionTimeMs: timing?.completionTimeMs,
    targetTimeMs: timing?.targetTimeMs,
    decisionTimesMs: timing?.decisionTimesMs,
    withinTarget: timing ? timing.completionTimeMs <= timing.targetTimeMs : undefined,
    mode: timing?.mode ?? "practice",
  };
}
