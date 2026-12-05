/**
 * dataLayer events for Google Tag Manager (GTM-K4RRX32S). The Google Ads
 * conversion tags in GTM fire on these Custom Event names, so renaming one
 * silently stops that conversion counting: change GTM's trigger in the same go.
 * No personal details are sent, only the service slug and booking reference.
 */
export const PHONE_CLICK_EVENT = "phone_click";
export const BOOKING_EVENT = "booking_submitted";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * Pushed only after /api/book has saved the booking, so failed submits never
 * count. The reference can be the Ads transaction ID, so Google Ads drops a
 * duplicate if the same booking is ever reported twice.
 */
export function trackBooking(service: string, reference: string) {
  (window.dataLayer ??= []).push({ event: BOOKING_EVENT, booking_service: service, booking_ref: reference });
}

/**
 * Inline script for the root layout: one capture-phase listener reports a tap
 * on any tel: link, so the dozen server-rendered phone links need no client JS.
 */
export const phoneClickInit = `document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href^="tel:"]');if(a)(window.dataLayer=window.dataLayer||[]).push({event:'${PHONE_CLICK_EVENT}'});},true);`;
