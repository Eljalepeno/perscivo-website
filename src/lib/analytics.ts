import { siteConfig } from "@/config/site.config";

/**
 * Provider-agnostic analytics wrapper.
 *
 * This intentionally does NOT hard-wire a vendor. Wire one provider in
 * `dispatch()` below (GA4, Segment, PostHog, Plausible, etc.) — every call
 * site in the app already calls `track()`, so no other file needs to change.
 *
 * Event names are UPPER_SNAKE_CASE nouns + verb, matching the event naming
 * used in the Perscivo product app's analytics events table.
 */

export type AnalyticsEvent =
  | "PAGE_VIEW"
  | "TRIAL_CTA_CLICK"
  | "WEB_APP_CTA_CLICK"
  | "SIGN_IN_CLICK"
  | "PRICING_VIEWED"
  | "FAQ_ITEM_TOGGLED"
  | "CONTACT_FORM_SUBMIT"
  | "SCREENSHOT_VIEWED"
  | "FOOTER_LINK_CLICK";

export interface AnalyticsPayload {
  [key: string]: string | number | boolean | undefined;
}

function dispatch(event: AnalyticsEvent, payload: AnalyticsPayload): void {
  if (!siteConfig.analytics.enabled) return;

  // --- Wire your provider here ---
  // Example (GA4 via gtag.js loaded in index.html):
  // if (typeof window !== "undefined" && "gtag" in window) {
  //   (window as any).gtag("event", event, payload);
  // }
  //
  // Example (Segment):
  // if (typeof window !== "undefined" && "analytics" in window) {
  //   (window as any).analytics.track(event, payload);
  // }

  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.debug("[analytics]", event, payload);
  }
}

export function track(event: AnalyticsEvent, payload: AnalyticsPayload = {}): void {
  dispatch(event, { ...payload, timestamp: Date.now() });
}

export function trackPageView(path: string): void {
  track("PAGE_VIEW", { path });
}
