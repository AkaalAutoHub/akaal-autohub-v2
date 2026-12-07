/**
 * Google Ads conversions, sent from the site itself (owner, 2026-12-07).
 *
 * GTM (GTM-K4RRX32S) loads the Google tag for AW-17751753509; that tag also
 * handles gtag('event','conversion') calls, so the conversions are sent here
 * and GTM holds NO conversion tags. Adding Ads conversion tags in GTM as well
 * would count every call and booking twice.
 *
 * The dataLayer events are still pushed so GTM can use them for anything else.
 * No personal details are sent, only the service slug and booking reference.
 */
export const PHONE_CLICK_EVENT = "phone_click";
export const BOOKING_EVENT = "booking_submitted";

export const ADS_ID = "AW-17751753509";
/** Labels of the Google Ads conversion actions "Website – Phone Click" and "Website – Booking Request". */
export const PHONE_CLICK_SEND_TO = `${ADS_ID}/VtSYCOuO_8UdEKWG2ZBC`;
export const BOOKING_SEND_TO = `${ADS_ID}/0I2kCOiO_8UdEKWG2ZBC`;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Called only after /api/book has saved the booking, so failed submits never
 * count. The reference is the Ads transaction ID, so Google Ads drops a
 * duplicate if the same booking is ever reported twice.
 */
export function trackBooking(service: string, reference: string) {
  (window.dataLayer ??= []).push({ event: BOOKING_EVENT, booking_service: service, booking_ref: reference });
  window.gtag?.("event", "conversion", { send_to: BOOKING_SEND_TO, transaction_id: reference });
}

/**
 * Inline script for the root layout: one capture-phase listener reports a tap
 * on any tel: link, so the dozen server-rendered phone links need no client JS.
 */
export const phoneClickInit = `document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href^="tel:"]');if(!a)return;(window.dataLayer=window.dataLayer||[]).push({event:'${PHONE_CLICK_EVENT}'});if(typeof window.gtag==='function')window.gtag('event','conversion',{send_to:'${PHONE_CLICK_SEND_TO}'});},true);`;
