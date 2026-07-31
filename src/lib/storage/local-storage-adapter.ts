"use client";
import type { SimulationResult, SimulationAttempt, StoredProgress } from "@/lib/engine/types";
import type { StorageAdapter } from "./types";

const V = "da:v1";
const ATTEMPTS_KEY = `${V}:attempts`;
const RESULTS_KEY = `${V}:results`; // legacy key, kept for migration
const PROGRESS_KEY = `${V}:progress`;

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export class LocalStorageAdapter implements StorageAdapter {
  // ── Attempt history ──────────────────────────────────────────────────────

  private getAllAttemptsRaw(): SimulationAttempt[] {
    if (!isBrowser()) return [];
    try {
      const raw = localStorage.getItem(ATTEMPTS_KEY);
      if (!raw) return this.migrateFromLegacy();
      return JSON.parse(raw) as SimulationAttempt[];
    } catch {
      return [];
    }
  }

  /** One-time migration from the old results key to the new attempts key */
  private migrateFromLegacy(): SimulationAttempt[] {
    try {
      const raw = localStorage.getItem(RESULTS_KEY);
      if (!raw) return [];
      const old = JSON.parse(raw) as SimulationResult[];
      const attempts: SimulationAttempt[] = old.map((r, i) => ({
        ...r,
        attemptId: `${r.simulationId}-legacy-${i}`,
        attemptNumber: 1,
        startedAt: r.completedAt,
      }));
      localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(attempts));
      localStorage.removeItem(RESULTS_KEY);
      return attempts;
    } catch {
      return [];
    }
  }

  saveAttempt(attempt: SimulationAttempt): void {
    if (!isBrowser()) return;
    try {
      const all = this.getAllAttemptsRaw();
      all.push(attempt);
      localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(all));
    } catch {
      // silently fail
    }
  }

  getAttempts(simulationId: string): SimulationAttempt[] {
    return this.getAllAttemptsRaw()
      .filter((a) => a.simulationId === simulationId)
      .sort((a, b) => a.attemptNumber - b.attemptNumber);
  }

  getLatestAttempt(simulationId: string): SimulationAttempt | null {
    const all = this.getAttempts(simulationId);
    return all.length > 0 ? all[all.length - 1] : null;
  }

  getAllLatestAttempts(): SimulationAttempt[] {
    const raw = this.getAllAttemptsRaw();
    const byId = new Map<string, SimulationAttempt>();
    for (const a of raw) {
      const existing = byId.get(a.simulationId);
      if (!existing || a.attemptNumber > existing.attemptNumber) {
        byId.set(a.simulationId, a);
      }
    }
    return [...byId.values()];
  }

  // ── Backward-compat saveResult / getResults ───────────────────────────────

  saveResult(result: SimulationResult): void {
    if (!isBrowser()) return;
    const prevAttempts = this.getAttempts(result.simulationId);
    const attempt: SimulationAttempt = {
      ...result,
      attemptId: `${result.simulationId}-${Date.now()}`,
      attemptNumber: prevAttempts.length + 1,
      startedAt: result.completedAt,
    };
    this.saveAttempt(attempt);
  }

  getResults(): SimulationResult[] {
    return this.getAllLatestAttempts();
  }

  // ── Progress ──────────────────────────────────────────────────────────────

  saveProgress(progress: StoredProgress): void {
    if (!isBrowser()) return;
    try {
      const all = this.getAllProgress();
      const filtered = all.filter((p) => p.simulationId !== progress.simulationId);
      const updated = [...filtered, progress];
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(updated));
    } catch {
      // silently fail
    }
  }

  getProgress(simulationId: string): StoredProgress | null {
    if (!isBrowser()) return null;
    try {
      const all = this.getAllProgress();
      return all.find((p) => p.simulationId === simulationId) ?? null;
    } catch {
      return null;
    }
  }

  clearProgress(simulationId: string): void {
    if (!isBrowser()) return;
    try {
      const all = this.getAllProgress();
      const filtered = all.filter((p) => p.simulationId !== simulationId);
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(filtered));
    } catch {
      // silently fail
    }
  }

  getAllProgress(): StoredProgress[] {
    if (!isBrowser()) return [];
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return [];
      return JSON.parse(raw) as StoredProgress[];
    } catch {
      return [];
    }
  }

  // ── Utility ───────────────────────────────────────────────────────────────

  hasCompletedSimulation(simulationId: string): boolean {
    return this.getAttempts(simulationId).length > 0;
  }

  isUnlocked(simId: string): boolean {
    if (simId === "coffee-brand") return true;
    return this.hasCompletedSimulation("coffee-brand");
  }

  clearAll(): void {
    if (!isBrowser()) return;
    try {
      localStorage.removeItem(ATTEMPTS_KEY);
      localStorage.removeItem(RESULTS_KEY);
      localStorage.removeItem(PROGRESS_KEY);
    } catch {
      // silently fail
    }
  }
}
