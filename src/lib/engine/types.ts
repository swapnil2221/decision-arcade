export type Difficulty = "Easy" | "Medium" | "Hard";

export type Category =
  | "Business"
  | "Career"
  | "Leadership"
  | "Finance"
  | "Negotiation"
  | "Personal Life"
  | "Crisis Management"
  | "Creator Economy";

export interface SimulationState {
  money: number;
  time: number;
  energy: number;
  trust: number;
  growth: number;
  cash: number;
  revenue: number;
  costs: number;
  customers: number;
  satisfaction: number;
  awareness: number;
  teamEnergy: number;
  operationalQuality: number;
  weeksRemaining: number;
}

export interface DelayedEffect {
  roundIndex: number;
  effects: Partial<SimulationState>;
  message: string;
}

export interface ChoiceTraits {
  risk?: number;          // 0-1: how risky is this choice
  caution?: number;       // 0-1: how cautious
  people?: number;        // 0-1: people/relationship focus
  growth?: number;        // 0-1: growth orientation
  ethics?: number;        // 0-1: ethical reasoning
  speed?: number;         // 0-1: favours speed
  analytical?: number;    // 0-1: data/analysis driven
  collaborative?: number; // 0-1: seeks input
  longTerm?: number;      // 0-1: long-term thinking
  assertiveness?: number; // 0-1: directness/assertiveness
}

export interface SimulationChoice {
  id: string;
  label: string;
  description: string;
  cost?: string;
  immediateEffects: Partial<SimulationState>;
  delayedEffects?: DelayedEffect[];
  explanation: string;
  consequence: string;
  traits?: ChoiceTraits;
}

export interface SimulationRound {
  id: string;
  week: number;
  title: string;
  situation: string;
  context?: string;
  choices: SimulationChoice[];
  dynamicChoices?: (state: SimulationState, previousChoiceIds: string[]) => SimulationChoice[];
}

export interface ResultRule {
  id: string;
  label: string;
  description: string;
  condition: (state: SimulationState) => boolean;
  priority: number;
}

export interface ScoringDimension {
  key: keyof SimulationState;
  weight: number;
  label?: string;
}

export interface ScoringConfig {
  dimensions: ScoringDimension[];
  scoreFloor?: number;
  scoreCeiling?: number;
}

export interface VisibleMetric {
  label: string;
  stateKey: keyof SimulationState;
  format: "cash" | "integer" | "percent" | "score";
  tooltip?: string;
}

export interface Simulation {
  id: string;
  title: string;
  category: Category;
  description: string;
  longDescription: string;
  duration: string;
  difficulty: Difficulty;
  decisions: number;
  comingSoon?: boolean;
  estimatedRelease?: string;
  initialState: SimulationState;
  rounds: SimulationRound[];
  resultRules: ResultRule[];
  scoring?: ScoringConfig;
  visibleMetrics?: VisibleMetric[];
  resultCopy?: {
    skillExplanations?: Partial<Record<string, string>>;
    blindSpotExplanations?: Partial<Record<string, string>>;
    replayFocus?: string;
    suggestedNext?: string;
  };
}

export interface DecisionRecord {
  roundId: string;
  choiceId: string;
  choiceLabel: string;
  resourcesBefore: Pick<SimulationState, "money" | "time" | "energy" | "trust" | "growth">;
  resourcesAfter: Pick<SimulationState, "money" | "time" | "energy" | "trust" | "growth">;
  week: number;
  consequence: string;
  traits?: ChoiceTraits;
}

export interface SimulationResult {
  simulationId: string;
  outcome: string;
  outcomeDescription: string;
  score: number;
  finalState: SimulationState;
  decisions: DecisionRecord[];
  bestDecision: string;
  biggestMistake: string;
  strongestSkill: string;
  blindSpot: string;
  decisionPersonality: string;
  personalityExplanation: string;
  completedAt: string;
  finalConsequenceMessages?: string[];
  // Timing (populated when Quick Challenge mode is used)
  completionTimeMs?: number;
  targetTimeMs?: number;
  decisionTimesMs?: number[];
  withinTarget?: boolean;
  // Mode
  mode?: "quick" | "practice";
}

export interface SimulationAttempt extends SimulationResult {
  attemptId: string;
  attemptNumber: number;
  startedAt: string;
}

export interface StoredProgress {
  simulationId: string;
  currentRoundIndex: number;
  state: SimulationState;
  decisions: DecisionRecord[];
  pendingDelayedEffects: DelayedEffect[];
  startedAt: string;
  startedAtMs?: number;
  elapsedActiveMs?: number;
  decisionTimesMs?: number[];
  mode?: "quick" | "practice";
}

export interface UserResults {
  completedSimulations: SimulationResult[];
}

export type RoadmapCollection =
  | "Business Strategy"
  | "Leadership Under Pressure"
  | "Career Decisions"
  | "Money Decisions"
  | "Negotiation Lab"
  | "Crisis Room"
  | "Creator Economy"
  | "Life Decisions"
  | "Academic Leadership";

export interface FutureSimulation {
  id: string;
  slug: string;
  title: string;
  category: Category;
  secondaryCategory?: Category;
  audienceTags?: string[];
  difficulty: Difficulty;
  decisions: number;
  quickMinutes: number;
  teaser: string;
  status: "coming-soon";
  featured?: boolean;
  suggestedSkills?: string[];
  roadmapCollection?: RoadmapCollection;
}
