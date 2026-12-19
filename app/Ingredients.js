"use client";

import { FLAVOURS, SETTINGS, ingredientDetail } from "@/lib/catalog";
import { useFlavour, FlavourTabs } from "./Flavour";

// "What's in it": the ingredients and the allergy line for the flavour picked anywhere on the page.
export default function Ingredients() {
  const [id, pick] = useFlavour();
  const f = FLAVOURS.find((x) => x.id === id);
  return (
    <section className="lb-section" id="whats-in-it" aria-labelledby="in-it-title">
      <h2 id="in-it-title">What&rsquo;s in it</h2>
      <FlavourTabs value={id} onPick={pick} panel="in-it-panel" />
      <div className="lb-in-it" role="tabpanel" id="in-it-panel" aria-labelledby={`in-it-panel-tab-${id}`}>
        {SETTINGS.ingredientOrderConfirmed && <p className="lb-small">Listed by weight, heaviest first.</p>}
        <dl>
          {ingredientDetail(f).map((x) => (
            <div key={x.name}>
              <dt>{x.name}</dt>
              <dd>{x.line}</dd>
            </div>
          ))}
        </dl>
        <p className="lb-not"><b>What&rsquo;s not in it:</b> No preservatives, starch, glycerin or rawhide.</p>
        <p className="lb-allergy"><b>Allergies:</b> {f.adds === "Peanut butter" ? "Contains pork and peanuts." : "Contains pork."}</p>
        {f.adds === "Peanut butter" && (
          <p className="lb-small">
            Why we avoid xylitol:{" "}
            <a href="https://www.fda.gov/consumers/consumer-updates/paws-xylitol-its-dangerous-dogs">US FDA, Paws off xylitol, it&rsquo;s dangerous for dogs</a>.
          </p>
        )}
      </div>
    </section>
  );
}
