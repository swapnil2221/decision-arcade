// Re-export shim — all logic moved to src/lib/storage/local-storage-adapter.ts
// Kept for backward compatibility
"use client";
import { storage } from "@/lib/storage/index";
import type { SimulationResult, StoredProgress } from "@/lib/engine/types";

export function saveResult(result: SimulationResult): void {
  storage.saveResult(result);
}
export function getResults(): SimulationResult[] {
  return storage.getResults();
}
export function saveProgress(progress: StoredProgress): void {
  storage.saveProgress(progress);
}
export function getProgress(simulationId: string): StoredProgress | null {
  return storage.getProgress(simulationId);
}
export function clearProgress(simulationId: string): void {
  storage.clearProgress(simulationId);
}
export function getAllProgress(): StoredProgress[] {
  return storage.getAllProgress();
}
export function hasCompletedSimulation(simulationId: string): boolean {
  return storage.hasCompletedSimulation(simulationId);
}
export function isSimulationUnlocked(sim: { id: string; comingSoon?: boolean }): boolean {
  if (sim.comingSoon) return false;
  return storage.isUnlocked(sim.id);
}
