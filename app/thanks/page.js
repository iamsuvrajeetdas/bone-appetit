import Link from "next/link";
import { FLAVOURS, SETTINGS, findItem, inr } from "@/lib/catalog";
import { stripe } from "@/lib/stripe";
import { PixelPurchase } from "../Tracking";

export const dynamic = "force-dynamic";
export const metadata = { title: "Thank you", robots: { index: false } };

function money(amount, currency) {
  return new Intl.NumberFormat("en", { style: "currency", currency: currency.toUpperCase() }).format(amount / 100);
}

export default async function Thanks({ searchParams }) {
  const { session_id } = await searchParams;
  let session;
  try {
    session = session_id && (await stripe().checkout.sessions.retrieve(session_id));
  } catch {
    session = null;
  }
  if (!session) {
    return (
      <main className="thanks">
        <h1>We couldn&rsquo;t find that order.</h1>
        <Link href="/">Back to the shop</Link>
      </main>
    );
  }

  const { flavour, size } = session.metadata;
  const flavourName = FLAVOURS.find((f) => f.id === flavour)?.name ?? flavour;
  const monthly = findItem(flavour, size, "monthly");
  const isOneTimePaid = session.mode === "payment" && session.payment_status === "paid";
  const isWholesale = session.metadata.type === "wholesale";

  return (
    <main className="thanks">
      <h1>
        Thank you <i>for your order.</i>
      </h1>
      <div className="summary">
        <p>
          {isWholesale
            ? `Bulk order · ${session.metadata.chews} chews · ${flavourName} · ${session.metadata.discount}% off`
            : `${size} chews · ${flavourName} · ${session.mode === "subscription" ? "monthly subscription" : "one-time"}`}
        </p>
        <p>
          Paid today: <strong>{money(session.amount_total ?? 0, session.currency ?? "inr")}</strong>
        </p>
        {session.customer_details?.email && <p>Receipt to {session.customer_details.email}</p>}
      </div>

      {isOneTimePaid && monthly && (
        <form action="/api/upsell" method="post" className="upsell">
          <input type="hidden" name="session_id" value={session.id} />
          <h2>Subscribe and save 10%</h2>
          <p>
            Get your {size} pack every month for {inr(monthly.amount)} (10% off).
          </p>
          <p className="note">Nothing more to pay today. Your first monthly pack is charged in 30 days.</p>
          <button type="submit" className="btn">Subscribe and save 10%</button>
        </form>
      )}

      {session.payment_status === "paid" && (
        <PixelPurchase value={(session.amount_total ?? 0) / 100} currency={(session.currency ?? "inr").toUpperCase()} id={session.id} />
      )}

      {session.mode === "subscription" && <p>Switch pack or flavour, or cancel, any time from Manage subscription.</p>}
      {session.mode === "subscription" && (
        <form action="/api/portal" method="post">
          <input type="hidden" name="session_id" value={session.id} />
          <button type="submit" className="btn ghost">Manage subscription</button>
        </form>
      )}

      {SETTINGS.reviewRequestDays && <p>We&rsquo;ll ask how your dog liked it in about {SETTINGS.reviewRequestDays} days.</p>}
      <Link href="/">Back to the shop</Link>
    </main>
  );
}
