/**
 * UTM Parameter Handling
 * Capture visit source and append to Apply URL for attribution tracking
 */

const UTM_STORAGE_KEY = "sellixa_utm_params";

export interface UTMParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  ref?: string; // Short reference (e.g., "instagram", "whatsapp", "poster")
}

/**
 * Capture UTM parameters from URL on first page load
 * Store in sessionStorage for the duration of the visit
 *
 * Call this in _app or layout on mount
 */
export function captureUTMParams(): void {
  if (typeof window === "undefined") return;

  // Check if already captured in this session
  try {
    const existing = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (existing) return; // Already captured
  } catch (e) {
    // SessionStorage not available (incognito mode, etc.)
    if (process.env.NODE_ENV === "development") {
      console.warn("[UTM] SessionStorage not available:", e);
    }
    return;
  }

  // Parse URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const params: UTMParams = {};

  if (urlParams.has("utm_source")) params.utm_source = urlParams.get("utm_source")!;
  if (urlParams.has("utm_medium")) params.utm_medium = urlParams.get("utm_medium")!;
  if (urlParams.has("utm_campaign")) params.utm_campaign = urlParams.get("utm_campaign")!;
  if (urlParams.has("ref")) params.ref = urlParams.get("ref")!;

  // If any params found, store them
  if (Object.keys(params).length > 0) {
    try {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(params));
      if (process.env.NODE_ENV === "development") {
        console.log("[UTM] Captured params:", params);
      }
    } catch (e) {
      // Silent fail
    }
  }
}

/**
 * Retrieve stored UTM parameters
 */
export function getStoredUTMParams(): UTMParams | null {
  if (typeof window === "undefined") return null;

  try {
    const stored = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!stored) return null;
    return JSON.parse(stored);
  } catch (e) {
    return null;
  }
}

/**
 * Append stored UTM parameters to a URL
 * Use this when constructing the Apply button link
 *
 * Example:
 *   const applyUrl = appendUTMParams("https://forms.gle/abc123")
 *   // Returns: "https://forms.gle/abc123?utm_source=instagram&ref=story"
 */
export function appendUTMParams(baseUrl: string): string {
  if (!baseUrl) return baseUrl;

  const params = getStoredUTMParams();
  if (!params || Object.keys(params).length === 0) {
    return baseUrl;
  }

  const url = new URL(baseUrl);
  Object.entries(params).forEach(([key, value]) => {
    if (value) {
      url.searchParams.set(key, value);
    }
  });

  return url.toString();
}

/**
 * Clear stored UTM parameters (optional, for testing)
 */
export function clearUTMParams(): void {
  if (typeof window === "undefined") return;

  try {
    sessionStorage.removeItem(UTM_STORAGE_KEY);
  } catch (e) {
    // Silent fail
  }
}
