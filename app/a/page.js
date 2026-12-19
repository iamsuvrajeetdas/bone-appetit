import Link from "next/link";
import { Bricolage_Grotesque } from "next/font/google";
import BuyBox from "../BuyBox";
import FlavourLabel from "../FlavourLabel";
import Media from "../Media";
import { FLAVOURS } from "@/lib/catalog";
import { media } from "@/lib/media";
import "./a.css";

// Direction A, "The batch": a product page first (after gnu's PDP). One typeface, the chew photo does the selling.
const brico = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"] });

export const metadata = { title: "Bone Appétit | The bone broth chew" };

const OTHERS = [
  { slot: "p1-plastic", name: "Plastic toys", text: "Made to be chewed, not eaten. Swallowed bits were never meant to go down." },
  { slot: "p2-rope", name: "Cloth and rope tugs", text: "Loose threads get swallowed, and they can tangle in the small intestine." },
  { slot: "p3-wood", name: "Sticks and wood", text: "Even wood can splinter." },
];

export default function DirectionA() {
  const flavourImages = Object.fromEntries(FLAVOURS.map((f) => [f.id, media(f.image)]));

  return (
    <div className={`la ${brico.className}`}>
      <nav className="la-nav">
        <Link href="/a" className="la-mark">Bone Appétit</Link>
        <div>
          <a href="#buy">Shop</a>
          <Link href="/wholesale">Wholesale</Link>
        </div>
      </nav>

      <main>
        <section id="buy" className="la-pdp">
          <BuyBox images={flavourImages}>
            <p className="la-kind">Bone broth, set into a chew</p>
            <h1>The bone broth chew</h1>
            <ul className="la-pitch">
              <li>Made from bone broth, pork gelatin and sea salt, plus what each flavour adds.</li>
              <li>Mostly protein. It&rsquo;s food, so it&rsquo;s meant to be eaten.</li>
              <li>Softer when warm, if your dog likes it that way.</li>
            </ul>
          </BuyBox>
        </section>

        <section className="la-strip" aria-label="In short">
          <p><strong>3</strong> ingredients in every chew</p>
          <p><strong>0</strong> plastic, rope or wood</p>
          <p>Made in India, shipped to your door</p>
        </section>

        <section className="la-section">
          <h2>Most chews were never meant to be eaten.</h2>
          <p className="la-lead">
            Plenty of dogs chew all their lives. So what they chew on matters.
          </p>
          <div className="la-others">
            {OTHERS.map((o) => (
              <figure key={o.slot}>
                <Media m={media(o.slot)} alt={o.name} />
                <figcaption>
                  <strong>{o.name}.</strong> {o.text}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="la-label">
          <div className="la-label-photo">
            <Media m={media("i1-ingredients")} alt="Bone broth, gelatin, sea salt and chews" />
          </div>
          <div>
            <h2>Read the whole label.</h2>
            <p className="la-lead">You read labels before you eat or drink anything. Now you can do the same for your dog.</p>
            <FlavourLabel note={false} />
            <p className="la-small">
              Bone broth, pork gelatin and sea salt are in every flavour. Each flavour adds its own, listed here in full. No
              added chemicals.
            </p>
          </div>
        </section>

        <section className="la-section">
          <h2>Side by side</h2>
          <table className="la-compare">
            <thead>
              <tr>
                <td />
                <th scope="col">Most chews</th>
                <th scope="col">Bone Appétit</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Meant to be eaten</th><td>No</td><td>Yes</td></tr>
              <tr><th scope="row">Made from</th><td>Plastic, cloth, rope or wood</td><td>Bone broth, pork gelatin, sea salt, plus each flavour&rsquo;s own</td></tr>
              <tr><th scope="row">Mostly protein</th><td>No</td><td>Yes</td></tr>
              <tr><th scope="row">Softer when warm</th><td>No</td><td>Yes</td></tr>
            </tbody>
          </table>
        </section>

        <section className="la-repeat">
          <Media m={media("s1-doorstep")} alt="A puppy finds a Bone Appétit pouch at the door" />
          <div className="la-repeat-box">
            <h2>Never run out.</h2>
            <p>Get your pack on repeat for 10% less. Switch or cancel any time from your account.</p>
            <a className="la-btn" href="#buy">Subscribe and save 10%</a>
          </div>
        </section>

        <section className="la-wholesale">
          <div>
            <h2>Buying for a lot of dogs?</h2>
            <p>Kennels, shelters, groomers, pet shops and resellers pay less per chew in bulk.</p>
          </div>
          <Link className="la-btn la-btn-ghost" href="/wholesale">See wholesale prices</Link>
        </section>
      </main>

      <footer className="la-foot">
        <p>Bone Appétit. Made in India, sold abroad.</p>
        <Link href="/wholesale">Wholesale</Link>
      </footer>
    </div>
  );
}
