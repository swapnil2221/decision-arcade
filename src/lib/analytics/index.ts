import { ConsoleAnalyticsAdapter } from "./console-adapter";
import { VercelAnalyticsAdapter } from "./vercel-adapter";
import type { AnalyticsAdapter } from "./types";

const adapter: AnalyticsAdapter =
  process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === "1"
    ? new VercelAnalyticsAdapter()
    : new ConsoleAnalyticsAdapter();

export const analytics = adapter;
export function track(event: Parameters<AnalyticsAdapter["track"]>[0]) {
  analytics.track(event);
}
export type { AnalyticsEvent } from "./types";
