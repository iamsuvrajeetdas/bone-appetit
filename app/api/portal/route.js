import { NextResponse } from "next/server";
import { stripe, withErrors } from "@/lib/stripe";

export const POST = withErrors(async (req) => {
  const form = await req.formData();
  const sessionId = String(form.get("session_id") || "");
  const checkout = await stripe().checkout.sessions.retrieve(sessionId);
  if (!checkout.customer) return new NextResponse("No customer on this order", { status: 400 });

  const portal = await stripe().billingPortal.sessions.create({
    customer: checkout.customer,
    return_url: `${req.nextUrl.origin}/thanks?session_id=${encodeURIComponent(sessionId)}`,
    ...(process.env.BILLING_PORTAL_ID && { configuration: process.env.BILLING_PORTAL_ID }),
  });
  return NextResponse.redirect(portal.url, 303);
});
