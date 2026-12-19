"use client";

import { useEffect, useState } from "react";
import { FLAVOURS, PACKS, inr, perChew } from "@/lib/catalog";
import Media from "./Media";
import UtmFields from "./UtmFields";

// Lowest price per chew, so the badge is a fact, not a claim.
const BEST_VALUE = PACKS.reduce((a, b) => (b.once / b.size < a.once / a.size ? b : a)).size;

export default function Pricing({ packImages = {} }) {
  const [plan, setPlan] = useState("once");
  const [flavour, setFlavour] = useState(FLAVOURS[0].id);

  // "Subscribe and save 10%" buttons link to #plan-monthly: open the monthly tab and land on it.
  useEffect(() => {
    const sync = () => location.hash === "#plan-monthly" && setPlan("monthly");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <section id="pricing" className="section dark">
      <div className="wrap">
      <p className="kicker">[ Choose a pack ]</p>
      <h2>
        Pick a size. <i>Buy once, or save 10% on repeat.</i>
      </h2>

      <fieldset className="chips">
        <legend>Flavour</legend>
        {FLAVOURS.map((f) => (
          <label key={f.id} className={flavour === f.id ? "chip on" : "chip"}>
            <input type="radio" name="flavour-pick" value={f.id} checked={flavour === f.id} onChange={() => setFlavour(f.id)} />
            {f.name}
          </label>
        ))}
      </fieldset>

      <div id="plan-monthly" className="tabs" role="tablist" aria-label="Purchase type">
        <button type="button" role="tab" aria-selected={plan === "once"} className={plan === "once" ? "on" : ""} onClick={() => setPlan("once")}>
          One-time
        </button>
        <button type="button" role="tab" aria-selected={plan === "monthly"} className={plan === "monthly" ? "on" : ""} onClick={() => setPlan("monthly")}>
          Subscribe and <span className="save">save 10%</span>
        </button>
      </div>

      <div className="cards">
        {PACKS.map((p) => (
          <form key={p.size} action="/api/checkout" method="post" className="card" data-tilt>
            <input type="hidden" name="flavour" value={flavour} />
            <input type="hidden" name="size" value={p.size} />
            <input type="hidden" name="plan" value={plan} />
            <UtmFields />
            {p.size === BEST_VALUE && <span className="badge">Best value</span>}
            <Media m={packImages[p.size]} alt={`Pack of ${p.size} chews`} className="pack-img" />
            <h3>{p.size} chews</h3>
            <p className="price">
              {inr(p[plan])}
              {plan === "monthly" && <span>/month</span>}
            </p>
            {plan === "monthly" && <p className="was">{inr(p.once)} one-time</p>}
            <p className="each">{inr(perChew(p[plan], p.size))} per chew</p>
            <button type="submit" className="btn">
              {plan === "once" ? "Buy now" : "Subscribe"}
            </button>
          </form>
        ))}
      </div>

      <p className="note">Secure checkout by Stripe. Subscribers can switch or cancel any time.</p>
      <p className="note">Prices in Indian rupees. Checkout can show your local currency.</p>
      </div>
    </section>
  );
}
