import type { AnalyticsAdapter, AnalyticsEvent } from "./types";

export class ConsoleAnalyticsAdapter implements AnalyticsAdapter {
  track(event: AnalyticsEvent) {
    if (process.env.NODE_ENV === "development") {
      console.log("[analytics]", event);
    }
  }
}
