import type { AnalyticsAdapter, AnalyticsEvent } from "./types";

export class VercelAnalyticsAdapter implements AnalyticsAdapter {
  track(event: AnalyticsEvent) {
    try {
      if (typeof window !== "undefined" && (window as unknown as Record<string, unknown>).va) {
        ((window as unknown as Record<string, unknown>).va as (e: string, p: Record<string, unknown>) => void)(
          "event",
          { name: event.type, ...event }
        );
      }
    } catch {
      // fail silently
    }
  }
}
