import { simulations } from "@/lib/data/simulations";
import { validateSimulation } from "./engine";

export function runValidation(): void {
  let totalErrors = 0;
  for (const sim of simulations) {
    const { valid, errors } = validateSimulation(sim);
    if (!valid) {
      console.warn(`[validate] ${sim.id}: ${errors.length} warning(s)`);
      errors.forEach((e) => console.warn(" -", e));
      totalErrors += errors.length;
    } else {
      console.log(`[validate] ${sim.id}: OK`);
    }
  }
  console.log(`\n[validate] Total warnings: ${totalErrors}`);
  console.log("[validate] Note: delayed effects with roundIndex > lastRoundIndex are valid — they fire via end-of-game Infinity flush in continueToNext.");
}
