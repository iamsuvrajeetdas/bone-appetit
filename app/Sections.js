import Media from "./Media";
import Icon from "./Icon";
import { SETTINGS } from "@/lib/catalog";
import { media } from "@/lib/media";

// Home page content sections. All copy and numbers come from the owner's brief (file 10).

// How many a day, freshness and heat in one compact block (about half a phone screen).
// Keeps id="how-many": the buy box's "How many a day?" link points here.
export function CareFacts() {
  return (
    <section className="lb-section" id="how-many" aria-labelledby="care-title">
      <h2 id="care-title">How to give it, and how it keeps</h2>
      <ul className="lb-care">
        <li>
          <Icon name="keeps-busy" />
          <p>
            <b>One chew lasts a few sessions.</b> It has about 220 to 255 kcal, and vets suggest treats stay under 10% of a dog&rsquo;s daily calories (
            <a href="https://wsava.org/wp-content/uploads/2024/06/Feeding-treats-to-your-dog-v2.pdf">WSAVA</a>).
          </p>
        </li>
        <li>
          <Icon name="safe-use" />
          <p>
            <b>Fresh without preservatives.</b> We dry it to a water activity of 0.65 or lower, too dry for germs or mould, then seal it in a foil pouch flushed with nitrogen.
            {SETTINGS.openedUseWithinDays && ` Once open, use it within ${SETTINGS.openedUseWithinDays} days.`}
          </p>
        </li>
        <li>
          <Icon name="warm-soft" />
          <p>
            <b>Firm in the heat.</b> Wet gelatin melts at 28 to 37°C. Dried, it stays hard well above that, unless it soaks up moisture, so reseal the pouch between sessions.
          </p>
        </li>
      </ul>
    </section>
  );
}

export function Maker() {
  if (!SETTINGS.makerName || !SETTINGS.makerCity) return null;
  const photo = media("a1-maker");
  return (
    <section className="lb-section lb-maker" aria-labelledby="maker-title">
      {(photo.image || photo.video) && <Media m={photo} alt={SETTINGS.makerName} />}
      <div>
        <h2 id="maker-title">Who makes Bone Appétit</h2>
        <p>Made in {SETTINGS.makerCity}, India, by {SETTINGS.makerName}.</p>
      </div>
    </section>
  );
}

// The two microplastics studies behind the "Microplastics" card in "Why not a toy".
const PLASTIC_STUDIES = {
  feces: ["Zhang, Wang and Kannan, 2019, plastic in pet food and pet poo", "https://pubmed.ncbi.nlm.nih.gov/31525038/"],
  toys: ["Wooten and Smith, 2013, chemicals from dog toys and training bumpers", "https://pubmed.ncbi.nlm.nih.gov/24007620/"],
};

export function NoClaims() {
  return (
    <section className="lb-section" id="no-claims" aria-labelledby="claims-title">
      <h2 id="claims-title">What we don&rsquo;t claim</h2>
      <p className="lb-prose">
        We don&rsquo;t claim our chews treat or prevent any health problem. Studies on collagen for dog joints are early, and one recent trial found no short-term benefit, so we don&rsquo;t make that claim.
      </p>
    </section>
  );
}

const SOURCES = [
  ["WSAVA, Feeding treats to your dog", "https://wsava.org/wp-content/uploads/2024/06/Feeding-treats-to-your-dog-v2.pdf"],
  ["Prokopová and others, 2022, gelatin gel melting points", "https://doi.org/10.3390/foods12010127"],
  ["Sarti and Scandola, 1995, how water affects dry gelatin", "https://doi.org/10.1016/0142-9612(95)99641-x"],
  ["Blees and others, 2026, collagen diet trial in dogs", "https://doi.org/10.1016/j.tvjl.2026.106946"],
  PLASTIC_STUDIES.feces,
  PLASTIC_STUDIES.toys,
  ["US FDA, pet food labels", "https://www.fda.gov/animal-veterinary/animal-health-literacy/pet-food-labels-general"],
  ["US FDA, Paws off xylitol", "https://www.fda.gov/consumers/consumer-updates/paws-xylitol-its-dangerous-dogs"],
  ...(SETTINGS.collagenInRecipe ? [["Gelita wiki (collagen peptides)", "https://www.gelita.com/en/knowledge/gelita-wiki"]] : []),
];

export function Sources() {
  return (
    <section className="lb-section" id="sources" aria-labelledby="sources-title">
      <h2 id="sources-title">Sources</h2>
      <ol className="lb-sources">
        {SOURCES.map(([label, url]) => (
          <li key={url}>
            <a href={url}>{label}</a>
          </li>
        ))}
      </ol>
    </section>
  );
}
