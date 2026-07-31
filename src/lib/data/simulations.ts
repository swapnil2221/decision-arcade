import type { Simulation } from "@/lib/engine/types";
import { coffeeSimulation } from "./coffeeSimulation";
import { negotiateRaiseSimulation } from "./sims/negotiateRaise";
import { startupPivotSimulation } from "./sims/startupPivot";
import { teamConflictSimulation } from "./sims/teamConflict";
import { investPortfolioSimulation } from "./sims/investPortfolio";
import { vendorNegotiationSimulation } from "./sims/vendorNegotiation";
import { lifeBalanceSimulation } from "./sims/lifeBalance";
import { prCrisisSimulation } from "./sims/prCrisis";
import { youtubeChannelSimulation } from "./sims/youtubeChannel";
import { manageUpSimulation } from "./sims/manageUp";
import { boardMeetingSimulation } from "./sims/boardMeeting";
import { freelanceFeastSimulation } from "./sims/freelanceFeast";

export const simulations: Simulation[] = [
  coffeeSimulation,
  negotiateRaiseSimulation,
  startupPivotSimulation,
  teamConflictSimulation,
  investPortfolioSimulation,
  vendorNegotiationSimulation,
  lifeBalanceSimulation,
  prCrisisSimulation,
  youtubeChannelSimulation,
  manageUpSimulation,
  boardMeetingSimulation,
  freelanceFeastSimulation,
];

export function getSimulationById(id: string): Simulation | undefined {
  return simulations.find((s) => s.id === id);
}
