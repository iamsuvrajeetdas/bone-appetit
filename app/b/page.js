import Link from "next/link";
import Image from "next/image";
import BuyBox from "../BuyBox";
import Media from "../Media";
import Rotator from "./Rotator";
import RecentPurchases from "../RecentPurchases";
import Ingredients from "../Ingredients";
import InsideOneChew from "../InsideOneChew";
import { CareFacts, NoClaims, Sources, Maker } from "../Sections";
import Icon from "../Icon";
import { FLAVOURS, PACKS, SETTINGS, ingredientsOf } from "@/lib/catalog";
import { media } from "@/lib/media";
import { LbNav, LbFoot, lbFonts } from "./Shell";

// Home page (direction B): voice-led, big serif, turmeric field, checkout pinned on the right.

export const metadata = { title: { absolute: "Bone Appétit | Bone broth chews for dogs" }, alternates: { canonical: "/" } };

// Structured data for search: the brand, and each flavour with its real one-off pack prices. No ratings until real reviews exist.
function jsonLd() {
  const url = "https://bone-appetit-neon.vercel.app";
  return [
    { "@context": "https://schema.org", "@type": "Organization", name: "Bone Appétit", url, logo: `${url}/icon.svg` },
    ...FLAVOURS.map((f) => ({
      "@context": "https://schema.org",
      "@type": "Product",
      name: `Bone Appétit ${f.name} bone broth chew`,
      description: `Bone broth chew for dogs. Ingredients: ${ingredientsOf(f).map((x) => x.name.toLowerCase()).join(", ")}.`,
      image: `${url}/images/${f.image}.webp`,
      brand: { "@type": "Brand", name: "Bone Appétit" },
      offers: PACKS.map((p) => ({
        "@type": "Offer",
        name: `${p.size} chews`,
        price: (p.once / 100).toFixed(2),
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: `${url}/#pricing`,
      })),
    })),
  ];
}

const WORDS = ["the sofa.", "a rope toy.", "a stick.", "your shoes."];
// Sample reviews hold the layout until real ones arrive. Hidden unless SHOW_REVIEWS=true; each is tagged "Sample".
const SAMPLE_REVIEWS = [
  "She worked at it for a good while and there was nothing left to pick up after.",
  "I like that I can read the whole ingredient list in one line.",
  "The monthly pack turns up before we run out, so I don’t have to think about it.",
];
const BAND = [
  ["Real food", "bone"],
  ["Short ingredient list", "easy-digest"],
  ["Not plastic", "safe-use"],
  ["Not rope or wood", "teething"],
  ["No preservatives, starch or glycerin", "no-chemicals"],
  ["Three-ingredient base", "ingredients"],
];
const FAQ = [
  ["The chew", [
    ["What is Bone Appétit?", "A chew your dog eats. It’s bone broth, pork gelatin and sea salt, shaped like a bone. Peanut butter and Pumpkin add one ingredient each, and that’s the whole list."],
    ["Why not a toy, rope or stick?", "Toys are made to be chewed, not eaten, so swallowed bits were never meant to go down. Rope threads can tangle in the small intestine. Wood splinters. This chew is food, so it’s meant to go down."],
    ["Does it contain pork?", "Yes. Every chew is set with pork gelatin, so it isn’t for dogs with a pork allergy, or for homes that keep pork out. The peanut butter flavour also contains peanuts."],
    ["How do I give it?", "Hand it over as it is, or warm it first if your dog likes it softer. Stay close while they chew, and keep fresh water nearby."],
    ["Where’s the nutrition table?", "Above, under “Inside one chew”. Pick a flavour to see its numbers. They’re our estimates, worked out from the ingredients."],
  ]],
  ["Orders and delivery", [
    ["Where do you ship, and how long does it take?", "Worldwide, from India. Delivery takes 7 to 14 days."],
    ["What currency do I pay in?", "Prices are in Indian rupees. If your card uses another currency, your bank converts it."],
    ["How does the subscription work?", "A pack arrives every month at 10% off. Switch flavour or pack size, or cancel, any time from your account."],
    ["Do you have a discount code?", "Have a code? Add it on the checkout page."],
    ["Do you sell in bulk?", "Yes, from 100 chews with up to 15% off. Pick a quantity on the wholesale page and send a request."],
  ]],
];
// Why this and not what they chew now. The last card is ours.
const WHY = [
  { name: "Plastic toys", ok: false, text: "Made to be chewed, not eaten. Swallowed bits were never meant to go down.", img: "p1-plastic" },
  { name: "Rope and cloth tugs", ok: false, text: "Loose threads get swallowed and can tangle in the small intestine.", img: "p2-rope" },
  { name: "Sticks and wood", ok: false, text: "Wood splinters, and the splinters go down too.", img: "p3-wood" },
  { name: "Microplastics", ok: false, text: "Chewed plastic breaks into bits a dog can swallow. Studies have found plastic in dog poo, and plastic toys released BPA and phthalates in lab tests.", img: "p4-plastic-bits" },
  { name: "Bone Appétit", ok: true, text: "Made to be eaten. Mostly protein, with a short ingredient list, and it keeps them busy longer than a rag or a tug.", img: "i1-ingredients" },
];

