"use client";

import { useEffect, useState } from "react";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"];

// Hidden utm_* inputs from the ad's landing URL (kept for the tab session), so orders and leads record which ad sent them.
export default function UtmFields() {
  const [utm, setUtm] = useState({});
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const found = Object.fromEntries(UTM_KEYS.map((k) => [k, q.get(k) || sessionStorage.getItem(k) || ""]).filter(([, v]) => v));
    Object.entries(found).forEach(([k, v]) => sessionStorage.setItem(k, v));
    setUtm(found);
  }, []);
  return Object.entries(utm).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />);
}
