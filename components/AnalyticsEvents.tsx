"use client";
import { useEffect } from "react";

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

/** Event names only, never names, addresses or form contents. */
function track(event: string, params: Record<string, string> = {}) {
  const w = window as DataLayerWindow;
  (w.dataLayer = w.dataLayer || []).push({ event, page_path: window.location.pathname, ...params });
}

/**
 * Records intent (calls, emails, opening the booking page) from link clicks.
 *
 * Completed conversions come only from a success message sent by FieldR, so a
 * lead is never counted because someone opened a form. FieldR does not send
 * these messages yet. It needs to post, to the parent page, after a successful save:
 *   { type: "fieldr:intake:submitted" }   or   { type: "fieldr:booking:confirmed" }
 */
export default function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      const href = a?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) track("click_to_call");
      else if (href.startsWith("mailto:")) track("email_clicked");
      else if (href.startsWith("https://www.fieldr.ca/book/")) track("booking_started");
    };
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://www.fieldr.ca") return;
      const type = (e.data as { type?: string } | null)?.type;
      if (type === "fieldr:intake:submitted") { track("quote_requested"); track("generate_lead", { lead_source: "quote_form" }); }
      if (type === "fieldr:booking:confirmed") { track("booking_completed"); track("generate_lead", { lead_source: "online_booking" }); }
    };
    document.addEventListener("click", onClick);
    window.addEventListener("message", onMessage);
    return () => { document.removeEventListener("click", onClick); window.removeEventListener("message", onMessage); };
  }, []);
  return null;
}
