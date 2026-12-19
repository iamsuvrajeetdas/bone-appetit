import { NextResponse } from "next/server";
import { FLAVOURS } from "@/lib/catalog";
import { stripe } from "@/lib/stripe";

// Real completed orders only, for the "recent purchases" popup. First name + country, nothing else leaves the server.
// shortcut: per-instance 60s cache; fine for a landing page, use a shared cache if traffic grows.
let cache = { at: 0, items: [] };

export async function GET() {
  if (Date.now() - cache.at > 60_000) {
    try {
      const { data } = await stripe().checkout.sessions.list({ status: "complete", limit: 20 });
      cache = {
        at: Date.now(),
        items: data
          .filter((s) => !s.metadata?.upsell_from) // count each buyer once
          .slice(0, 10)
          .map((s) => ({
            name: (s.customer_details?.name || "Someone").split(" ")[0],
            country:
              s.collected_information?.shipping_details?.address?.country ||
              s.customer_details?.address?.country ||
              "",
            size: s.metadata?.size,
            flavour: FLAVOURS.find((f) => f.id === s.metadata?.flavour)?.name,
            subscribed: s.mode === "subscription",
            at: s.created * 1000,
          }))
          .filter((x) => x.size && x.flavour),
      };
    } catch {
      return NextResponse.json({ items: [] }); // no key / Stripe down: popup simply stays hidden
    }
  }
  return NextResponse.json({ items: cache.items });
}
