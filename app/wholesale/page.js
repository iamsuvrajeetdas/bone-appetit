import Media from "../Media";
import Icon from "../Icon";
import BulkSlider from "./BulkSlider";
import { LbNav, LbFoot, lbFonts } from "../b/Shell";
import { media } from "@/lib/media";

export const metadata = {
  title: "Wholesale",
  description: "Bone broth chews for dogs in bulk: from 100 chews, up to 15% off. For kennels, shelters, groomers, pet shops and resellers.",
  alternates: { canonical: "/wholesale" },
};

const WHO = [
  ["Kennels and breeders", "paw"],
  ["Shelters and rescues", "who-its-for"],
  ["Groomers and pet shops", "bone"],
  ["Resellers abroad", "shipping"],
];

export default async function Wholesale({ searchParams }) {
  const { sent, error } = await searchParams;
  const hero = media("w1-wholesale");

  return (
    <div className={`lb ${lbFonts}`}>
      <LbNav />
      <main className="lw">
        <header className="lw-hero">
          <div>
            <h1>Wholesale for people who love a lot of dogs.</h1>
            <p>Buy in bulk and pay less per chew. For kennels, shelters, groomers, pet shops and resellers.</p>
            <a className="lb-pill lb-pill-big" href="#bulk">Pick a quantity</a>
          </div>
          {(hero.image || hero.video) && (
            <div className="lw-hero-photo">
              <Media m={hero} alt="Cases of Bone Appétit chews" />
            </div>
          )}
        </header>

        <section className="lw-section">
          <BulkSlider sent={sent} error={error} />
        </section>

        <section className="lw-section">
          <h2>Who it&rsquo;s for</h2>
          <div className="lw-who">
            {WHO.map(([t, icon]) => (
              <div key={t}>
                <Icon name={icon} />
                {t}
              </div>
            ))}
          </div>
        </section>

        <p className="lw-made">Made in India, shipped worldwide. Every bulk order has the same chews as our retail packs.</p>
      </main>
      <LbFoot />
    </div>
  );
}
