import { AnalyticsEvent, AnalyticsParams } from "@/types";

/**
 * Track custom events to Google Analytics 4
 * Wrapper around gtag for type safety and consistency
 *
 * Usage:
 *   trackEvent("apply_click", { section: "hero" })
 *   trackEvent("faq_open", { question: "Who can join?" })
 */
export function trackEvent(eventName: AnalyticsEvent, params?: AnalyticsParams): void {
  // Only track in production or when GA_ID is set
  if (typeof window === "undefined") return;

  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  if (!gaId) {
    // Dev warning
    if (process.env.NODE_ENV === "development") {
      console.log(`[Analytics] Event: ${eventName}`, params);
    }
    return;
  }

  // Send to GA4
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}

/**
 * Track page view (automatically handled by Next.js, but useful for SPAs)
 */
export function trackPageView(url: string): void {
  if (typeof window === "undefined") return;

  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  if (!gaId) return;

  if (typeof window.gtag === "function") {
    window.gtag("config", gaId, {
      page_path: url,
    });
  }
}

/**
 * Extend Window interface for gtag
 */
declare global {
  interface Window {
    gtag?: (
      command: string,
      targetId: string,
      config?: Record<string, unknown>
    ) => void;
  }
}
