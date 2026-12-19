"use client";

import { useEffect, useRef, useState } from "react";
import { FLAVOURS } from "@/lib/catalog";

// One flavour choice for the whole page: picking it in the buy box or in any flavour tabs updates every section.
export function useFlavour() {
  const [id, setId] = useState(FLAVOURS[0].id);
  useEffect(() => {
    const follow = (e) => setId(e.detail);
    window.addEventListener("ba:flavour", follow);
    return () => window.removeEventListener("ba:flavour", follow);
  }, []);
  const pick = (v) => window.dispatchEvent(new CustomEvent("ba:flavour", { detail: v }));
  return [id, pick];
}

// Flavour tabs that drive the shared choice. Arrow keys move between tabs. `panel` is the id of the panel they control.
export function FlavourTabs({ value, onPick, panel }) {
  const tabs = useRef([]);
  const move = (e, i) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const n = (i + step + FLAVOURS.length) % FLAVOURS.length;
    onPick(FLAVOURS[n].id);
    tabs.current[n]?.focus();
  };
  return (
    <div className="lb-tabs" role="tablist" aria-label="Flavour">
      {FLAVOURS.map((x, i) => (
        <button
          key={x.id}
          ref={(el) => (tabs.current[i] = el)}
          type="button"
          role="tab"
          id={`${panel}-tab-${x.id}`}
          aria-selected={x.id === value}
          aria-controls={panel}
          tabIndex={x.id === value ? 0 : -1}
          onClick={() => onPick(x.id)}
          onKeyDown={(e) => move(e, i)}
        >
          {x.name}
        </button>
      ))}
    </div>
  );
}
