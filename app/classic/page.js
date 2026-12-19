import fs from "node:fs";
import path from "node:path";
import Pricing from "../Pricing";
import RecentPurchases from "../RecentPurchases";
import StickyCta from "../StickyCta";
import FlavourLabel from "../FlavourLabel";
import Media from "../Media";
import Motion from "../Motion";
import Intro, { INTRO_GATE } from "../Intro";
import { SiteNav, SiteFooter } from "../Chrome";
import { FLAVOURS, PACKS, inr, perChew } from "@/lib/catalog";
import { media } from "@/lib/media";
import reviews from "@/data/reviews.json";

// Video and reviews render only with real content: public/videos/dogs.mp4 and data/reviews.json.
const HAS_VIDEO = fs.existsSync(path.join(process.cwd(), "public/videos/dogs.mp4"));
const FROM = inr(Math.min(...PACKS.map((p) => perChew(p.monthly, p.size))));

const PROBLEMS = [
  { slot: "p1-plastic", title: "Plastic toys", text: "Made to be chewed, not eaten. Swallowed bits were never meant to go down." },
  { slot: "p2-rope", title: "Cloth and rope tugs", text: "Loose threads get swallowed, and they can tangle in the small intestine." },
  { slot: "p3-wood", title: "Wood", text: "Even wood can splinter." },
];

const COMPARE = [
  ["Meant to be eaten", "No", "Yes"],
  ["Made from", "Plastic, cloth, rope or wood", "Bone broth, pork gelatin, sea salt, plus each flavour's own"],
  ["Mostly protein", "No", "Yes"],
];

const WHY = [
  ["Mostly protein", "Bone broth is high in protein and nutrition."],
  ["Short ingredient list", "It has a short ingredient list you can read in one go."],
  ["No preservatives, starch or glycerin", "Bone broth, pork gelatin and sea salt are the base of every flavour."],
  ["Softer when warm", "Warm it up and it gets softer, if your dog likes it that way."],
  ["Keeps them busy", "It holds their attention far longer than a rag or a tug."],
  ["Made for chewers", "Made for adult dogs who like to chew."],
];

const PACK_SLOTS = { 6: "k1-pack6", 12: "k2-pack12", 25: "k3-pack25" };

export default function Home() {
  const flavourImages = Object.fromEntries(FLAVOURS.map((f) => [f.id, media(f.image)]));
  const packImages = Object.fromEntries(PACKS.map((p) => [p.size, media(PACK_SLOTS[p.size])]));

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: INTRO_GATE }} />
      <Intro />
      <SiteNav />

      <main>
        <header className="hero full" id="top">
          <Media m={media("hero")} alt="A chew is tossed to a dog, who runs off with it" parallax className="full-bg media-trim" />
          <div className="box">
            <h1>
              A chew <i>your dog is actually meant</i> to eat.
            </h1>
            <p className="lede">
              Made from bone broth, pork gelatin and sea salt, plus what each flavour adds. Mostly protein, with a label you
              can read and trust.
            </p>
            <a className="btn" href="#pricing">Choose a pack →</a>
            <p className="anchor">
              From <strong>{FROM}</strong> a chew with a subscription
            </p>
            <ul className="trust">
              <li>Secure checkout by Stripe</li>
              <li>Pay in your own currency</li>
              <li>Cancel subscriptions anytime</li>
            </ul>
          </div>
          <a className="scroll-cue" href="#problem">[ Scroll down ]</a>
        </header>

        <section className="section dark" id="problem">
          <div className="wrap">
            <p className="kicker">[ The problem ]</p>
            <h2 data-reveal>
              Most chews were <i>never meant to be eaten.</i>
            </h2>
            <p className="lead" data-reveal>
              Plenty of dogs chew all their lives. So what they chew on matters.
            </p>
            <div className="tiles">
              {PROBLEMS.map((p) => (
                <article key={p.slot} className="tile" data-reveal data-tilt>
                  <Media m={media(p.slot)} alt={p.title} className="tile-img" />
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
            <table className="compare" data-reveal>
              <thead>
                <tr>
                  <td />
                  <th scope="col">Most chews</th>
                  <th scope="col">Bone Appétit</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([row, them, us]) => (
                  <tr key={row}>
                    <th scope="row">{row}</th>
                    <td>{them}</td>
                    <td className="us">{us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="section" id="inside">
          <div className="wrap split">
            <div className="split-media" data-reveal>
              <Media m={media("i1-ingredients")} alt="Bone broth and chews" parallax />
            </div>
            <div data-reveal>
              <p className="kicker">[ What&rsquo;s inside ]</p>
              <h2>
                A label <i>you can actually read.</i>
              </h2>
              <p className="lead">You read labels before you eat or drink anything. Now you can do the same for your dog.</p>
              <FlavourLabel images={flavourImages} />
            </div>
          </div>
        </section>

        <section className="section" id="why">
          <div className="wrap">
            <p className="kicker">[ Why bone broth ]</p>
            <h2 data-reveal>
              Made to be eaten, <i>not just chewed.</i>
            </h2>
            <div className="why">
              {WHY.map(([title, text], n) => (
                <article key={title} className="why-card" data-reveal data-tilt>
                  <span className="why-n">{String(n + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Pricing packImages={packImages} />

        {HAS_VIDEO && (
          <section className="section video">
            <div className="wrap">
              <p className="kicker">[ Chew time ]</p>
              <video src="/videos/dogs.mp4" autoPlay muted loop playsInline controls preload="metadata" />
            </div>
          </section>
        )}

        <section className="full" id="subscribe">
          <Media m={media("s1-doorstep")} alt="A Bone Appétit pack at the door" parallax className="full-bg" />
          <div className="box" data-reveal>
            <h2>
              Never <i>run out.</i>
            </h2>
            <p className="lede">Get your pack on repeat for 10% less. Switch or cancel any time from your account.</p>
            <a className="btn" href="#plan-monthly">Subscribe and save 10% →</a>
          </div>
        </section>

        {reviews.length > 0 && (
          <section className="section">
            <div className="wrap">
              <p className="kicker">[ From dog owners ]</p>
              <div className="reviews">
                {reviews.map((r) => (
                  <figure key={r.name + r.text} className="review" data-reveal>
                    <p className="stars" aria-label={`${r.rating} out of 5`}>{"★".repeat(r.rating)}</p>
                    <blockquote>{r.text}</blockquote>
                    <figcaption>
                      {r.name}
                      {r.pet && <>, with {r.pet}</>}
                      {r.country && <> · {r.country}</>}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="band">
          <div className="wrap band-inner" data-reveal>
            <div>
              <h2>
                Buying for a lot of dogs? <i>Get wholesale pricing.</i>
              </h2>
              <p>For kennels, shelters, groomers, pet shops and resellers.</p>
            </div>
            <a className="btn" href="/wholesale">See wholesale pricing →</a>
          </div>
        </section>
      </main>

      <SiteFooter />
      <RecentPurchases />
      <StickyCta from={FROM} />
      <Motion />
    </>
  );
}
