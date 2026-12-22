# Bone Appétit: landing page + Stripe (test mode)

Plan and copy: `../docs/designs/bone-appetit-landing.md`.

## How it works

```mermaid
flowchart TD
  V[Visitor picks a flavour and pack] --> C[Stripe Checkout, test mode]
  C --> W[Webhook confirms the payment]
  C --> T[Thank-you page with upsell or subscription]
  T --> P[Customer portal: change or cancel]
  B[Wholesale page slider] --> C
```

## Run it

1. `npm install`
2. Copy `.env.example` to `.env.local` and paste your **test** secret key (`sk_test_...`). Live keys are refused.
3. `npm run setup:stripe` creates 9 products (3 flavours × 3 packs), their one-time and monthly prices
   (lookup keys like `bone_appetit_peanut_12_monthly`) and a customer-portal configuration.
   Copy the `BILLING_PORTAL_ID=...` line it prints into `.env.local`.
4. Webhook, local: `stripe listen --forward-to localhost:3000/api/webhook`, then put the `whsec_...` it prints in `.env.local`.
5. `npm run dev`, then open http://localhost:3000

## Stripe Dashboard (test mode), once

- Billing > Revenue recovery: turn on **Smart Retries**.
- Settings > Emails: turn on receipts for successful payments.
- Settings > Adaptive Pricing: turn on if your account has it (otherwise checkout charges USD).

## Test

- Buy a one-time 12 pack with `4242 4242 4242 4242`. The thank-you page shows the upsell. Subscribe: $0 today, 30-day trial.
- On a subscription's thank-you page, **Manage subscription** opens the portal (switch flavour or pack, update card, cancel).
- Declined card: `4000 0000 0000 0002`.
- The `stripe listen` terminal shows each webhook event answered with 200.
- Promotion code `WELCOME10` (10% off the first payment) works in Checkout's "Add promotion code" field. `npm run setup:stripe` creates it.
- `/wholesale`: move the slider to 100, 250 and 500 (5%, 10%, 15% off), pay with 4242, and check Checkout charges the same total.
- The wholesale enquiry form creates a Stripe Customer with metadata `type: wholesale_lead` (Customers in the dashboard).
- `npm test` checks the price table (monthly = 10% off) and the wholesale tiers.
- The intro plays once per tab. To see it again: DevTools > Application > Session storage > delete `ba_intro`.

## Content you add (sections stay hidden until then)

- **Facts only you know:** `data/site-settings.json` (India delivery days, shipping note, WhatsApp, Meta Pixel ID,
  contact email, maker, puppy age, opened-pouch days, policy wording). Each empty value keeps its line hidden.
  Policy drafts to start from: `docs/policy-drafts.md`.
- **Reviews section:** hidden unless the Vercel env var `SHOW_REVIEWS=true`.

- **Images:** `public/images/<name>.webp`, or a clip at `public/videos/<name>.mp4` (the photo becomes its poster).
  Until then each slot shows a warm gradient. Names: hero, p1-plastic, p2-rope, p3-wood, i1-ingredients,
  f1-original, f2-peanut-butter, f3-pumpkin, k1-pack6, k2-pack12, k3-pack25, s1-doorstep, w1-wholesale. Rebuild after adding.
- **Flavours and nutrition:** `data/flavours.json`. The `[__]` placeholders turn into numbers once you fill `nutrition`
  from your own lab test. A new flavour also needs `npm run setup:stripe` so Stripe has its prices.
- **Wholesale numbers:** `data/wholesale.json` (pack of 25 at $110, 100 to 1,000 chews, tiers 5/10/15% at 100/250/500).
  The page and the checkout both read it.

- **Video:** put a clip at `public/videos/dogs.mp4` (muted, under ~10 MB), then rebuild. The "Chew time" section appears.
- **Reviews:** add real customer reviews to `data/reviews.json` as
  `[{ "name": "Priya", "pet": "Bruno, 4-month lab", "country": "UK", "rating": 5, "text": "..." }]`.
  Only real ones: made-up reviews are illegal in the US (FTC rule, 2024) and UK.
- **Recent-purchase popup:** reads real completed orders from Stripe (first name + country only). No orders, no popup.

## Ads

Ad links can carry `utm_source`, `utm_medium`, `utm_campaign` and `utm_content`. They are saved on each Stripe order
(and its upsell) as metadata, so you can see which ad sold what. Checkout also accepts promotion codes: create one per
campaign in Stripe > Product catalog > Coupons.

## Deploy (Vercel)

Set `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `BILLING_PORTAL_ID` and `SHIP_TO` as env vars, and add a
Dashboard webhook endpoint `https://<your-domain>/api/webhook` for `checkout.session.completed`, `invoice.paid` and
`invoice.payment_failed`.

## Not built (pitch as next)

- "Subscribe and save" follow-up email: Stripe doesn't send marketing emails; trigger it from the webhook through an email service.
- Order storage: the webhook only logs events, and it skips repeat events only within one running server.
- Custom Radar rules: not available on Indian accounts, so don't claim them.
