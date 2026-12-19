// Creates the 9 products (3 flavours x 3 packs), their one-time + monthly prices, and a customer-portal configuration.
// Safe to re-run: existing lookup keys are reused. Test mode only.
// Run: npm run setup:stripe  (reads .env.local)
import Stripe from "stripe";
import { CURRENCY, FLAVOURS, PACKS, lookupKey } from "../lib/catalog.js";

const key = process.env.STRIPE_SECRET_KEY;
if (!key?.startsWith("sk_test_")) {
  console.error("Set STRIPE_SECRET_KEY to a TEST key (sk_test_...) in .env.local");
  process.exit(1);
}
const stripe = new Stripe(key);

const portalProducts = [];
for (const f of FLAVOURS) {
  for (const p of PACKS) {
    const keys = { once: lookupKey(f.id, p.size, "once"), monthly: lookupKey(f.id, p.size, "monthly") };
    const { data: existing } = await stripe.prices.list({ lookup_keys: Object.values(keys), active: true, expand: ["data.product"] });
    const byKey = Object.fromEntries(existing.map((pr) => [pr.lookup_key, pr]));

    const name = `Bone Appétit ${f.name}, ${p.size} chews`;
    const productId = existing[0]?.product.id ?? (await stripe.products.create({ name, metadata: { flavour: f.id, size: String(p.size) } })).id;
    if (existing[0] && existing[0].product.name !== name) await stripe.products.update(productId, { name }); // keep names in step with data/flavours.json

    // A price whose currency or amount no longer matches the catalog gets replaced; the new one takes over its lookup key.
    for (const [plan, k] of Object.entries(keys)) {
      const old = byKey[k];
      if (old && old.currency === CURRENCY && old.unit_amount === p[plan]) continue;
      byKey[k] = await stripe.prices.create({
        product: productId, currency: CURRENCY, unit_amount: p[plan], lookup_key: k, transfer_lookup_key: true,
        ...(plan === "monthly" ? { recurring: { interval: "month" } } : {}),
      });
      if (old) await stripe.prices.update(old.id, { active: false });
    }

    portalProducts.push({ product: productId, prices: [byKey[keys.monthly].id] });
    console.log(`ok  ${keys.once}  ${keys.monthly}`);
  }
}

// Test coupon for the demo: customers type the code in Checkout's "Add promotion code" field.
const COUPON = { code: "WELCOME10", percent_off: 10 };
const { data: [promo] } = await stripe.promotionCodes.list({ code: COUPON.code, active: true });
if (!promo) {
  const coupon = await stripe.coupons.create({ percent_off: COUPON.percent_off, duration: "once", name: `${COUPON.percent_off}% off your first order` });
  await stripe.promotionCodes.create({ promotion: { type: "coupon", coupon: coupon.id }, code: COUPON.code });
}
console.log(`ok  promotion code ${COUPON.code} (${COUPON.percent_off}% off, first payment only)`);

const portal = await stripe.billingPortal.configurations.create({
  business_profile: { headline: "Bone Appétit: manage your chews" },
  features: {
    customer_update: { enabled: true, allowed_updates: ["email", "address", "shipping"] },
    payment_method_update: { enabled: true },
    invoice_history: { enabled: true },
    subscription_cancel: { enabled: true, mode: "at_period_end" },
    subscription_update: {
      enabled: true,
      default_allowed_updates: ["price"],
      proration_behavior: "none",
      products: portalProducts,
    },
  },
});

console.log(`\nAdd this line to .env.local (and to Vercel env vars):\nBILLING_PORTAL_ID=${portal.id}`);
