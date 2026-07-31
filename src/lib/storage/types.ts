import type { SimulationResult, SimulationAttempt, StoredProgress } from "@/lib/engine/types";

export interface StorageAdapter {
  saveAttempt(attempt: SimulationAttempt): void;
  getAttempts(simulationId: string): SimulationAttempt[];
  getLatestAttempt(simulationId: string): SimulationAttempt | null;
  getAllLatestAttempts(): SimulationAttempt[];
  // saveResult delegates to saveAttempt for backward compat
  saveResult(result: SimulationResult): void;
  getResults(): SimulationResult[];
  saveProgress(progress: StoredProgress): void;
  getProgress(simulationId: string): StoredProgress | null;
  clearProgress(simulationId: string): void;
  getAllProgress(): StoredProgress[];
  hasCompletedSimulation(simulationId: string): boolean;
  isUnlocked(simId: string): boolean;
  clearAll(): void;
}
