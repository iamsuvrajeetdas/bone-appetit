"use client";

import { useState } from "react";
import { BASE_INGREDIENTS, FLAVOURS } from "@/lib/catalog";
import Media from "./Media";

const NUTRITION = [
  ["protein", "Crude protein (min)", "%"],
  ["fat", "Crude fat (min)", "%"],
  ["fiber", "Crude fiber (max)", "%"],
  ["moisture", "Moisture (max)", "%"],
  ["kcal", "Calories", "kcal per chew"],
];

// Flavour tabs: full numbered ingredient list + guaranteed analysis, all from data/flavours.json.
// Nutrition values stay as visible [__] placeholders until the lab numbers are filled in.
export default function FlavourLabel({ images, note = true }) {
  const [id, setId] = useState(FLAVOURS[0].id);
  const f = FLAVOURS.find((x) => x.id === id);
  const items = [...BASE_INGREDIENTS.map((name) => ({ name, tag: "Every flavour" })), ...(f.adds ? [{ name: f.adds, tag: "This flavour" }] : [])];

  return (
    <div className="flabel">
      <div className="tabs" role="tablist" aria-label="Flavour">
        {FLAVOURS.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={x.id === id} className={x.id === id ? "on" : ""} onClick={() => setId(x.id)}>
            {x.name}
          </button>
        ))}
      </div>

      <div className="flabel-card" role="tabpanel" aria-label={`${f.name} ingredients`}>
        {images?.[f.id] && <Media m={images[f.id]} alt={`${f.name} chew`} className="flabel-img" />}
        <h3>{f.name}</h3>
        <p className="flabel-sub">Ingredients</p>
        <ol className="ingredients">
          {items.map((it) => (
            <li key={it.name}>
              <span>{it.name}</span>
              <span className={it.tag === "This flavour" ? "tag tag-this" : "tag"}>{it.tag}</span>
            </li>
          ))}
        </ol>
        {f.note && <p className="flabel-note">{f.note}</p>}

        <p className="flabel-sub">Approximate composition</p>
        <table className="analysis">
          <tbody>
            {NUTRITION.map(([key, label, unit]) => (
              <tr key={key}>
                <th scope="row">{label}</th>
                <td className={f.nutrition?.[key] == null ? "gap" : ""}>
                  {f.nutrition?.[key] == null ? `[__ ${unit}]` : `${f.nutrition[key]} ${unit}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className="note">
        Bone broth, pork gelatin and sea salt are in every flavour. Each flavour adds its own, listed here in full. No added
        chemicals.
      </p>}
    </div>
  );
}
