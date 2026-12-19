"use client";

import { useState } from "react";
import { FLAVOURS, WHOLESALE as W, inr, wholesaleQuote } from "@/lib/catalog";
import { BUSINESS_TYPES } from "@/lib/wholesale";
import UtmFields from "../UtmFields";

// Labels sit where the thumb centre is for that value: the native thumb (16px) never travels past its own half-width.
const at = (v) => `calc(8px + (100% - 16px) * ${(v - W.minChews) / (W.maxChews - W.minChews)})`;

// Pick a quantity, see the price, send a request. Same wholesaleQuote as the server, so the price shown is the price quoted.
// "Pay now by card" posts the same form to Checkout instead.
export default function BulkSlider({ sent, error }) {
  const [chews, setChews] = useState(W.minChews);
  const q = wholesaleQuote(chews);
  const gap = q.next && q.next.min - chews;

  if (sent) {
    return (
      <div id="bulk" className="card bulk-card">
        <h2>Request sent.</h2>
        <p className="readout">We&rsquo;ll email you to confirm your order and delivery.</p>
      </div>
    );
  }

  return (
    <form id="bulk" action="/api/wholesale" method="post" className="card bulk-card">
      <UtmFields />
      <h2>How many chews?</h2>

      <input
        className="slider"
        type="range"
        name="chews"
        min={W.minChews}
        max={W.maxChews}
        step={W.basePackSize}
        value={chews}
        onChange={(e) => setChews(Number(e.target.value))}
        aria-label="Number of chews"
        aria-valuetext={`${chews} chews, ${q.discount}% off`}
        list="tier-marks"
      />
      <datalist id="tier-marks">
        {W.tiers.map((t) => (
          <option key={t.min} value={t.min} />
        ))}
      </datalist>
      <div className="ticks" aria-hidden="true">
        {W.tiers.map((t) => (
          <span key={t.min} style={{ left: at(t.min) }} className={chews >= t.min ? "on" : ""}>
            {t.min}
            <b>{t.discount}% off</b>
          </span>
        ))}
        <span style={{ left: "100%" }}>{W.maxChews.toLocaleString("en")}</span>
      </div>

      <div className="bulk-total" aria-live="polite">
        <p>
          <strong>{chews.toLocaleString("en")} chews</strong> ({q.packs} packs of {W.basePackSize}), {inr(q.perChewCents)} a chew, {q.discount}% off
        </p>
        <p className="bulk-price">{inr(q.totalCents)}</p>
        {q.savingCents > 0 && <p className="saving">You save {inr(q.savingCents)}</p>}
        <p className="note">Shipping is quoted by email for bulk orders.</p>
      </div>
      {gap > 0 && <p className="nudge">Add {gap} more chews to get {q.next.discount}% off.</p>}

      <div className="enquiry">
        <label className="field">
          Flavour
          <select name="flavour" defaultValue={FLAVOURS[0].id}>
            {FLAVOURS.map((f) => (
              <option key={f.id} value={f.id}>{f.name}</option>
            ))}
          </select>
        </label>
        <label className="field">
          Type of business
          <select name="business_type" defaultValue="">
            <option value="" disabled>Choose one</option>
            {BUSINESS_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="field">Your name<input name="name" required maxLength={100} autoComplete="name" /></label>
        <label className="field">Business name<input name="business" required maxLength={120} autoComplete="organization" /></label>
        <label className="field">Email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
        <label className="field">Country<input name="country" maxLength={60} autoComplete="country-name" /></label>
        <label className="field wide">
          Anything else? (optional)
          <textarea name="message" rows={3} maxLength={480} placeholder={`Over ${W.maxChews.toLocaleString("en")} chews, mixed flavours, a delivery date…`} />
        </label>
        {error && <p className="form-error" role="alert">Please fill in your name, business name and a valid email.</p>}
      </div>

      <button type="submit" className="btn">Send request for {chews.toLocaleString("en")} chews</button>
      <button type="submit" className="btn-link" formAction="/api/wholesale-checkout" formNoValidate>
        Or pay {inr(q.totalCents)} now by card
      </button>
      <p className="note">No payment to send a request. We reply by email to confirm your order and delivery.</p>
    </form>
  );
}
