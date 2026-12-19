import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

// shortcut: in-memory dedupe resets on restart and isn't shared across server instances; use a database table when orders are stored.
const seen = new Set();

export async function POST(req) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return new NextResponse("STRIPE_WEBHOOK_SECRET is not set", { status: 500 });

  let event;
  try {
    event = stripe().webhooks.constructEvent(await req.text(), req.headers.get("stripe-signature"), secret);
  } catch (err) {
    return new NextResponse(`Bad signature: ${err.message}`, { status: 400 });
  }

  if (seen.has(event.id)) return NextResponse.json({ received: true, duplicate: true });
  seen.add(event.id);

  const o = event.data.object;
  switch (event.type) {
    case "checkout.session.completed":
      console.log(`[order] ${o.id} ${o.mode} ${o.metadata?.flavour} x${o.metadata?.size} ${o.amount_total} ${o.currency} customer=${o.customer}`);
      break;
    case "invoice.paid":
      console.log(`[renewal paid] ${o.id} ${o.amount_paid} ${o.currency} customer=${o.customer}`);
      break;
    case "invoice.payment_failed":
      // Smart Retries (Dashboard) retries the card; nothing to do here yet.
      console.log(`[renewal failed] ${o.id} attempt=${o.attempt_count} customer=${o.customer}`);
      break;
  }
  return NextResponse.json({ received: true });
}
