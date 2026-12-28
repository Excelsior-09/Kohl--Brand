declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    ttq?: {
      track: (event: string, data?: Record<string, unknown>) => void;
      page: () => void;
    };
  }
}

export function trackEvent(
  eventName: "PageView" | "ViewContent" | "InitiateCheckout" | "Purchase",
  payload?: Record<string, unknown>
) {
  if (typeof window === "undefined") return;

  try {
    if (typeof window.fbq === "function") {
      window.fbq("track", eventName, payload || {});
    }
    if (window.ttq && typeof window.ttq.track === "function") {
      const ttEvent = eventName === "Purchase" ? "CompletePayment" : eventName;
      window.ttq.track(ttEvent, payload || {});
    }
  } catch {
    // Ignore pixel blocking errors from ad-blockers
  }
}
