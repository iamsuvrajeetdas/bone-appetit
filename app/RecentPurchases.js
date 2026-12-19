"use client";

import { useEffect, useState } from "react";
import { FLAVOURS } from "@/lib/catalog";

const regionName = new Intl.DisplayNames(["en"], { type: "region" });

function ago(ms) {
  const m = Math.round((Date.now() - ms) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  return `${Math.round(h / 24)} d ago`;
}

// Cycles through real recent orders: first shows after 6s, each stays 5s, 13s apart. Never invents an order.
export default function RecentPurchases() {
  const [items, setItems] = useState([]);
  const [i, setI] = useState(-1);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    fetch("/api/recent").then((r) => r.json()).then((d) => setItems(d.items || [])).catch(() => {});
  }, []);

  useEffect(() => {
    if (!items.length || closed) return;
    let n = 0;
    const show = () => setI(n++ % items.length);
    const hide = () => setI(-1);
    const timers = [setTimeout(show, 6000), setTimeout(hide, 11000)];
    const loop = setInterval(() => {
      show();
      timers.push(setTimeout(hide, 5000));
    }, 18000);
    const esc = (e) => e.key === "Escape" && setClosed(true);
    window.addEventListener("keydown", esc);
    return () => {
      timers.forEach(clearTimeout);
      clearInterval(loop);
      window.removeEventListener("keydown", esc);
    };
  }, [items, closed]);

  const p = items[i];
  if (!p || closed) return null;
  const f = FLAVOURS.find((x) => x.name === p.flavour);
  return (
    <aside className="toast" role="status" aria-live="polite">
      {f && <img className="toast-img" src={`/images/${f.image}.webp`} alt="" />}
      <p>
        <strong>
          {p.name}
          {p.country && <> in {regionName.of(p.country)}</>}
        </strong>
        <span className="toast-what">
          {p.subscribed ? "Subscribed to" : "Bought"} {p.size} {p.flavour} chews
        </span>
        <span className="toast-time">
          <span className="toast-dot" aria-hidden="true" /> {ago(p.at)}
        </span>
      </p>
      <button type="button" aria-label="Hide recent purchases" onClick={() => setClosed(true)}>
        ×
      </button>
    </aside>
  );
}
