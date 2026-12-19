"use client";

import { useEffect, useRef, useState } from "react";
import { FLAVOURS, PACKS, SETTINGS, inr, ingredientsOf, savingPercent } from "@/lib/catalog";
import Media from "./Media";
import Icon from "./Icon";
import UtmFields from "./UtmFields";
import { useFlavour } from "./Flavour";

// Dog size pre-selects a pack; the buyer can still change it. Lines are the owner's own numbers.
const DOG_SIZES = [
  { id: "small", label: "Up to 15 kg", pack: 12, line: "One chew is several days of treats for a 10 kg dog. A 12-pack lasts about 2 months." },
  { id: "medium", label: "15 to 30 kg", pack: 12, line: "A 12-pack lasts a 25 kg dog about a month at the vet-suggested treat amount." },
  { id: "large", label: "Over 30 kg", pack: 25, line: "A 25-pack lasts a 30 kg dog about 2 months at the vet-suggested treat amount. Check with your vet for very large or less active dogs." },
];

// A row of choices that behaves like radio buttons: one tab stop, arrow keys move the choice.
function Choices({ id, options, value, onChange, className, children }) {
  const refs = useRef([]);
  const at = options.findIndex((o) => o.value === value);
  const move = (e, i) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const n = (i + step + options.length) % options.length;
    onChange(options[n].value);
    refs.current[n]?.focus();
  };
  return (
    <div className="bb-group">
      <p className="bb-legend" id={`bb-${id}`}>{children}</p>
      <div className={className} role="radiogroup" aria-labelledby={`bb-${id}`}>
        {options.map((o, i) => (
          <button
            key={o.value}
            ref={(el) => (refs.current[i] = el)}
            type="button"
            role="radio"
            aria-checked={o.value === value}
            tabIndex={o.value === value || (at === -1 && i === 0) ? 0 : -1}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => move(e, i)}
          >
            {o.content}
          </button>
        ))}
      </div>
    </div>
  );
}

