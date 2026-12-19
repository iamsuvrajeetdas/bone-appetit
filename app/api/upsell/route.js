import { NextResponse } from "next/server";
import { findItem, itemMetadata } from "@/lib/catalog";
import { stripe, priceId, baseSession, withErrors, UTM_KEYS } from "@/lib/stripe";

// Thank-you page "Subscribe and save 10%": same pack, monthly, same customer, first charge in 30 days.
export const POST = withErrors(async (req) => {
  const form = await req.formData();
  const first = await stripe().checkout.sessions.retrieve(String(form.get("session_id") || ""));
  if (first.mode !== "payment" || first.payment_status !== "paid" || !first.customer) {
    return new NextResponse("Upsell only follows a paid one-time order", { status: 400 });
  }

  const item = findItem(first.metadata.flavour, first.metadata.size, "monthly");
  if (!item) return new NextResponse("Unknown pack", { status: 400 });

  const utm = Object.fromEntries(UTM_KEYS.filter((k) => first.metadata[k]).map((k) => [k, first.metadata[k]]));
  const base = baseSession(req.nextUrl.origin, { ...utm, upsell_from: first.id, ...itemMetadata(item) });
  const session = await stripe().checkout.sessions.create({
    ...base,
    mode: "subscription",
    customer: first.customer,
    line_items: [{ price: await priceId(item.key), quantity: 1 }],
    subscription_data: { trial_period_days: 30, metadata: base.metadata }, // $0 today: they just paid
  });
  return NextResponse.redirect(session.url, 303);
});
