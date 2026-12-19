"use client";

import Script from "next/script";
import { useEffect } from "react";
import { SETTINGS } from "@/lib/catalog";

// Vercel Web Analytics and Speed Insights (free tier; both must be switched on in the Vercel project), plus the Meta
// Pixel once data/site-settings.json has a metaPixelId. All load after the page is interactive.
export default function Tracking() {
  const id = SETTINGS.metaPixelId;
  return (
    <>
      <Script src="/_vercel/insights/script.js" strategy="lazyOnload" />
      <Script src="/_vercel/speed-insights/script.js" strategy="lazyOnload" />
      {id && (
        <Script id="meta-pixel" strategy="lazyOnload">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(id)});fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}

// Fired once on the thank-you page with what Stripe actually charged.
export function PixelPurchase({ value, currency, id }) {
  useEffect(() => {
    if (!SETTINGS.metaPixelId) return;
    const key = `ba_px_${id}`; // a reload of the thank-you page doesn't count the sale twice
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    const send = () => window.fbq?.("track", "Purchase", { value, currency }, { eventID: id });
    window.fbq ? send() : setTimeout(send, 3000);
  }, [value, currency, id]);
  return null;
}