// Product-page buy box: flavour photo labelled with its ingredients, then dog size, flavour, pack, how often, one button.
// Posts to /api/checkout. `children` sit above the form (title). `images` is { [flavourId]: media }. `country` is the
// visitor's two-letter country (fetched from /api/country; null until known), used only to pick the delivery wording.
export default function BuyBox({ images, className = "", children }) {
  const [country, setCountry] = useState(null);
  const [flavour, setFlavour] = useFlavour(); // shared with the "What's in it" and "Inside one chew" tabs
  const [size, setSize] = useState(Number(SETTINGS.defaultPack) || 12);
  const [plan, setPlan] = useState("monthly");
  const [dog, setDog] = useState("");
  const [past, setPast] = useState(false); // buy box scrolled up out of view: show the phone bar
  const box = useRef(null);
  const pack = PACKS.find((p) => p.size === size);
  const f = FLAVOURS.find((x) => x.id === flavour);
  const monthly = plan === "monthly";
  const india = country === "IN";
  const price = pack[plan];

  useEffect(() => {
    fetch("/api/country").then((r) => r.json()).then((d) => setCountry(d.country)).catch(() => {});
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const pickDog = (id) => {
    setDog(id);
    setSize(DOG_SIZES.find((d) => d.id === id).pack);
  };

  return (
    <div className={`buybox ${className}`} ref={box}>
      {images && (
        <figure className="bb-photo">
          <Media m={images[flavour]} alt={`${f.name} bone broth chew`} />
          <figcaption>
            <span className="sr-only">Ingredients in the {f.name} chew:</span>
            <ul className="bb-callouts">
              {ingredientsOf(f).map((x) => (
                <li key={x.name} className={x.added ? "add" : ""}>
                  <b>{x.added ? `+ ${x.name}` : x.name}</b>
                  <span>{x.note}</span>
                </li>
              ))}
            </ul>
          </figcaption>
        </figure>
      )}

      <div className="buybox-side">
        {children}
        <form
          action="/api/checkout"
          method="post"
          className="buybox-form"
          onSubmit={() => window.fbq?.("track", "InitiateCheckout", { value: price / 100, currency: "INR" })}
        >
          <UtmFields />
          <input type="hidden" name="flavour" value={flavour} />
          <input type="hidden" name="size" value={size} />
          <input type="hidden" name="plan" value={plan} />
          {dog && <input type="hidden" name="dog_size" value={dog} />}

          <Choices id="dog" className="bb-dogs" value={dog} onChange={pickDog} options={DOG_SIZES.map((d) => ({ value: d.id, content: d.label }))}>
            How big is your dog? <a href="#how-many">How many a day?</a>
          </Choices>
          {dog && <p className="bb-dog-line">{DOG_SIZES.find((d) => d.id === dog).line}</p>}

          <Choices id="flavour" className="bb-flavours" value={flavour} onChange={setFlavour} options={FLAVOURS.map((x) => ({ value: x.id, content: x.name }))}>
            Flavour
          </Choices>
          {!images && (
            <p className="bb-ing-line">
              {ingredientsOf(f).map((x) => x.name).join(", ")}. That&rsquo;s the whole list.
            </p>
          )}

          <Choices
            id="pack"
            className="bb-packs"
            value={size}
            onChange={setSize}
            options={PACKS.map((p) => ({
              value: p.size,
              content: (
                <>
                  {p.size === PACKS.at(-1).size && <span className="bb-best">Best value</span>}
                  <span className="bb-size">{p.size} chews</span>
                  <span className="bb-price">{inr(p[plan])}</span>
                </>
              ),
            }))}
          >
            Pack size
          </Choices>

          <Choices
            id="plan"
            className="bb-toggle"
            value={plan}
            onChange={setPlan}
            options={[
              { value: "monthly", content: <>Every month <span className="bb-save">Save {savingPercent(pack)}%</span></> },
              { value: "once", content: "Just once" },
            ]}
          >
            How often
          </Choices>
          <p className="bb-plan-line">
            {monthly ? (
              <>
                <Icon name="subscribe" /> {inr(pack.once - pack.monthly)} off every pack. Switch flavour or size, or cancel, any time.
              </>
            ) : (
              <>
                <Icon name="discount" /> Choose every month and save {inr(pack.once - pack.monthly)} on this pack.
              </>
            )}
          </p>

          <button type="submit" className="bb-submit">
            {monthly ? `Subscribe for ${inr(pack.monthly)}` : `Buy once for ${inr(pack.once)}`}
          </button>
          <p className="bb-ship">
            <Icon name="shipping" />{" "}
            {india
              ? SETTINGS.deliveryDaysIndia
                ? `Delivered across India in about ${SETTINGS.deliveryDaysIndia} days.`
                : "Made in India, delivered across India."
              : "Ships worldwide from India in 7 to 14 days."}
          </p>
          {india && SETTINGS.shippingNoteIndia && <p className="bb-ship">{SETTINGS.shippingNoteIndia}</p>}
          <p className="bb-fine">
            <Icon name="secure" /> Secure checkout by Stripe.
            {!india && " Prices in Indian rupees; if your card uses another currency, your bank converts it."} Have a code? Add it at checkout.
          </p>
          {SETTINGS.whatsappNumber && (
            <p className="bb-fine">
              Questions? <a href={`https://wa.me/${SETTINGS.whatsappNumber.replace(/\D/g, "")}`}>Chat on WhatsApp</a>
            </p>
          )}
        </form>
      </div>

      {past && (
        <div className="bb-bar" role="region" aria-label="Your pack">
          <span>
            {f.name} · {size} · {inr(price)}
          </span>
          <button type="button" onClick={() => box.current.scrollIntoView({ behavior: "smooth" })}>
            Buy
          </button>
        </div>
      )}
    </div>
  );
}
