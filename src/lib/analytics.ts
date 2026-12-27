export type PortfolioAnalyticsEvent =
  | "contact_form_submit"
  | "contact_form_success"
  | "hire_me_cta_click"
  | "hire_me_click"
  | "service_enquiry_click"
  | "service_cta_click"
  | "project_case_study_open"
  | "email_link_click"
  | "phone_link_click"
  | "resume_download";

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetOrName: string | Date,
      params?: Record<string, string | number | boolean>
    ) => void;
  }
}

/**
 * Privacy-conscious event helper: dispatches GA4 events ONLY when the owner has
 * explicitly configured NEXT_PUBLIC_GA_MEASUREMENT_ID and gtag is mounted.
 * Avoids sending unnecessary personal info.
 */
export function trackPortfolioEvent(
  eventName: PortfolioAnalyticsEvent,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;
  if (!process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}
