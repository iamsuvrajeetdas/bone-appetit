import { NextResponse } from "next/server";
import { CURRENCY, FLAVOURS, WHOLESALE, wholesaleQuote } from "@/lib/catalog";
import { stripe, baseSession, withErrors, utmFrom } from "@/lib/stripe";

// Bulk order: the server works out the tier price (never the browser) and sends it to Checkout as price_data.
// Same baseSession as retail: billing + shipping address, phone, promo codes, utm tags.
export const POST = withErrors(async (req) => {
  const form = await req.formData();
  const flavour = FLAVOURS.find((f) => f.id === form.get("flavour"));
  const q = wholesaleQuote(form.get("chews"));
  if (!flavour || !q) {
    return new NextResponse(
      `Choose a flavour and ${WHOLESALE.minChews} to ${WHOLESALE.maxChews} chews in steps of ${WHOLESALE.basePackSize}`,
      { status: 400 }
    );
  }

  const origin = req.nextUrl.origin;
  const session = await stripe().checkout.sessions.create({
    ...baseSession(origin, {
      ...utmFrom(form),
      type: "wholesale",
      chews: String(q.chews),
      flavour: flavour.id,
      discount: String(q.discount),
    }),
    cancel_url: `${origin}/wholesale`,
    mode: "payment",
    customer_creation: "always",
    line_items: [
      {
        quantity: q.packs,
        price_data: {
          currency: CURRENCY,
          unit_amount: q.unitCents,
          product_data: { name: `Bone Appétit bulk pack of ${WHOLESALE.basePackSize}, ${flavour.name}` },
        },
      },
    ],
  });
  return NextResponse.redirect(session.url, 303);
});
