export type AnalyticsEvent =
  | { type: "page_viewed"; page: string }
  | { type: "simulation_viewed"; simulationId: string }
  | { type: "simulation_started"; simulationId: string; mode: "quick" | "practice" }
  | { type: "mode_selected"; mode: "quick" | "practice" }
  | { type: "round_completed"; simulationId: string; roundIndex: number }
  | { type: "simulation_completed"; simulationId: string; score: number; mode: "quick" | "practice" }
  | { type: "simulation_abandoned"; simulationId: string; roundIndex: number }
  | { type: "result_shared"; simulationId: string }
  | { type: "feedback_clicked" }
  | { type: "educator_pilot_clicked" }
  | { type: "team_pilot_clicked" };

export interface AnalyticsAdapter {
  track(event: AnalyticsEvent): void;
}
