import { NextResponse } from "next/server";
import { parseEnquiry } from "@/lib/wholesale";
import { inr, wholesaleQuote } from "@/lib/catalog";
import { stripe, withErrors, utmFrom } from "@/lib/stripe";

// Wholesale enquiry: becomes a Stripe Customer tagged wholesale_lead, so every lead shows up in the dashboard.
// The founder replies with a Stripe Invoice at a custom price; this code sends no email.
export const POST = withErrors(async (req) => {
  const form = await req.formData();
  const lead = parseEnquiry(form);
  const back = new URL("/wholesale", req.nextUrl.origin);
  if (!lead) {
    back.searchParams.set("error", "1");
    back.hash = "bulk";
    return NextResponse.redirect(back, 303);
  }
  const quote = wholesaleQuote(lead.chews); // priced on the server; null for an out-of-range quantity
  const { name, email, ...details } = lead;
  await stripe().customers.create({
    name,
    email,
    metadata: {
      type: "wholesale_lead",
      ...details,
      ...(quote && { quote: `${inr(quote.totalCents)} at ${quote.discount}% off` }),
      ...utmFrom(form),
    },
  });
  back.searchParams.set("sent", "1");
  back.hash = "bulk";
  return NextResponse.redirect(back, 303);
});