export default function DirectionB() {
  const flavourImages = Object.fromEntries(FLAVOURS.map((f) => [f.id, media(f.image)]));
  const heroPhoto = SETTINGS.heroPhoto || "/images/f1-original.webp";

  return (
    <div className={`lb ${lbFonts}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, "\\u003c") }} />
      <LbNav />
      <div className="lb-band">
        <div className="lb-band-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined}>
              {BAND.map(([t, icon]) => (
                <li key={t}>
                  <Icon name={icon} />
                  {t}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="lb-layout">
      <header className="lb-hero" id="top">

        <h1>Bone broth chews for dogs.</h1>
        <p className="lb-chew">
          <span className="sr-only">Your dog will chew something anyway.</span>
          <span aria-hidden="true">
            Your dog will chew <Rotator words={WORDS} />
          </span>
        </p>
        <p className="lb-sub">Make it something they can eat. A chew made from bone broth, pork gelatin and sea salt.</p>
        <div className="lb-cta">
          <a className="lb-pill lb-pill-big" href="#pricing">Shop packs</a>
        </div>
        <Image className="lb-hero-photo" src={heroPhoto} alt="An Original Bone Appétit bone broth chew" width={1000} height={563} priority sizes="(max-width: 1023px) 92vw, 34vw" />
      </header>

      <section className="lb-what" aria-labelledby="what-title">
        <h2 id="what-title">What is it?</h2>
        <p className="lb-what-lead">
          A chew your dog can eat. Bone broth, pork gelatin and sea salt, shaped like a bone. They gnaw it like a toy and swallow it like food.
        </p>
        <ol className="lb-steps">
          <li><Icon name="paw" /><span><b>Hand it over.</b> Warm it first if your dog likes it softer.</span></li>
          <li><Icon name="keeps-busy" /><span><b>Let them work at it.</b> It keeps them busy longer than a rag or a tug.</span></li>
          <li><Icon name="safe-use" /><span><b>Stay close.</b> Watch while they chew and keep fresh water nearby.</span></li>
        </ol>
      </section>

      {/* Checkout stays in view: pinned on the right on desktop, right after the hero on phones. */}
      <aside className="lb-aside" id="pricing" aria-label="Buy">
        <BuyBox images={flavourImages} className="lb-buybox">
          <h2 className="lb-buy-title">Pick a pack.</h2>
        </BuyBox>
      </aside>

      <main className="lb-main">
        <div className="lb-film">
          <Media m={media("hero")} alt="A chew is tossed to a dog, who runs off with it" className="media-trim" />
        </div>

        <Ingredients />
        <InsideOneChew images={flavourImages} />

        <section className="lb-hey">
          <div className="lb-hey-text">
            <h2>hey, I&rsquo;m bone appétit.</h2>
            <ul>
              <li><Icon name="ingredients" />I&rsquo;m bone broth, pork gelatin and sea salt. That&rsquo;s the whole base.</li>
              <li><Icon name="protein" />I&rsquo;m mostly protein, so I&rsquo;m food, not a toy.</li>
              <li><Icon name="easy-digest" />I&rsquo;m a chew they eat, so there&rsquo;s nothing left to pick up.</li>
              <li><Icon name="warm-soft" />Warm me up and I get softer, if that&rsquo;s how your dog likes it.</li>
              <li><Icon name="keeps-busy" />I keep them busy far longer than a rag or a tug.</li>
            </ul>
          </div>
          <div className="lb-hey-film">
            <Media m={media("s1-doorstep")} alt="A puppy finds a Bone Appétit pouch at the door" />
          </div>
        </section>

        <section className="lb-section" aria-labelledby="why-title">
          <h2 id="why-title">Why not a toy, rope or stick?</h2>
          <p className="lb-section-lead">Most dogs chew on things that were never meant to be eaten. Here&rsquo;s the difference.</p>
          <div className="lb-why">
            {WHY.map((w) => (
              <article key={w.name} className={w.ok ? "ok" : ""}>
                <Media m={media(w.img)} alt={w.name} />
                <div>
                  <p className="lb-verdict">{w.ok ? "Made to be eaten" : "Not made to be eaten"}</p>
                  <h3>{w.name}</h3>
                  <p>{w.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <CareFacts />

        <section className="lb-section" id="flavours">
          <h2>Three flavours. Read every word.</h2>
          <p className="lb-section-lead">Same three-ingredient base. Each flavour adds one thing, or nothing.</p>
          <div className="lb-flavours">
            {FLAVOURS.map((f) => (
              <article key={f.id}>
                <Media m={media(f.image)} alt={`${f.name} chew`} />
                <h3>{f.name}</h3>
                <ul className="lb-ings">
                  {ingredientsOf(f).map((x) => (
                    <li key={x.name} className={x.added ? "add" : ""}>
                      <b>{x.name}</b> {x.note}
                    </li>
                  ))}
                </ul>
                {f.note && <p className="lb-note">{f.note}</p>}
              </article>
            ))}
          </div>
        </section>

        {process.env.SHOW_REVIEWS === "true" && (
        <section className="lb-section" aria-labelledby="reviews">
          <h2 id="reviews">What dog owners say</h2>
          <p className="lb-sample-note">Sample reviews for layout only. Real ones replace these after the first orders arrive.</p>
          <div className="lb-reviews">
            {SAMPLE_REVIEWS.map((r) => (
              <figure key={r}>
                <span className="lb-sample">Sample</span>
                <blockquote>{r}</blockquote>
              </figure>
            ))}
          </div>
        </section>
        )}

        <section className="lb-section" id="faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Questions</h2>
          <div className="lb-faq">
            {FAQ.map(([group, items], g) => (
              <div key={group}>
                <h3>{group}</h3>
                {items.map(([q, a], n) => (
                  <details key={q} open={g === 0 && n === 0}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            ))}
          </div>
        </section>

        <NoClaims />
        <Sources />

        <section className="lb-wholesale">
          <Icon name="wholesale" className="icon lb-ws-icon" />
          <h2>Feeding a whole kennel?</h2>
          <p>Shelters, groomers, pet shops and resellers: pick a quantity, see your price, and send us a request.</p>
          <Link className="lb-pill lb-pill-big" href="/wholesale">See wholesale prices</Link>
        </section>
        <Maker />
      </main>
      </div>

      <LbFoot />
      <RecentPurchases />
    </div>
  );
}
