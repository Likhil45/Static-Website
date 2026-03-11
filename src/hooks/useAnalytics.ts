/**
 * Optional: fire events to GA4 or your analytics provider.
 * Set VITE_GA_MEASUREMENT_ID and load gtag or use your analytics SDK.
 */
const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID

export function useAnalytics() {
  const track = (event: string, params?: Record<string, unknown>) => {
    if (typeof window !== 'undefined' && (window as unknown as { gtag?: (a: string, b: string, c: object) => void }).gtag && GA_ID) {
      (window as unknown as { gtag: (a: string, b: string, c: object) => void }).gtag('event', event, params ?? {})
    }
  }

  return {
    trackFormStart: () => track('form_start', { form_name: 'lead_capture' }),
    trackFormSubmit: () => track('form_submit', { form_name: 'lead_capture' }),
    trackFormError: (message?: string) => track('form_error', { form_name: 'lead_capture', message }),
  }
}
