"use client";

import Icon from "./Icon";
import Media from "./Media";
import { FLAVOURS, NUTRITION, SETTINGS } from "@/lib/catalog";
import { useFlavour, FlavourTabs } from "./Flavour";

const ROWS = [
  ["protein", "Protein"],
  ["fat", "Fat"],
  ["carbohydrate", "Carbohydrate"],
  ["fibre", "Fibre"],
  ["moisture", "Moisture"],
  ["ash", "Ash"],
  ["calories", "Calories"],
];

// One section: the chew for the flavour picked anywhere on the page, four facts, then its numbers per chew.
// `images` is { [flavourId]: media } from the server (lib/media.js reads the disk, so it can't run here).
export default function InsideOneChew({ images }) {
  const [id, pick] = useFlavour();
  const f = FLAVOURS.find((x) => x.id === id);
  const lab = NUTRITION.status === "lab";
  const facts = [
    ["protein", `About ${f.estimate.protein} of protein${lab ? "" : " (our estimate)"}, from bone broth${SETTINGS.collagenInRecipe ? ", gelatin and collagen" : " and gelatin"}.`],
    ["ingredients", "Three base ingredients: bone broth, gelatin and sea salt."],
    ["no-chemicals", "No preservatives, starch or glycerin."],
    ["keeps-busy", "A big, long-lasting chew, made to be gnawed over several sessions."],
  ];
  return (
    <section className="lb-section" id="nutrition" aria-labelledby="one-chew-title">
      <h2 id="one-chew-title">Inside one chew</h2>
      <FlavourTabs value={id} onPick={pick} panel="one-chew-panel" />
      <div className="lb-one-box" role="tabpanel" id="one-chew-panel" aria-labelledby={`one-chew-panel-tab-${id}`}>
        <div className="lb-one">
          <Media m={images[id]} alt={`One ${f.name} chew`} />
          <ul>
            {facts.map(([icon, text]) => (
              <li key={icon}>
                <Icon name={icon} />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <h3>
          {lab ? `Guaranteed analysis, batch ${NUTRITION.labBatch}, tested ${NUTRITION.labDate}` : `${f.name}: nutrition per chew, ${NUTRITION.chewWeightG} g (estimate)`}
        </h3>
        <dl className="lb-numbers">
          {ROWS.map(([k, label]) => (
            <div key={k}>
              <dt>{label}</dt>
              <dd>{f.estimate[k]}</dd>
            </div>
          ))}
        </dl>
        {!lab && <p className="lb-small">Worked out from the ingredients.</p>}
      </div>
    </section>
  );
}
