import { NextResponse } from "next/server";
import { findItem, itemMetadata } from "@/lib/catalog";
import { stripe, priceId, baseSession, withErrors, utmFrom } from "@/lib/stripe";

// Landing-page form posts here; we redirect the browser to Stripe Checkout.
export const POST = withErrors(async (req) => {
  const form = await req.formData();
  const item = findItem(form.get("flavour"), form.get("size"), form.get("plan"));
  if (!item) return new NextResponse("Unknown pack", { status: 400 });

  const dog = form.get("dog_size");
  const dogMeta = ["small", "medium", "large"].includes(dog) ? { dog_size: dog } : {}; // buy-box helper choice, nothing else about the dog
  const base = baseSession(req.nextUrl.origin, { ...utmFrom(form), ...itemMetadata(item), ...dogMeta });
  const line_items = [{ price: await priceId(item.key), quantity: 1 }];
  const params =
    item.plan === "once"
      ? {
          ...base,
          mode: "payment",
          line_items,
          customer_creation: "always", // the thank-you upsell reuses this customer
        }
      : {
          ...base,
          mode: "subscription",
          line_items,
          subscription_data: { metadata: base.metadata },
        };

  const session = await stripe().checkout.sessions.create(params);
  return NextResponse.redirect(session.url, 303);
});
