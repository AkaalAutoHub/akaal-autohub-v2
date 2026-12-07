import { afterEach, describe, expect, it, vi } from "vitest";
import { BOOKING_SEND_TO, phoneClickInit, PHONE_CLICK_SEND_TO, trackBooking } from "./analytics";

type Listener = (e: { target: unknown }) => void;

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("trackBooking", () => {
  it("sends the booking conversion with the reference as transaction ID", () => {
    const gtag = vi.fn();
    const win: { dataLayer?: unknown[]; gtag: typeof gtag } = { gtag };
    vi.stubGlobal("window", win);

    trackBooking("brakes", "AK-1234");

    expect(win.dataLayer).toEqual([{ event: "booking_submitted", booking_service: "brakes", booking_ref: "AK-1234" }]);
    expect(gtag).toHaveBeenCalledWith("event", "conversion", { send_to: BOOKING_SEND_TO, transaction_id: "AK-1234" });
  });

  it("does not throw when the Google tag is blocked", () => {
    vi.stubGlobal("window", {});
    expect(() => trackBooking("brakes", "AK-1")).not.toThrow();
  });
});

describe("phoneClickInit", () => {
  function run(target: unknown) {
    const listeners: Listener[] = [];
    const gtag = vi.fn();
    const win: { dataLayer?: unknown[]; gtag: typeof gtag } = { gtag };
    const doc = { addEventListener: (_: string, fn: Listener) => listeners.push(fn) };
    new Function("window", "document", phoneClickInit)(win, doc);
    listeners.forEach((fn) => fn({ target }));
    return { win, gtag };
  }

  it("sends the phone conversion on a tel: tap", () => {
    const { win, gtag } = run({ closest: () => ({}) });
    expect(win.dataLayer).toEqual([{ event: "phone_click" }]);
    expect(gtag).toHaveBeenCalledWith("event", "conversion", { send_to: PHONE_CLICK_SEND_TO });
  });

  it("ignores taps on anything else", () => {
    const { win, gtag } = run({ closest: () => null });
    expect(win.dataLayer).toBeUndefined();
    expect(gtag).not.toHaveBeenCalled();
  });
});
