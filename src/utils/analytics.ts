export interface AnalyticsEventParams {
  motorcycle_name?: string;
  motorcycle_category?: string;
  page_location?: string;
  cta_position?: string;
  seminova_model?: string;
  service_name?: string;
  [key: string]: unknown;
}

export function trackEvent(eventName: string, params: AnalyticsEventParams = {}) {
  const payload = {
    event: eventName,
    timestamp: new Date().toISOString(),
    page_location: window.location.pathname,
    ...params,
  };

  // Google Analytics / GTM dataLayer dispatch
  if (typeof window !== 'undefined') {
    const win = window as unknown as { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void };
    if (win.dataLayer && Array.isArray(win.dataLayer)) {
      win.dataLayer.push(payload);
    }
    if (typeof win.gtag === 'function') {
      win.gtag('event', eventName, payload);
    }
    if (typeof win.fbq === 'function') {
      win.fbq('trackCustom', eventName, payload);
    }
  }

  // Development telemetry log
  if (process.env.NODE_ENV !== 'production') {
    console.debug(`[Analytics Event] ${eventName}:`, payload);
  }
}
